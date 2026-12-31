---
title: Fechas y horas
description: Lo que te entrega un selector de fecha en Vue, React y Blade, cómo enviarlo a un servidor sin perder un día y qué ocurre con un texto que no es una fecha.
---

La mayoría de los fallos con fechas vienen de una misma confusión: un **día**, como un cumpleaños, se trata como un **instante**, como la hora de un pago. Un día no tiene zona horaria. Esta página muestra cómo conservarlo como día desde el campo hasta la base de datos.

## Lo que te entrega un selector

| Framework | Valor | Para obtener el texto `2027-03-01` |
| --- | --- | --- |
| Vue | Un valor de `dayjs`, o un texto cuando defines `value-format` | `value-format="YYYY-MM-DD"` |
| React | Un `Date` en la zona horaria del navegador, o `null` | Una función pequeña, consulta [React](#react) |
| Blade | Un texto en los datos del formulario | Es el comportamiento predeterminado |

`format` es lo que la persona ve y escribe, y es independiente. Una página puede mostrar `01/03/2027` y enviar `2027-03-01`.

## Vue

```vue
<script setup lang="ts">
import { IDatePicker, IFormItem } from '@ispa-tech/element-vue'
import { ref } from 'vue'

const delivery = ref<string | null>('2027-03-01')
</script>

<template>
  <IFormItem label="Delivery day" extra="Day/month/year">
    <IDatePicker v-model="delivery" value-format="YYYY-MM-DD" format="DD/MM/YYYY" />
  </IFormItem>
</template>
```

`delivery` es un texto en todo momento. Puedes comparar dos de ellos con `<` y ponerlos en JSON tal como están.

## React

```tsx
import { IDatePicker, IFormItem } from '@ispa-tech/element-react'
import { useState } from 'react'

/** 2027-03-01, in the time zone of the browser. */
function toDay(date: Date) {
  const two = (value: number) => String(value).padStart(2, '0')
  return `${date.getFullYear()}-${two(date.getMonth() + 1)}-${two(date.getDate())}`
}

/** The other way. `new Date('2027-03-01')` is midnight in London, which is still 28 February in New York. */
function fromDay(day: string) {
  const [year, month, date] = day.split('-').map(Number)
  return new Date(year, month - 1, date)
}

export function DeliveryDay() {
  const [delivery, setDelivery] = useState('2027-03-01')

  return (
    <IFormItem label="Delivery day" htmlFor="delivery" extra="Day/month/year">
      <IDatePicker
        id="delivery"
        format="DD/MM/YYYY"
        value={delivery ? fromDay(delivery) : null}
        onChange={(date) => setDelivery(date ? toDay(date) : '')}
      />
    </IFormItem>
  )
}
```

No uses `date.toISOString().slice(0, 10)` para un día. Responde en UTC, así que al este de Londres se envía el día anterior.

## Blade

```blade
<x-ispa::form-item name="delivery" label="Delivery day" html-for="delivery" extra="Day/month/year">
    <x-ispa::date-picker id="delivery" name="delivery" format="DD/MM/YYYY" value-format="YYYY-MM-DD" :model-value="$order->delivery" min="2027-01-01" />
</x-ispa::form-item>
```

El formulario envía `2027-03-01`. Antes de que Alpine haya arrancado, el campo envía el texto que muestra; si no indicas `format`, el servidor recibe el mismo formato en los dos casos.

Da a la columna el tipo `date` y al modelo el cast `'delivery' => 'date'`. En las reglas, usa `['required', 'date_format:Y-m-d']`.

## Una fecha con hora

Una reunión o un pago es un instante. Define `show-time` (`showTime` en React). El valor es entonces la hora del reloj de la persona, sin zona horaria. Antes de enviarlo, conviértelo a UTC: con `toISOString()` sobre el `Date` de React, o con `.toDate().toISOString()` sobre un valor de `dayjs` en Vue. Un formulario de Blade envía como texto la hora de ese reloj, así que el servidor tiene que saber a qué zona horaria se refiere. Muestra de nuevo el instante en la zona horaria de quien lo lee.

## Texto que no es una fecha

Una persona puede escribir en lugar de elegir. Un texto como `31/02/2027` no se interpreta por aproximación. Se queda en el campo con el motivo, el formulario no se envía y tu valor sigue siendo el que era. Es así en todos los paquetes web desde la versión 2026.12.25.

Sin un formulario, nada detiene tu código. Escucha el motivo y guarda solo mientras esté vacío:

| Vue | React | Blade |
| --- | --- | --- |
| `@text-error` | `onTextError` | `x-on:text-error` |

Indica el formato junto al campo, como hace `extra` más arriba.

## Otros formatos para escribir

De forma predeterminada, un selector solo lee el `format` que muestra. Un campo que muestra `31 Dec 2026` es agradable de leer y lento de escribir. A partir de la versión 2026.12.28, `inputFormats` enumera otras formas de escritura que el campo acepta, en Vue, React y Blade:

| Vue | React | Blade |
| --- | --- | --- |
| `:input-formats="['D/M/YYYY', 'YYYYMMDD']"` | `inputFormats={['D/M/YYYY', 'YYYYMMDD']}` | `:input-formats="['D/M/YYYY', 'YYYYMMDD']"` |

Con `format="D MMM YYYY"`, una persona escribe o pega `31/12/2026`, y el campo muestra `31 Dec 2026`. El valor que guardas tiene la misma forma que antes.

- **`format` va primero.** Los demás solo se prueban cuando el texto no encaja en él.
- **No se adivina nada.** El orden del día y el mes viene de tu lista, nunca del idioma de la página o del navegador. Si incluyes tanto `D/M/YYYY` como `M/D/YYYY`, el texto `01/02/2027` encaja en dos fechas y se rechaza. Incluye solo uno de los dos.
- `D` y `M` admiten uno o dos dígitos; `DD` y `MM`, siempre dos. `YY` es un año de 2000 a 2099.
- Si el selector incluye una hora, un formato sin hora conserva la hora del valor, o toma las 00:00.
- Un selector de semana no usa la lista.
- En Blade sin JavaScript, el texto se envía tal como se escribió. Entonces solo el servidor puede leerlo.

## Cuándo el texto escrito pasa a ser el valor

Mientras una persona escribe, no se comprueba nada y tu valor no cambia. El texto se lee cuando la persona presiona Enter, sale del campo o envía el formulario. Escape lo descarta, y el valor anterior vuelve a aparecer.

## Días que no se pueden elegir

`disabled-date` (Vue) y `disabledDate` (React) reciben una función que indica si un día está bloqueado. Blade recibe `min`, `max` y una lista en `:disabled-dates`. Un día bloqueado no se puede elegir ni escribir.

Esta comprobación solo se ejecuta en el navegador. Comprueba la misma regla en el servidor y recuerda que un registro guardado puede contener un día que hoy está bloqueado.

El [selector de fecha](/components/date-picker), el [selector de rango](/components/range-picker) y el [selector de hora](/components/time-picker) tienen todas las opciones y ejemplos en vivo.
