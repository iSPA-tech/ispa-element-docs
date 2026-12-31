---
title: Formularios en React
description: Guarda los valores de un formulario, compruébalos, envíalos una sola vez y muestra lo que rechazó el servidor, con el hook useIspaForm del paquete de React.
---

A partir de la versión 2026.12.28, el paquete de React tiene un hook para formularios, `useIspaForm`. Guarda los valores, los comprueba, muestra cada mensaje en su campo, envía una sola vez a la vez y coloca los errores de un servidor. No genera ninguna interfaz: tú escribes el `<form>` y pones los campos donde quieras. No hay ningún componente de formulario.

No tienes que usarlo. `IFormItem` sigue mostrando cualquier `error` que le pases, así que una biblioteca de formularios funciona como antes. El hook necesita TypeScript 5.4 o posterior para sus tipos.

## Un primer formulario

```tsx
import { IAlert, IButton, IFormItem, IInput, ISelect, useIspaForm } from '@ispa-tech/element-react'
import { useState } from 'react'

const roles = [{ value: 1, label: 'Trainer' }, { value: 2, label: 'Assistant' }]

export function MemberForm({ onSaved }: { onSaved: () => void }) {
  const [notice, setNotice] = useState('')
  const form = useIspaForm({
    initial: { name: '', email: '', role: null as number | null },
    fields: {
      name: { label: 'Name', rules: [{ required: true, whitespace: true, message: 'Enter a name.' }] },
      email: { label: 'Email', rules: [{ required: true, message: 'Enter an email address.' }, { type: 'email', message: 'This is no email address.' }] },
      role: { label: 'Role' },
    },
    async onSubmit(values, { signal, setErrors }) {
      setNotice('')
      try {
        const answer = await fetch('/api/members', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(values),
          signal,
        })
        if (answer.ok) return onSaved()
        if (answer.status !== 422) return setNotice('Nothing was saved. Try again.')
        const { unknown, stale } = setErrors((await answer.json()).errors)
        const late = Object.keys(stale).length ? ['The form changed while it was saved. Save again.'] : []
        setNotice([...Object.values(unknown).flat(), ...late].join(' '))
      } catch {
        if (!signal.aborted) setNotice('The server could not be reached. Try again.')
      }
    },
  })

  return (
    <form {...form.props}>
      {notice && <IAlert variant="danger" className="mb-4">{notice}</IAlert>}
      <IFormItem {...form.item('name')}><IInput {...form.control('name')} /></IFormItem>
      <IFormItem {...form.item('email')}><IInput {...form.control('email')} type="email" /></IFormItem>
      <IFormItem {...form.item('role')}><ISelect {...form.control('role')} allowClear options={roles} /></IFormItem>
      <IButton type="submit" variant="primary" loading={form.pending}>Save</IButton>
    </form>
  )
}
```

| Parte | Dónde va |
| --- | --- |
| `form.props` | En el `<form>` nativo. Además desactiva las comprobaciones del navegador |
| `form.item('name')` | En el `IFormItem`: etiqueta, asterisco y mensaje |
| `form.control('name')` | En el campo que está dentro: id, name, value y `onChange` |
| `form.checked('news')` | En un `ICheckbox` suelto, en lugar de `control` |
| `form.pending` | Es true mientras el formulario se comprueba y se envía |

Para ejecutar una aplicación completa con este hook, con una lista, un diálogo y un pequeño servidor, sigue [Tu primer CRUD con React](/guides/first-crud-react).

## Los valores y sus tipos

Los tipos salen de `initial`. `form.control('nmae')` no compila, y `values.role` es `number | null`. Escribe el tipo donde el primer valor no diga lo suficiente, como con `null as number | null`.

Un select que la persona vacía da `null`. Un campo numérico da un número o `null`, y un selector de fecha da un `Date` o `null`; [Fechas y horas](/guides/dates) explica cómo enviar un día.

## Reglas

Las reglas son las mismas que en Vue: `required`, `type`, `min`, `max`, `len`, `pattern`, `whitespace`, `enum` y `validator`. Sin un `message`, el paquete escribe uno en inglés con la etiqueta del campo.

- **Para un número, una lista o una fecha, indica el tipo:** `{ required: true, type: 'number', message: 'Enter a price.' }`.
- **El asterisco de la etiqueta** viene de `required`.
- **`trigger` aquí no tiene ningún efecto.** El primer envío comprueba todos los campos y mueve el foco al primero que tiene un mensaje. Después, un campo con un mensaje se comprueba con cada cambio.

Para comprobar un campo cuando la persona sale de él, pídelo:

```tsx
<IInput {...form.control('email')} type="email" onBlur={() => void form.validate(['email'])} />
```

**Una regla que compara dos campos.** Pasa `fields` como una función. Recibe los valores que se están comprobando:

```tsx
fields: (values) => ({
  password: { label: 'Password', rules: [{ required: true, min: 12 }] },
  again: { label: 'Password again', rules: [{ validator: (_, value) => value === values.password, message: 'The two passwords differ.' }] },
}),
```

**Una comprobación que tarda.** Un `validator` puede devolver una promesa. El formulario está en `pending` hasta que haya respondido, y una respuesta sobre un texto anterior se descarta. La comprobación del servidor al guardar sigue siendo necesaria, porque alguien puede ocupar el nombre entretanto:

