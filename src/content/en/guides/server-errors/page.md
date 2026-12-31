---
title: Show server errors in a form
description: Put the field errors of a Laravel 422 answer at the fields in Vue, React, Blade and plain HTML, tell the person what could not be shown, and keep late answers out.
---

A server can refuse values that every rule in the browser accepted, for example because a name is taken. Laravel answers such a request with the status 422 and this JSON, and any other server can do the same:

```json
{ "message": "The email is taken.", "errors": { "email": ["The email is taken."] } }
```

The first part of this page is about Vue. [React](#react), [Blade](#blade) and [plain HTML](#plain-html) follow.

In Vue, `IForm` has the method `setFieldErrors(errors, values)` since 2026.12.24, which shows such errors at their fields. It takes the `errors` object as it is.

## A complete example

```vue
<script setup lang="ts">
import { IAlert, IButton, IForm, IFormItem, IInput } from '@ispa-tech/element-vue'
import { reactive, ref } from 'vue'

const form = ref<InstanceType<typeof IForm>>()
const model = reactive({ name: '', email: '' })
const saving = ref(false)
const notice = ref('')

async function save(values: Record<string, unknown>) {
  if (saving.value) return
  saving.value = true
  notice.value = ''
  try {
    const response = await fetch('/api/members', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(values),
    })
    if (response.status === 422) {
      const { errors } = await response.json()
      const result = form.value?.setFieldErrors(errors, values)
      const other = Object.values(result?.unknown ?? {}).flat()
      const late = !result || Object.keys(result.stale).length > 0
      notice.value = [...other, late ? 'The form changed while it was saved. Save again.' : ''].join(' ').trim()
    } else if (!response.ok) {
      notice.value = 'Saving failed. Try again.'
    }
  } catch {
    notice.value = 'The server could not be reached. Try again.'
  } finally {
    saving.value = false
  }
}
</script>

<template>
  <IForm ref="form" :model="model" layout="vertical" @finish="save">
    <IAlert v-if="notice" variant="danger" :message="notice" />
    <IFormItem label="Name" name="name"><IInput v-model="model.name" /></IFormItem>
    <IFormItem label="Email" name="email"><IInput v-model="model.email" /></IFormItem>
    <IButton native-type="submit" variant="primary" :loading="saving">Save</IButton>
  </IForm>
</template>
```

Nested names are written with dots, as Laravel does: `address.city`, or `rows.0.price` for a row of a list.

## Pass the object of `finish`

The second argument is the object that `finish` gave, itself and not a copy such as `{ ...values }`. The form recognises by it which submit is answered. If the person edited a field in the meantime, or submitted again, an error about the old value is not shown at the new one.

The object that `validate()` returns is not accepted. If your save button is outside the form, submit the form element and save in `finish`:

```ts
form.value?.$el.requestSubmit()
```

## Show what comes back

The method returns the errors that it did not show. Show both parts, otherwise the person sees a form that does nothing:

| Part | Meaning |
| --- | --- |
| `unknown` | No field of the form has this name. |
| `stale` | The error came too late: the field was edited or removed, or the form was submitted again or reset. |

## When an error goes

An error leaves when the value of its field changes, when its row is removed, or when the next submit passes the rules. It never stops the next submit, so the person can send the same value again.

In a list, give each row a `:key` of its own, such as an id, and not the index. The error then follows its row.

## A dialog that keeps its form

A form in an edit dialog often shows one record after another in the same model. Call `resetFields()` before you write the next record, so that a late answer about the first record is not shown at the second:

```ts
function edit(member: Member) {
  form.value?.resetFields()
  Object.assign(model, member)
  open.value = true
}
```

The form also recognises another record by its `id`, when the model has one. The full rules are in the reference of the [form](/components/form).

## React

`setErrors` of the hook [useIspaForm](/guides/react-form) takes the `errors` object as it is. It is in the package from 2026.12.28:

```tsx
import { IAlert, IButton, IFormItem, IInput, useIspaForm } from '@ispa-tech/element-react'
import { useState } from 'react'

export function MemberForm({ onSaved }: { onSaved: () => void }) {
  const [notice, setNotice] = useState('')
  const form = useIspaForm({
    initial: { email: '' },
    fields: { email: { label: 'Email' } },
    async onSubmit(values, { setErrors }) {
      setNotice('')
      try {
        const response = await fetch('/api/members', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(values),
        })
        if (response.ok) return onSaved()
        if (response.status !== 422) return setNotice('Saving failed. Try again.')
        const { unknown, stale } = setErrors((await response.json()).errors)
        const late = Object.keys(stale).length ? ['The form changed while it was saved. Save again.'] : []
        setNotice([...Object.values(unknown).flat(), ...late].join(' '))
      } catch {
        setNotice('The server could not be reached. Try again.')
      }
    },
  })

  return (
    <form {...form.props}>
      {notice && <IAlert variant="danger">{notice}</IAlert>}
      <IFormItem {...form.item('email')}><IInput {...form.control('email')} /></IFormItem>
      <IButton type="submit" variant="primary" loading={form.pending}>Save</IButton>
    </form>
  )
}
```

`unknown` and `stale` mean the same as in Vue. The focus moves to the first field with an error, and the message goes when its field changes.

**With a form library, or with a state of your own,** give the message to `error` of the `IFormItem`. Then your code takes the message away again and shows the errors that have no field.

## Blade

There is nothing to connect. After a refusal Laravel sends the person back, `x-ispa::form-item` shows the message for its `name`, and the field has what was typed. The controller only has to validate with `$request->validate()` or a form request.

Two cases need one more attribute, and [Forms and dialogs that save](/getting-started/blade#forms-and-dialogs-that-save) explains both:

- Several forms with the same field names on one page need `form-key`, so that only the form that was sent shows the errors.
- A form in a dialog needs `:open`, so that the dialog is open again after the refusal.

### A Blade form that a script sends

Sometimes the page has to stay as it is, for example with a dialog over a long list. Then your script sends the form with `fetch`, and Laravel answers a refusal with JSON. From 2026.12.28, `$ispaErrors` of the Alpine plugin puts these errors at the form items. You call it yourself; a normal form does not need it.

```blade
<x-ispa::form method="post" :action="route('members.store')" novalidate send-once x-data="memberForm" x-on:submit.prevent="$dispatch('ispa-send-wait', send($el))">
    <p role="alert" class="mb-4 text-danger-ink" x-show="notice" x-text="notice" x-cloak></p>
    <x-ispa::form-item name="name" label="Name" html-for="name"><x-ispa::input id="name" name="name" /></x-ispa::form-item>
    <x-ispa::form-item name="email" label="Email" html-for="email"><x-ispa::input id="email" name="email" /></x-ispa::form-item>
    <x-ispa::button native-type="submit" variant="primary">Save</x-ispa::button>
</x-ispa::form>
```

In your JavaScript entry, before `Alpine.start()`:

```js
Alpine.data('memberForm', () => ({
  notice: '',
  async send(form) {
    this.notice = ''
    const sent = new FormData(form)
    try {
      const answer = await fetch(form.action, { method: 'POST', body: sent, headers: { Accept: 'application/json' } })
      if (answer.status === 422) {
        const { unknown, stale } = this.$ispaErrors((await answer.json()).errors, { sent, form })
        const late = Object.keys(stale).length ? ['The form changed while it was saved. Save again.'] : []
        this.notice = [...Object.values(unknown).flat(), ...late].join(' ')
      } else if (answer.ok) location.assign((await answer.json()).url)
      else this.notice = answer.status === 419 ? 'This page is too old. Load it again.' : 'Nothing was saved. Try again.'
    } catch {
      this.notice = 'The server could not be reached. Try again.'
    }
  },
}))
```

The controller validates as always, and answers a success with JSON, here with the address of the next page: `return ['url' => route('members.index')];`.

- **The name of an error is the name of a form item,** also with dots, as in `rows.0.price`. An error of one entry of a list, such as `tags.0`, stands at the field `tags`.
- **Focus.** It moves to the first field with an error, in the order of the page. A closed panel or tab opens first.
- **When a message goes:** when its field changes, at the next call, and when the form is reset. `$ispaErrors({})` takes all of them away.
- **`sent` is the data that you sent.** With it, a message about a field that was changed meanwhile is not shown, and comes back in `stale`. `unknown` has the errors without a form item.
- **Several forms on a page** do not mix, also with the same field names. The errors go to the `form` that you give, or to the form around the element. Give each field an `id` of its own.
- **`ispa-send-wait` with the promise** keeps `send-once` working: the form takes no second submit until the answer is there.

Send one form in one way only. A message that an earlier page load wrote stays at a field that the new answer does not name.

Outside Alpine it is a function: `import { showFormErrors } from '@ispa-tech/element-alpine'`, then `showFormErrors(form, errors, sent)`.

## Plain HTML

`<ispa-form>` shows what the browser finds wrong with a field. Give the browser the message of the server with `setCustomValidity`, and it appears in the same place:

```js
function showErrors(form, errors) {
  for (const [name, messages] of Object.entries(errors)) {
    form.elements.namedItem(name)?.setCustomValidity(messages[0])
  }
  // Writes the messages under the fields, and moves the focus to the first one.
  form.reportValidity()
  // The messages stay until a field changes, but they do not stop the next save.
  for (const field of form.elements) field.setCustomValidity('')
}
```

- `<ispa-form>` goes around the `<form>`, as in [Forms](/getting-started/html#forms).
- From 2026.12.28 the server's message is also shown at a field with the attribute `data-message`. In an earlier release that text took its place; use the attribute of the single check there, such as `data-value-missing`.
- An error whose name has no field is not shown. Write it above the form yourself.

[Your first CRUD with plain HTML](/guides/first-crud-html#5-write-the-script) has the whole page.
