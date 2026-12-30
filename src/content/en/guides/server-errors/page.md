---
title: Show server errors in a Vue form
description: Put the field errors of a Laravel 422 answer at the fields of IForm, tell the person what could not be shown, and keep late answers out.
---

A server can refuse values that every rule in the browser accepted, for example because a name is taken. Since 2026.12.24, `IForm` has the method `setFieldErrors(errors, values)`, which shows such errors at their fields. It takes the `errors` object of a Laravel 422 answer as it is.

This page is about Vue. React has no form component: give the message to `IFormItem` through its `error` prop. In Blade, `x-ispa::form-item` reads the error bag by itself.

In Blade, forms with the same field names on one page need `form-key`, so that only the form that was sent shows the errors, see [Blade](/getting-started/blade#forms-and-dialogs-that-save).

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