```tsx
name: {
  label: 'Name',
  rules: [
    { required: true, message: 'Enter a name.' },
    {
      validator: async (_, value) => {
        if (value && (await isTaken(String(value)))) throw new Error('This name is taken.')
      },
    },
  ],
},
```

**Un esquema propio.** `check` recibe todos los valores y devuelve mensajes por el nombre del campo. Se ejecuta junto a las reglas y puede ser asíncrono:

```tsx
check: (values) => ({ until: values.until && values.from && values.until < values.from ? 'The end is before the start.' : undefined }),
```

## Errores del servidor

`setErrors` recibe los `errors` de una respuesta 422 de Laravel tal como son, con una lista de mensajes o un texto para cada nombre. El mensaje desaparece cuando cambia su campo. No impide el siguiente envío, así que la persona puede enviar otra vez el mismo valor.

Devuelve lo que no ha mostrado. Muestra las dos partes; de lo contrario, la persona verá un formulario que no hace nada:

| Parte | Significado |
| --- | --- |
| `unknown` | No hay ningún campo con este nombre en la página |
| `stale` | El campo se cambió mientras se guardaba el formulario |

Captura las excepciones que lance tu petición, como en el primer ejemplo. El hook no muestra ningún mensaje por una conexión fallida.

## Enviado una sola vez

Mientras se ejecuta `onSubmit`, `pending` es true, y una segunda pulsación o Enter no hacen nada. El formulario vuelve a estar listo cuando la promesa se resuelve o se rechaza. Esto evita la mayoría de las peticiones dobles, pero no todas: una segunda pestaña todavía puede enviar una. Donde un duplicado cause daño, el servidor tiene que rechazarlo.

La persona puede seguir escribiendo entretanto. Si tu página descarta el formulario después de guardar, pon `disabled={form.pending}` en los campos.

## Campos anidados y filas

Un nombre es una ruta con puntos, como la escribe Laravel: `address.city`, `rows.0.price`. Las filas son un array dentro de los valores. Añádelas, elimínalas y muévelas con `set`, y da a cada fila una clave propia:

```tsx
type Row = { key: number; item: string; price: number | null }

export function OrderForm({ save }: { save: (rows: Row[]) => Promise<void> }) {
  const next = useRef(1)
  const form = useIspaForm({
    initial: { rows: [{ key: 0, item: '', price: null }] as Row[] },
    fields: (values) =>
      Object.fromEntries(
        values.rows.flatMap((_, index) => [
          [`rows.${index}.item`, { label: 'Item', rules: [{ required: true, message: 'Enter an item.' }] }],
          [`rows.${index}.price`, { label: 'Price', rules: [{ required: true, type: 'number' as const, message: 'Enter a price.' }] }],
        ]),
      ),
    onSubmit: ({ rows }) => save(rows),
  })

  return (
    <form {...form.props}>
      {form.values.rows.map((row, index) => (
        <div key={row.key} className="flex items-start gap-2">
          <IFormItem {...form.item(`rows.${index}.item`)}><IInput {...form.control(`rows.${index}.item`)} /></IFormItem>
          <IFormItem {...form.item(`rows.${index}.price`)}><IInputNumber {...form.control(`rows.${index}.price`)} min={0} /></IFormItem>
          <IButton aria-label={`Remove row ${index + 1}`} onClick={() => form.set('rows', (rows) => rows.filter((other) => other !== row))}>Remove</IButton>
        </div>
      ))}
      <IButton onClick={() => form.set('rows', (rows) => [...rows, { key: next.current++, item: '', price: null }])}>Add a row</IButton>
      <IButton type="submit" variant="primary" loading={form.pending}>Save</IButton>
    </form>
  )
}
```

Las importaciones son `useRef` de React, e `IButton`, `IFormItem`, `IInput`, `IInputNumber` y `useIspaForm` del paquete. Un mensaje se queda con su fila cuando se elimina otra fila.

## Restablecer, y un formulario en un diálogo

`initial` se lee una sola vez. Cuando llega otro registro, tienes dos caminos:

- **Da al diálogo una `key` nueva** cada vez que se abra. React crea entonces un formulario nuevo. El [tutorial](/guides/first-crud-react#5-escribe-el-dialogo) lo hace así.
- **Llama a `form.reset(values)`** cuando se abra el diálogo. Esos valores pasan a ser los nuevos valores iniciales y desaparecen todos los mensajes.

`form.reset()` sin valores, o un botón con `type="reset"`, vuelve a los valores iniciales. Un restablecimiento y un formulario cerrado dan por terminado un envío en curso: su `signal` se aborta, y una respuesta tardía no se muestra. Aun así, puede que el servidor ya haya guardado.

`destroyOnClose` en `IModal` elimina el contenido de un diálogo cerrado, así que nada de él queda en la página. Está desactivado de forma predeterminada.

## Límites

- Es para React en el navegador. En Next.js, el formulario está en un client component.
- No guarda un borrador ni avisa antes de salir de una página con cambios.
- Para mover el foco, un campo de un panel cerrado de `ICollapse` solo se encuentra cuando el panel tiene `forceRender`.
- Cuando los valores vuelven a cambiar en cada ronda de una comprobación, el formulario desiste después de diez rondas. `onFailed` recibe entonces `outOfDate: true`, y tu página tiene que decirlo.

La referencia está en el [formulario](/components/form), y el patrón [Server errors](/patterns#server-errors) tiene una vista previa.
