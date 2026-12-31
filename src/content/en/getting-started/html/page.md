---
title: Getting started with plain HTML
description: Use the components on any page with one stylesheet and one script, without a framework or a build step.
---

`@ispa-tech/element-html` is one stylesheet and one script for pages without a framework: a static site, a PHP or WordPress theme, a page with htmx, a report. It has {% component-count platform="html" /%} components. The page needs no build step, no Tailwind CSS and no CSS reset.

To build a whole page from an empty folder, follow [Your first CRUD with plain HTML](/guides/first-crud-html).

## Try it

Save this as a file and open it in a browser:

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>iSPA Element</title>
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@ispa-tech/element-html@2026.12.28/dist/element.css" />
    <script src="https://cdn.jsdelivr.net/npm/@ispa-tech/element-html@2026.12.28/dist/element.iife.js" defer></script>
  </head>
  <body>
    <span class="ispa-badge ispa-badge--success ispa-badge--md">Paid</span>

    <ispa-copy-button value="ORDER-1042" label="Copy the order number"></ispa-copy-button>

    <ispa-popconfirm question="Delete this order?" ok-text="Delete" danger>
      <button type="button" class="ispa-button ispa-button--danger ispa-button--base" id="delete">Delete</button>
    </ispa-popconfirm>

    <script>
      // The click arrives only after the question was answered with OK.
      document.querySelector('#delete').addEventListener('click', (event) => {
        event.target.textContent = 'Deleted'
      })
    </script>
  </body>
</html>
```

Keep the version in the address, so that a new release does not change your page before you have tried it.

## Install

**On your own server.** Fetch the npm package once, and copy its two files to your site, here into the folder `assets`:

```bash
npm install --save-exact @ispa-tech/element-html@2026.12.28
cp node_modules/@ispa-tech/element-html/dist/element.css node_modules/@ispa-tech/element-html/dist/element.iife.js assets/
```

The page then loads them from there:

```html
<link rel="stylesheet" href="/assets/element.css" />
<script src="/assets/element.iife.js" defer></script>
```

**With a bundler:**

```bash
npm install --save-exact @ispa-tech/element-html
```

```js
import '@ispa-tech/element-html'
import '@ispa-tech/element-html/element.css'
```

| File | With gzip | What it holds |
| --- | --- | --- |
| `element.css` | 28 kB | The tokens, light and dark, and the styles of every component |
| `element.iife.js`, or `element.js` as a module | 48 kB | The behavior. Load one of the two. |

## How the components work

You write the markup, so the content is on the page before the script runs. There are four kinds:

| Kind | Components | Without the script |
| --- | --- | --- |
| Classes only | Button, badge, tag, card, steps, timeline, progress, statistic, pagination, checkbox, radio, switch, rating and others | The same, but the close button of a tag or a badge does nothing, and a busy button still answers a press |
| A native element with some help | Modal and drawer (`<dialog>`), popover, collapse (`<details>`), text field, number field | They open and send their value. The dark area, the scroll lock and the buttons in a field are missing. |
| A tag around native elements | Select with a search, date and time pickers, slider, tabs, table, tree, lightbox, popconfirm | The native elements work: the select and the calendar of the browser, a plain list, links to the pictures |
| A tag that draws itself | Copy button, tooltip, QR code, count, countdown | Not drawn. A QR code, a count and a countdown show what you wrote inside the tag. |

A popconfirm asks nothing without the script, and the button does its work at once. Ask again on the server before you delete something that cannot be brought back.

Copy the markup from the [component pages](/components): choose HTML as the platform, and open the code of an example. Each component takes one class for the variant and one for the size, and each part that a choice changes has its own class too.

## State comes from attributes

A component has no class for "disabled" or "on". It follows the attributes that screen readers use:

| Attribute | On | Look |
| --- | --- | --- |
| `disabled` | Button, field | Faded |
| `aria-busy="true" aria-disabled="true"` | Button | Busy. It keeps the focus and ignores presses. |
| `aria-invalid="true"` | Field | A red edge |
| `checked` | Checkbox, radio, switch, chip, star | On |
| `aria-pressed="true"` | Toggle button | On |
| `aria-current="page"` | Link of the pagination | The page shown |
| `hidden` | Any component | Not shown |

## Forms

The value is always that of the native field inside. A form sends it by `name`, and the usual `input` and `change` events come from it.

After a script sets a value, or changes the markup inside a tag, call `refresh()` on the tag. Otherwise it goes on showing the old one:

```js
const city = document.querySelector('#city')
city.value = 'hue'
city.closest('ispa-select').refresh()
```

`<ispa-form>` around a `<form>` checks the fields with the rules of the browser, and writes the message under the field:

```html
<ispa-form>
  <form method="post" action="/subscribe">
    <div class="ispa-form-item ispa-form-item--vertical ispa-form-item--default">
      <label class="ispa-form-item__label ispa-form-item__label--vertical" for="mail">Email</label>
      <div class="ispa-form-item__body">
        <span class="ispa-input ispa-input--base ispa-input--default ispa-input--full">
          <span class="ispa-input__field ispa-input__field--base ispa-input__field--default">
            <input class="ispa-input__input" type="email" id="mail" name="email" required data-value-missing="Enter your email" />
          </span>
        </span>
        <div class="ispa-form-item__help ispa-form-item__help--default"></div>
      </div>
    </div>
    <button type="submit" class="ispa-button ispa-button--primary ispa-button--base">Send</button>
  </form>
</ispa-form>
```

The server still has to check what it gets.

While a submit button of a form has `aria-busy="true"`, the script does not let the form be sent again: another submit button, the Enter key in a field and `requestSubmit()` do nothing. Take the attribute away when the work is done. `form.submit()` is not stopped.

Since 2026.12.25, a date or time that cannot be read stays in its field with the reason, and the form is not sent. A page that sends by script listens for `ispa:text-error` and saves only while the reason is empty.

## Dialogs

A button opens a dialog with two attributes, without a script of yours. A browser that does not know them yet gets the same from the element script:

```html
<button type="button" class="ispa-button ispa-button--default ispa-button--base" commandfor="terms" command="show-modal">
  Terms
</button>
```

`command="close"` closes the dialog with the `value` of the button, and `command="request-close"` cancels it. The [modal page](/components/modal) has the whole markup.

## Events

The events of the tags bubble, and their names start with `ispa:`. For some of them the page can answer later: the button is busy until the promise is done.

```js
document.querySelector('#publish').addEventListener('ispa:confirm', (event) => {
  event.detail.wait(fetch('/publish', { method: 'POST' }))
})
```

The [readme of the package](https://github.com/iSPA-tech/ispa-element/tree/main/packages/html#readme) lists every tag with its attributes and events.

## Content that arrives later

A part of the page that htmx, a page transition or your own script adds later works without a call.

## Texts and language

The tags speak English. `data-ispa-texts` gives other words, for the whole page on `<html>`, or on one tag. The keys are in the Strings table of each component page:

```html
<html lang="vi" data-ispa-texts='{"ispa.datepicker.today": "Hôm nay", "ispa.popconfirm.cancel": "Hủy"}'>
```

Dates, numbers and the names of the months follow `lang`.

## Dark mode and your colours

Put `data-theme="dark"` on `<html>`. The components do not follow the setting of the operating system by themselves. The stylesheet does not colour the page around the components either. [Theming](/guides/theming) shows both.
