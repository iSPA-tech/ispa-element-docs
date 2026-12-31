---
title: Dates and times
description: What a date picker gives you in Vue, React and Blade, how to send it to a server without losing a day, and what happens to text that is no date.
---

Most faults with dates come from one mix-up: a **day**, such as a birthday, is treated as a **moment**, such as the time of a payment. A day has no time zone. This page shows how to keep it a day from the field to the database.

## What a picker gives you

| Framework | Value | To get the text `2027-03-01` |
| --- | --- | --- |
| Vue | A `dayjs` value, or a text when you set `value-format` | `value-format="YYYY-MM-DD"` |
| React | A `Date` in the time zone of the browser, or `null` | A small function, see [React](#react) |
| Blade | A text in the form data | This is the default |

`format` is what the person sees and types, and it is separate. A page can show `01/03/2027` and send `2027-03-01`.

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

`delivery` is a text all the time. You can compare two of them with `<`, and put them into JSON as they are.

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

Do not use `date.toISOString().slice(0, 10)` for a day. It answers in UTC, so east of London the day before is sent.

## Blade

```blade
<x-ispa::form-item name="delivery" label="Delivery day" html-for="delivery" extra="Day/month/year">
    <x-ispa::date-picker id="delivery" name="delivery" format="DD/MM/YYYY" value-format="YYYY-MM-DD" :model-value="$order->delivery" min="2027-01-01" />
</x-ispa::form-item>
```

The form sends `2027-03-01`. Before Alpine has started, the field sends the text that it shows; leave `format` out, and the server gets one format in both cases.

Give the column the type `date`, and the model the cast `'delivery' => 'date'`. In the rules, use `['required', 'date_format:Y-m-d']`.

## A date with a time

A meeting or a payment is a moment. Set `show-time` (`showTime` in React). The value is then the time on the clock of the person, without a time zone. Before you send it, turn it into UTC: with `toISOString()` on the `Date` of React, or with `.toDate().toISOString()` on a `dayjs` value in Vue. A Blade form sends the time of that clock as text, so the server has to know which time zone it means. Show the moment again in the time zone of the reader.

## Text that is no date

A person can type instead of choosing. Text such as `31/02/2027` is not guessed. It stays in the field with the reason, the form is not sent, and your value stays what it was. This is so in every web package since 2026.12.25.

Without a form, nothing stops your code. Listen for the reason, and save only while it is empty:

| Vue | React | Blade |
| --- | --- | --- |
| `@text-error` | `onTextError` | `x-on:text-error` |

Say the format beside the field, as `extra` does above.

## Other formats to type

By default a picker reads only the `format` that it shows. A field that shows `31 Dec 2026` is pleasant to read and slow to type. From 2026.12.28, `inputFormats` lists other ways of writing that the field takes, in Vue, React and Blade:

| Vue | React | Blade |
| --- | --- | --- |
| `:input-formats="['D/M/YYYY', 'YYYYMMDD']"` | `inputFormats={['D/M/YYYY', 'YYYYMMDD']}` | `:input-formats="['D/M/YYYY', 'YYYYMMDD']"` |

With `format="D MMM YYYY"`, a person types or pastes `31/12/2026`, and the field shows `31 Dec 2026`. The value that you save has the same form as before.

- **`format` comes first.** The others are tried only when the text does not fit it.
- **Nothing is guessed.** The order of day and month comes from your list, never from the language of the page or of the browser. If you list both `D/M/YYYY` and `M/D/YYYY`, the text `01/02/2027` fits two dates and is refused. List only one of them.
- `D` and `M` take one or two digits, `DD` and `MM` always two. `YY` is a year from 2000 to 2099.
- With a time in the picker, a format without a time keeps the time of the value, or takes 00:00.
- A week picker does not use the list.
- In Blade without JavaScript, the text is posted as it was typed. Then only the server can read it.

## When typed text becomes the value

While a person types, nothing is checked and your value does not change. The text is read when the person presses Enter, leaves the field or sends the form. Escape drops it, and the old value stands there again.

## Days that cannot be chosen

`disabled-date` (Vue) and `disabledDate` (React) take a function that says whether a day is blocked. Blade takes `min`, `max` and a list in `:disabled-dates`. A blocked day can be neither chosen nor typed.

This check runs in the browser only. Test the same rule on the server, and remember that a saved record can hold a day that is blocked today.

The [date picker](/components/date-picker), the [range picker](/components/range-picker) and the [time picker](/components/time-picker) have all options and live examples.
