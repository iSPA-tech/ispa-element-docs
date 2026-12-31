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

**Plain HTML.** A component that is used through a class, such as `class="ispa-pagination"`, gets its styles from `@ispa-tech/element-css/<name>.css`. The script of `@ispa-tech/element-html` is needed for the custom elements, such as `<ispa-dialog>`, and for some components that are used through a class: the close button of an alert, a tag or a badge, the buttons in a field, the toggle button, and the busy state that stops a second press.

## `<i-button>` shows as plain text, and the console says "Failed to resolve component"

The tag is not registered. Either the plugin is not installed, or the name is misspelt (`<i-buton>`). Vue then renders an unknown element and warns in development only.

Import the component by name in the file that uses it, or install the plugin once:

```ts
import { IButton } from '@ispa-tech/element-vue'
```

Importing by name also keeps the bundle small. In the example `vue-admin-list`, the JavaScript is 814 kB with the plugin and 345 kB with named imports, before compression (250 kB and 110 kB with gzip).

## A button has the wrong look and nothing warns

`variant`, `size` and `shape` are typed as strings, so a wrong value passes the type check and the build. From 2026.12.21, a development server writes a console warning in Vue and React for an unknown `variant` or `size`.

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

Until you can upgrade to 2026.12.19 or later, give the rule the type of the value:

```ts
discount: [{ required: true, type: 'number', message: 'Enter a discount' }]
```

Use `type: 'boolean'`, `'array'`, `'date'` or `'object'` for the other kinds of value.

## A form is submitted and nothing happens

From 2026.12.21, a form in Vue can give up on a submit. It then emits `finishFailed` with `outOfDate: true`, and when no rule had refused anything, `errorFields` is `[]` and the form shows nothing. The usual cause is a rule that changes a field again in every round, for example by writing a counter, the time or `status = 'checking'` into the model. A value that cannot be read or compared, because a getter or a `format()` in it throws, ends the submit in the same way, and the console names the error.

Keep such state out of the fields of the form, and handle the event:

```vue
<script setup lang="ts">
import { reactive } from 'vue'
import { IButton, IForm, IFormItem, IInput, IToast, message, type ValidateErrorInfo } from '@ispa-tech/element-vue'

const model = reactive({ title: '' })
const rules = { title: [{ required: true }] }

function save(values: Record<string, unknown>) {
  // Send `values`, not `model`.
}

function onFinishFailed({ outOfDate }: ValidateErrorInfo) {
  // Refused fields show their messages in the form. With `outOfDate` the form may show nothing.
  if (outOfDate) message.warning('The form changed while it was being checked. Please submit again.')
}
</script>

<template>
  <i-toast />
  <i-form :model="model" :rules="rules" @finish="save" @finish-failed="onFinishFailed">
    <i-form-item label="Title" name="title"><i-input v-model="model.title" /></i-form-item>
    <i-button native-type="submit" variant="primary">Save</i-button>
  </i-form>
</template>
```

## A typed date or time range changes places with the old value

This affects versions up to 2026.12.19, in the date range picker and in a time range picker that swaps the two times. When you type a new range over an old one, a start after the old end (or an end before the old start) is swapped as soon as you press Enter, so the old value takes the place of the one you typed.

Upgrade to 2026.12.21 or later. There the first value waits in its field until you type the other one.

## Form rules fail in Vitest with "Schema is not a constructor"

This affects versions up to 2026.12.17. Upgrade to 2026.12.18 or later. If you cannot upgrade yet, inline the packages in the Vitest configuration:

```ts
test: { server: { deps: { inline: [/@ispa-tech/] } } }
```

## Enter chooses or saves while I type Vietnamese

**Cause.** With Telex, pinyin and other input methods, Enter can be the key that ends a word. Releases up to 2026.12.25 can take it as an Enter of the page: it chooses an option, adds a tag, saves or searches.

**Fix.** Update to NEXT_RELEASE or later. In a key handler of your own, leave such a key alone. Safari sends it after the word has ended, so check the key code too:

```ts
if (event.isComposing || event.keyCode === 229) return
```

## A search starts late, or never, on a phone

**Cause.** Many phone keyboards compose every word, also in English, so the text counts as unfinished while it is typed. From NEXT_RELEASE a select, an auto-complete and a cascader of Vue, React and Blade call `search` when the word is finished, or when the text has stayed the same for 400 ms. A short wait is therefore expected.

`IInput` of Vue does not emit its value, `input` or `change` until the word is finished. A search that is bound to it starts only then.

**Fix.** For a list of choices that comes from a server, use the `search` event of a [select](/components/select) or an [auto-complete](/components/auto-complete) instead of a search of your own. A handler of your own that waits only for `compositionend` shows nothing to a person who stops in the middle of a word: also search when the text has not changed for a moment.

## `await form.validate()` rejects with "Finish typing in this field first"

**Cause.** From NEXT_RELEASE, the focused field of a Vue form holds text that is not its value yet: a number out of its limits, a text that is no number, a colour that was not taken yet, or a tag that was not entered. Resolving would hand you the value before. The text stays and the field shows no error.

**Fix.** Treat the rejection as "not yet" and save nothing. The entry is in `errorFields`:

```ts
try {
  const values = await form.value.validate()
  await save(values)
} catch {
  // Nothing to save yet.
}
```

To save what a person typed, use a submit of the form: a submit reads such text first. The message has the string key `ispa.form.unfinished`.

## Two iSPA Element packages have different numbers

**Cause.** One package was updated alone. All packages of a release carry the same number and are written for one another: `@ispa-tech/element-react` asks for exactly its own version of `@ispa-tech/element-css`, so npm stops with `ERESOLVE`, and Blade views of one release with the script of another can keep old faults.

**Fix.** Put every package on one number. From NEXT_RELEASE the tool shows where they differ and pins them, see [Upgrading](/guides/upgrading#upgrade-with-the-tool):

```bash
npx @ispa-tech/element-codemod check
```

It only reports the Composer package `ispa-tech/element-blade`. Change that one with `composer require ispa-tech/element-blade:<version>`.

