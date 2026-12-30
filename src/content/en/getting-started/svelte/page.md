---
title: Getting started with Svelte and SvelteKit
description: Use the components in Svelte 5, with bindings, snippets and form actions.
---

The Svelte package has {% component-count platform="svelte" /%} components for Svelte 5.57 and later, with or without SvelteKit. They render on the server. The project needs no Tailwind CSS and no CSS reset.

## Install

```bash
npm install @ispa-tech/element-svelte
```

There is nothing else to set up. Each component brings its own stylesheet, and Vite puts on a page only those of the components it shows. A script of 48 kB with gzip loads after the page is there, and only when the page has a component which needs it.

## Use a component

```html
<script lang="ts">
  import { IButton, IModal, ISelect } from '@ispa-tech/element-svelte'

  let city = $state<string>()
  let open = $state(false)
  const cities = [
    { value: 'hue', label: 'Hue' },
    { value: 'hanoi', label: 'Hanoi' },
  ]
</script>

<ISelect bind:value={city} aria-label="City" showSearch options={cities} />
<IButton onclick={() => (open = true)}>Order</IButton>
<IModal bind:open title="Place this order?" onok={() => console.log(city)}>It goes to {city}.</IModal>
```

- **Bindings.** You can bind everything that a person changes: `value`, `checked`, `open`, the `active` tab, the `current` page, the `selected` rows. Without a binding the component keeps the value itself.
- **Events** are functions with the names of Svelte: `onchange`, `onselect`, `onok`, `ondismiss`.
- **Attributes** such as `name`, `required` and `aria-label` go to the native field, `class` and `style` to the element around it.
- **A modal waits.** When `onok` returns `false`, or a promise that gives `false`, the modal stays open. The button is busy until the promise is done.

## Forms

Every field sends its value by `name`, so a form action of SvelteKit reads it from `request.formData()`. `IForm` checks the fields with the rules of the browser and writes the message under the field. The server still has to check what it gets.

```html
<IForm method="post">
  <IFormItem for="mail" label="Email" required help="">
    <IInput id="mail" name="email" type="email" required data-value-missing="Enter your email" />
  </IFormItem>
  <IButton type="submit" variant="primary">Send</IButton>
</IForm>
```

While a submit button of a form is `loading`, the form is not sent again: another submit button, the Enter key in a field and `requestSubmit()` do nothing. The click that turns `loading` on still sends the form.

`onok` of a modal can return a promise. Until it settles, OK is busy and the person cannot close the dialog. The dialog closes when the promise fulfils. It stays open when the promise rejects or gives `false`, so show the error yourself:

```html
<IModal bind:open title="Rename the tag" onok={saveTag}>
  <IInput bind:value={name} aria-label="Name" />
</IModal>
```

From the release after 2026.12.24, a date or time that cannot be read stays in its field with the reason, and the form is not sent. A page that sends by script listens for `ontexterror` and saves only while the reason is empty.

## Content with markup

The props have the names of the React package. A prop that takes React content in React takes a text or a snippet here. One snippet writes the cells of a table:

```html
<script lang="ts">
  import { ITable, ITag, type ITableColumn } from '@ispa-tech/element-svelte'

  const orders = [
    { id: 1041, paid: true },
    { id: 1042, paid: false },
  ]
  const columns = [
    { title: 'Order', dataIndex: 'id' },
    { title: 'State', dataIndex: 'paid' },
  ]
</script>

{#snippet cell(order: (typeof orders)[number], column: ITableColumn, value: unknown)}
  {#if column.dataIndex === 'paid'}
    <ITag color={order.paid ? 'success' : 'warning'}>{order.paid ? 'Paid' : 'Open'}</ITag>
  {:else}
    {value}
  {/if}
{/snippet}

<ITable rowKey="id" dataSource={orders} {columns} {cell} />
```

The snippet writes every cell. Keep the `{value}` branch, or the other columns stay empty.

## Texts and language

The components bring English texts. The layout of the site changes them. The keys are in the Strings table of each component page:

```html
<!-- src/routes/+layout.svelte -->
<script lang="ts">
  import { setTexts } from '@ispa-tech/element-svelte'

  let { children } = $props()
  setTexts({ 'ispa.modal.close': 'Đóng', 'ispa.datepicker.today': 'Hôm nay' })
</script>

{@render children()}
```

The parts that open in the browser, such as the calendar, read the same texts as JSON from `data-ispa-texts` on `<html>`, in `src/app.html`:

```html
<html lang="vi" data-ispa-texts='{"ispa.modal.close": "Đóng", "ispa.datepicker.today": "Hôm nay"}'>
```

Numbers and dates follow the `locale` of the component, or else the `lang` of the page. The server does not know that `lang`, so give a number its `locale` when the page is not in English. Otherwise it changes its form when the script starts.

## Dark mode and your colours

Put `data-theme="dark"` on `<html>`. See [Theming](/guides/theming) for a page that follows the operating system, and for your own colours.

## Differences from the React package

- `IStatStrip` takes its tiles as `items`.
- `rootId` is the id of the element around a date or time picker; `id` goes to its input.

The repository has [a small SvelteKit application](https://github.com/iSPA-tech/ispa-element/tree/main/examples/sveltekit) with a form, a table and a drawer.
