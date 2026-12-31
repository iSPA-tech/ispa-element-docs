---
title: Show server errors in a form
description: Put the field errors of a Laravel 422 answer at the fields in Vue, React, Blade and plain HTML, tell the person what could not be shown, and keep late answers out.
---

A server can refuse values that every rule in the browser accepted, for example because a name is taken. Laravel answers such a request with the status 422 and this JSON, and any other server can do the same:

```json
{ "message": "The email is taken.", "errors": { "email": ["The email is taken."] } }
```

Most of this page is about Vue. [React](#react), [Blade](#blade) and [plain HTML](#plain-html) are at the end.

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

React has no form component. Keep the messages in the state, and give each one to `error` of its `IFormItem`:

```tsx
import { IAlert, IButton, IFormItem, IInput } from '@ispa-tech/element-react'
import { useState, type FormEvent } from 'react'

export function MemberForm() {
  const [email, setEmail] = useState('')
  const [errors, setErrors] = useState<Record<string, string[]>>({})
  const [notice, setNotice] = useState('')
  const [saving, setSaving] = useState(false)

  async function save(event: FormEvent) {
    event.preventDefault()
    if (saving) return
    setSaving(true)
    setErrors({})
    setNotice('')
    try {
      const response = await fetch('/api/members', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ email }),
      })
      if (response.status === 422) setErrors((await response.json()).errors)
      else setNotice(response.ok ? 'Saved.' : 'Saving failed. Try again.')
    } catch {
      setNotice('The server could not be reached. Try again.')
    } finally {
      setSaving(false)
    }
  }

  // Without this, an error of a field that the form does not have would be shown nowhere.
  const other = Object.entries(errors).flatMap(([name, messages]) => (name === 'email' ? [] : messages))

  return (
    <form noValidate onSubmit={save}>
      {[...other, notice].filter(Boolean).map((text) => <IAlert key={text}>{text}</IAlert>)}
      <IFormItem label="Email" htmlFor="email" error={errors.email?.[0]}>
        <IInput
          id="email"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value)
            setErrors((old) => ({ ...old, email: [] })) // the message goes when its field changes
          }}
        />
      </IFormItem>
      <IButton type="submit" variant="primary" loading={saving}>Save</IButton>
    </form>
  )
}
```

[Your first CRUD with React](/guides/first-crud-react) has a whole dialog, which also moves the focus to the first field with an error. A form library fits here too: give its message to `error`.

## Blade

There is nothing to connect. After a refusal Laravel sends the person back, `x-ispa::form-item` shows the message for its `name`, and the field has what was typed. The controller only has to validate with `$request->validate()` or a form request.

Two cases need one more attribute, and [Forms and dialogs that save](/getting-started/blade#forms-and-dialogs-that-save) explains both:

- Several forms with the same field names on one page need `form-key`, so that only the form that was sent shows the errors.
- A form in a dialog needs `:open`, so that the dialog is open again after the refusal.

A form that your own script sends with `fetch` gets the 422 answer as JSON. The Blade fields have no method that shows it: write the messages into the page yourself, or let the form be sent in the normal way.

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
- A field with the attribute `data-message` shows that text in place of the server's. Use the attribute of the single check, such as `data-value-missing`, for a field that a server can refuse.
- An error whose name has no field is not shown. Write it above the form yourself.

[Your first CRUD with plain HTML](/guides/first-crud-html#5-write-the-script) has the whole page.
