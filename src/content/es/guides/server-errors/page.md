---
title: Muestra los errores del servidor en un formulario
description: Coloca los errores de campo de una respuesta 422 de Laravel en los campos en Vue, React, Blade y HTML puro, informa a la persona de lo que no se pudo mostrar y descarta las respuestas tardías.
---

Un servidor puede rechazar valores que todas las reglas del navegador habían aceptado, por ejemplo porque un nombre ya está en uso. Laravel responde a una petición así con el estado 422 y este JSON, y cualquier otro servidor puede hacer lo mismo:

```json
{ "message": "The email is taken.", "errors": { "email": ["The email is taken."] } }
```

La mayor parte de esta página trata sobre Vue. [React](#react), [Blade](#blade) y [HTML puro](#html-puro) están al final.

En Vue, `IForm` tiene desde la versión 2026.12.24 el método `setFieldErrors(errors, values)`, que muestra esos errores en sus campos. Recibe el objeto `errors` tal como es.

## Un ejemplo completo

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

Los nombres anidados se escriben con puntos, como hace Laravel: `address.city`, o `rows.0.price` para una fila de una lista.

## Pasa el objeto de `finish`

El segundo argumento es el objeto que entregó `finish`, ese mismo y no una copia como `{ ...values }`. Gracias a él, el formulario reconoce a qué envío se está respondiendo. Si la persona editó un campo entretanto, o volvió a enviar el formulario, no se muestra en el valor nuevo un error referido al valor antiguo.

No se acepta el objeto que devuelve `validate()`. Si tu botón de guardar está fuera del formulario, envía el formulario HTML y guarda en `finish`:

```ts
form.value?.$el.requestSubmit()
```

## Muestra lo que se devuelve

El método devuelve los errores que no ha mostrado. Muestra las dos partes; de lo contrario, la persona verá un formulario que no hace nada:

| Parte | Significado |
| --- | --- |
| `unknown` | Ningún campo del formulario tiene ese nombre. |
| `stale` | El error llegó demasiado tarde: el campo se editó o se eliminó, o el formulario se volvió a enviar o se restableció. |

## Cuándo desaparece un error

Un error desaparece cuando cambia el valor de su campo, cuando se elimina su fila o cuando el siguiente envío supera las reglas. Nunca impide el siguiente envío, así que la persona puede enviar otra vez el mismo valor.

En una lista, da a cada fila una `:key` propia, como un id, y no el índice. Así el error sigue a su fila.

## Un diálogo que conserva su formulario

Un formulario en un diálogo de edición suele mostrar un registro tras otro en el mismo modelo. Llama a `resetFields()` antes de escribir el siguiente registro, para que una respuesta tardía sobre el primer registro no se muestre en el segundo:

```ts
function edit(member: Member) {
  form.value?.resetFields()
  Object.assign(model, member)
  open.value = true
}
```

El formulario también reconoce que se trata de otro registro por su `id`, cuando el modelo tiene uno. Las reglas completas están en la referencia del [formulario](/components/form).

## React

React no tiene un componente de formulario. Guarda los mensajes en el estado y pasa cada uno a la prop `error` de su `IFormItem`:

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

[Tu primer CRUD con React](/guides/first-crud-react) tiene un diálogo completo, que además mueve el foco al primer campo con un error. Aquí también encaja una biblioteca de formularios: pasa su mensaje a `error`.

## Blade

No hay nada que conectar. Después de un rechazo, Laravel devuelve a la persona a la página, `x-ispa::form-item` muestra el mensaje de su `name` y el campo tiene lo que se escribió. El controlador solo tiene que validar con `$request->validate()` o con un form request.

Dos casos necesitan un atributo más, y [Formularios y diálogos que guardan](/getting-started/blade#formularios-y-dialogos-que-guardan) explica ambos:

- Varios formularios con los mismos nombres de campo en una página necesitan `form-key`, para que solo el formulario que se envió muestre los errores.
- Un formulario en un diálogo necesita `:open`, para que el diálogo vuelva a estar abierto después del rechazo.

Un formulario que tu propio script envía con `fetch` recibe la respuesta 422 como JSON. Los campos de Blade no tienen ningún método que la muestre: escribe tú los mensajes en la página, o deja que el formulario se envíe de la forma normal.

## HTML puro

`<ispa-form>` muestra lo que el navegador encuentra mal en un campo. Entrega al navegador el mensaje del servidor con `setCustomValidity`, y aparecerá en el mismo lugar:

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

- `<ispa-form>` va alrededor del `<form>`, como en [Formularios](/getting-started/html#formularios).
- Un campo con el atributo `data-message` muestra ese texto en lugar del texto del servidor. Para un campo que un servidor pueda rechazar, usa el atributo de la comprobación concreta, como `data-value-missing`.
- Un error cuyo nombre no corresponde a ningún campo no se muestra. Escríbelo tú encima del formulario.

[Tu primer CRUD con HTML puro](/guides/first-crud-html#5-escribe-el-script) tiene la página completa.
