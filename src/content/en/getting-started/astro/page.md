---
title: Getting started with Astro
description: Use the components in Astro pages. They write plain HTML on the server and bring only the styles a page needs.
---

The Astro package has {% component-count platform="astro" /%} components for Astro 5 and later. They write plain HTML when the page is built or requested, so a page has its content without a script. The project needs no UI framework, no Tailwind CSS and no CSS reset.

## Install

```bash
npm install @ispa-tech/element-astro
```

There is nothing else to set up. Each component brings its own stylesheet, and Astro puts on a page only those of the components it shows. The script, 48 kB with gzip, comes once to the pages that have a component which needs it.

## Use a component

```html
---
// src/pages/index.astro
import { IButton, IModal, ISelect } from '@ispa-tech/element-astro'

const cities = [
  { value: 'hue', label: 'Hue' },
  { value: 'hanoi', label: 'Hanoi' },
]
---

<html lang="en" data-theme="light">
  <head>
    <meta charset="utf-8" />
    <title>Orders</title>
  </head>
  <body>
    <ISelect name="city" aria-label="City" showSearch options={cities} />
    <IButton commandfor="terms" command="show-modal">Terms</IButton>
    <IModal id="terms" title="Terms">Orders are sent on weekdays.</IModal>
  </body>
</html>
```

The props have the names of the React package. Attributes such as `name`, `required` and `aria-label` go to the native field inside, and `class` and `style` to the element around it.

## Values and events

An Astro component has no state in the browser. After the page has loaded it is the markup of the [plain HTML package](/getting-started/html), and a script of yours reads it as it reads any form:

```html
<script>
  const city = document.querySelector<HTMLSelectElement>('select[name="city"]')
  city?.addEventListener('change', () => console.log(city.value))
</script>
```

- **There is no `onChange`.** A function in a prop never reaches the browser. Listen to the events in a `<script>`.
- **Modals and drawers.** A button opens one with `commandfor` and `command="show-modal"`, a script with `showModal()`. The OK button closes a modal with the `returnValue` `ok`.
- **Tables.** Sorting and the choice of rows happen in the browser. For pages, use `paginate()` of Astro with `IPagination`, which writes links. The [example application](https://github.com/iSPA-tech/ispa-element/tree/main/examples/astro) does.
- **View transitions** need no call.

## Forms

`IForm` checks its fields with the rules of the browser and writes the message under the field. The server still has to check what it gets.

```html
<IForm method="post">
  <IFormItem for="mail" label="Email" required help="">
    <IInput id="mail" name="email" type="email" required data-value-missing="Enter your email" />
  </IFormItem>
  <IButton type="submit" variant="primary">Send</IButton>
</IForm>
```

While a submit button of a form is `loading` (`aria-busy="true"`), the form is not sent again: another submit button, the Enter key in a field and `requestSubmit()` do nothing.

From the release after 2026.12.24, a date or time that cannot be read stays in its field with the reason, and the form is not sent. A page that sends by script listens for `ispa:text-error` and saves only while the reason is empty.

## Content with markup

A prop that takes React content in React takes a text here, or a slot of the same name. The entries of a list take their content from the slot with their `key`:

```html
<ICard>
  <h2 slot="title">Orders</h2>
  Three orders wait for you.
</ICard>

<ITabs items={[{ key: 'new', label: 'New' }, { key: 'all', label: 'All' }]}>
  <p slot="new">Two new orders.</p>
  <p slot="all">Forty orders.</p>
</ITabs>
```

## Texts and language

The components bring English texts. A middleware changes them for every page. The keys are in the Strings table of each component page:

```ts
// src/middleware.ts
import { defineMiddleware } from 'astro:middleware'

export const onRequest = defineMiddleware(({ locals }, next) => {
  locals.ispaTexts = { 'ispa.modal.close': 'Đóng', 'ispa.datepicker.today': 'Hôm nay' }
  return next()
})
```

The parts that open in the browser, such as the calendar, read the same texts from `<html>`:

```html
<html lang="vi" data-ispa-texts={JSON.stringify(Astro.locals.ispaTexts)}>
```

Numbers and dates follow the `locale` of the component, or else the i18n routing of Astro.

## Dark mode and your colours

Put `data-theme="dark"` on `<html>`. See [Theming](/guides/theming) for a page that follows the operating system, and for your own colours.

## Differences from the React package

- `IStatStrip` takes its tiles as `items`.
- `ITimeline` with `progress` needs `progress` on each item too.
- `ITable` has no pages and no loading state of its own.
- `IDescriptions` takes a number of columns, not one for each screen width.
