---
title: Muestra los errores del servidor en un formulario de Vue
description: Coloca los errores de campo de una respuesta 422 de Laravel en los campos de IForm, informa a la persona de lo que no se pudo mostrar y descarta las respuestas tardías.
---

Un servidor puede rechazar valores que todas las reglas del navegador habían aceptado, por ejemplo porque un nombre ya está en uso. Desde la versión 2026.12.24, `IForm` tiene el método `setFieldErrors(errors, values)`, que muestra esos errores en sus campos. Recibe el objeto `errors` de una respuesta 422 de Laravel tal como es.

Esta página trata sobre Vue. React no tiene un componente de formulario: pasa el mensaje a `IFormItem` mediante su prop `error`. En Blade, `x-ispa::form-item` lee por sí mismo la bolsa de errores (error bag).

En Blade, los formularios de una misma página con los mismos nombres de campo necesitan `form-key`, para que solo el formulario que se envió muestre los errores; consulta [Blade](/getting-started/blade#formularios-y-dialogos-que-guardan).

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
