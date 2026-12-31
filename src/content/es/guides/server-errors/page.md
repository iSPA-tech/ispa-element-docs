---
title: Muestra los errores del servidor en un formulario
description: Coloca los errores de campo de una respuesta 422 de Laravel en los campos en Vue, React, Blade y HTML puro, informa a la persona de lo que no se pudo mostrar y descarta las respuestas tardías.
---

Un servidor puede rechazar valores que todas las reglas del navegador habían aceptado, por ejemplo porque un nombre ya está en uso. Laravel responde a una petición así con el estado 422 y este JSON, y cualquier otro servidor puede hacer lo mismo:

```json
{ "message": "The email is taken.", "errors": { "email": ["The email is taken."] } }
```

La primera parte de esta página trata sobre Vue. Después vienen [React](#react), [Blade](#blade) y [HTML puro](#html-puro).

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

`setErrors` del hook [useIspaForm](/guides/react-form) recibe el objeto `errors` tal como es. Está en el paquete a partir de la versión 2026.12.28:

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

`unknown` y `stale` significan lo mismo que en Vue. El foco pasa al primer campo con un error, y el mensaje desaparece cuando cambia su campo.

**Con una biblioteca de formularios, o con un estado propio,** pasa el mensaje a `error` del `IFormItem`. En ese caso, tu código retira el mensaje y muestra los errores que no tienen campo.

## Blade

No hay nada que conectar. Después de un rechazo, Laravel devuelve a la persona a la página, `x-ispa::form-item` muestra el mensaje de su `name` y el campo tiene lo que se escribió. El controlador solo tiene que validar con `$request->validate()` o con un form request.

Dos casos necesitan un atributo más, y [Formularios y diálogos que guardan](/getting-started/blade#formularios-y-dialogos-que-guardan) explica ambos:

- Varios formularios con los mismos nombres de campo en una página necesitan `form-key`, para que solo el formulario que se envió muestre los errores.
- Un formulario en un diálogo necesita `:open`, para que el diálogo vuelva a estar abierto después del rechazo.

### Un formulario Blade que envía un script

A veces la página tiene que quedarse como está, por ejemplo con un diálogo sobre una lista larga. Entonces tu script envía el formulario con `fetch`, y Laravel responde a un rechazo con JSON. A partir de la versión 2026.12.28, `$ispaErrors` del plugin de Alpine coloca estos errores en los elementos de formulario. Lo llamas tú; un formulario normal no lo necesita.

```blade
<x-ispa::form method="post" :action="route('members.store')" novalidate send-once x-data="memberForm" x-on:submit.prevent="$dispatch('ispa-send-wait', send($el))">
    <p role="alert" class="mb-4 text-danger-ink" x-show="notice" x-text="notice" x-cloak></p>
    <x-ispa::form-item name="name" label="Name" html-for="name"><x-ispa::input id="name" name="name" /></x-ispa::form-item>
    <x-ispa::form-item name="email" label="Email" html-for="email"><x-ispa::input id="email" name="email" /></x-ispa::form-item>
    <x-ispa::button native-type="submit" variant="primary">Save</x-ispa::button>
</x-ispa::form>
```

En tu archivo JavaScript principal, antes de `Alpine.start()`:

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

El controlador valida como siempre y responde a un éxito con JSON, aquí con la dirección de la página siguiente: `return ['url' => route('members.index')];`.

- **El nombre de un error es el nombre de un elemento de formulario,** también con puntos, como en `rows.0.price`. Un error de una entrada de una lista, como `tags.0`, aparece en el campo `tags`.
- **Foco.** Pasa al primer campo con un error, en el orden de la página. Un panel o una pestaña que estén cerrados se abren primero.
- **Cuándo desaparece un mensaje:** cuando cambia su campo, en la siguiente llamada y cuando se restablece el formulario. `$ispaErrors({})` los quita todos.
- **`sent` son los datos que enviaste.** Con ellos, un mensaje sobre un campo que se cambió entretanto no se muestra y vuelve en `stale`. `unknown` contiene los errores sin elemento de formulario.
- **Varios formularios en una página** no se mezclan, tampoco con los mismos nombres de campo. Los errores van al `form` que indiques, o al formulario que rodea al elemento. Da a cada campo su propio `id`.
- **`ispa-send-wait` con la promesa** mantiene `send-once` en funcionamiento: el formulario no acepta un segundo envío hasta que llega la respuesta.

Envía cada formulario de una sola manera. Un mensaje que escribió una carga anterior de la página permanece en un campo que la nueva respuesta no nombra.

Fuera de Alpine es una función: `import { showFormErrors } from '@ispa-tech/element-alpine'` y después `showFormErrors(form, errors, sent)`.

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
- A partir de la versión 2026.12.28, el mensaje del servidor también se muestra en un campo con el atributo `data-message`. En una versión anterior, ese texto ocupaba su lugar; allí usa el atributo de la comprobación concreta, como `data-value-missing`.
- Un error cuyo nombre no corresponde a ningún campo no se muestra. Escríbelo tú encima del formulario.

[Tu primer CRUD con HTML puro](/guides/first-crud-html#5-escribe-el-script) tiene la página completa.
