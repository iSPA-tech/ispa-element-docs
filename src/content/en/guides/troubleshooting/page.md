---
title: Troubleshooting
description: Faults that are easy to make with iSPA Element and hard to see, each with its cause and its fix.
---

Each entry below is a fault that you can meet with a released version. The cause comes first, then the fix.

## A component renders without styles

**Vue.** Tailwind builds only the classes it finds. Add the package as a source in the CSS entry file, with a path that is relative to that file:

```css
@source "../node_modules/@ispa-tech/element-vue/dist";
```

**Blade.** The views and the Alpine plugin are two sources. Without the second one, the dialog of `$ispaConfirm` opens in the corner of the page, narrow and with a faint backdrop, because its classes are set from JavaScript:

```css
@source "../../vendor/ispa-tech/element-blade/resources/views";
@source "../../node_modules/@ispa-tech/element-alpine/dist/classes.txt";
```

The paths count from `resources/css/app.css`. Laravel keeps compiled views, so a page can look right from an old build while the source line is wrong. Run `php artisan view:clear` before you build and check again.

**Plain HTML.** A component that is used through a class, such as `class="ispa-pagination"`, gets its styles from `@ispa-tech/element-css/<name>.css`. The script of `@ispa-tech/element-html` is needed only for the custom elements, such as `<ispa-dialog>`.

## `<i-button>` shows as plain text, and the console says "Failed to resolve component"

The tag is not registered. Either the plugin is not installed, or the name is misspelt (`<i-buton>`). Vue then renders an unknown element and warns in development only.

Import the component by name in the file that uses it, or install the plugin once:

```ts
import { IButton } from '@ispa-tech/element-vue'
```

Importing by name also keeps the bundle small. In the example `vue-admin-list`, moving from the plugin to named imports took the JavaScript from 812 kB to 345 kB.

## A button has the wrong look and nothing warns

`variant`, `size` and `shape` are typed as strings, so a wrong value passes the type check and the build. From the next release, a development server writes a console warning in Vue and React for an unknown `variant` or `size`.

| Written | What renders | Write instead |
|---|---|---|
| `variant="nonsense"` | The gray look | A variant from the [button page](/components/button) |
| `size="small"`, `size="large"` | The base size (32px) | `xs`, `sm`, `base`, `md` or `lg` |
| `type="primary"` | The default look; `type` is not a prop | `variant="primary"` |
| `html-type="submit"` | Nothing; the attribute is ignored | `native-type="submit"` |

The last two rows come from Ant Design Vue. The package `@ispa-tech/element-codemod` rewrites them.

## The browser's own message appears instead of the form's message

A form with `type="email"` or `required` on a native control is checked by the browser first. The browser shows its own bubble in the browser's language, the form is not submitted, and `finishFailed` does not fire, so the messages of your rules never show.

Add `novalidate` to the form. The library then checks the rules, shows your message under the field and ties it to the field for screen readers:

```html
<i-form :model="model" :rules="rules" novalidate @finish="save">
```

Wrong data is not sent in either case.

## A required number field says it is empty, and the form is not sent

This affects the Vue package in versions 2026.12.11 to 2026.12.18. A form item that has a `label` or a `name`, and a rule that only says `required`, rejects a value that is not text: a number, a boolean, a list, a date or an object. A rule with `required: false` does the same. The item shows the rule's message, or "is not a string", although the field has a value.

Until you can upgrade to the release after 2026.12.18, give the rule the type of the value:

```ts
discount: [{ required: true, type: 'number', message: 'Enter a discount' }]
```

Use `type: 'boolean'`, `'array'`, `'date'` or `'object'` for the other kinds of value.

## A typed date or time range changes places with the old value

This affects versions up to 2026.12.18, in the date range picker and in a time range picker that swaps the two times. When you type a new range over an old one, a start after the old end (or an end before the old start) is swapped as soon as you press Enter, so the old value takes the place of the one you typed.

Upgrade to the release after 2026.12.18. There the first value waits in its field until you type the other one.

## Form rules fail in Vitest with "Schema is not a constructor"

This affects versions up to 2026.12.17. Upgrade to 2026.12.18 or later. If you cannot upgrade yet, inline the packages in the Vitest configuration:

```ts
test: { server: { deps: { inline: [/@ispa-tech/] } } }
```
