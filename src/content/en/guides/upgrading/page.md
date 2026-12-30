---
title: Upgrading
description: How iSPA Element versions are numbered, what a version range accepts, and what changes after 2026.12.18.
---

## Version numbers

Every package carries the same number, `YYYY.M.N`: the year, the month, and a counter that grows with each release in that month. The month and the counter have no leading zero. `2027.1.1` is a version; `2027.01.01` is not, and npm rejects it.

Install the packages you use at the same number.

## A caret range stops at the end of the year

Package managers read the first part of a version as the major number. A range such as `^2026.12.18` therefore accepts every later release of 2026 and none of 2027:

| Range | Accepts `2027.1.1` |
|---|---|
| `^2026.12.18` | No |
| `~2026.12.18` | No |
| `>=2026.12.18` | Yes |
| `^2026.12.18 \|\| ^2027.1.0` | Yes |

After the first release of a new year, change the range by hand, in `package.json` for npm and in `composer.json` for `ispa-tech/element-blade`. Read this page first: a new year does not by itself mean a breaking change, and a change of behaviour is always listed here.

## Changes in 2026.12.19

This release changes one behaviour. 2026.12.20 changed the Flutter package only.

**Form rules.** In Vue, a rule that only says `required` again accepts a number, a boolean, a list, a date or an object. From 2026.12.11 to 2026.12.18 such a value was rejected when the form item had a `label` or a `name`, also when the rule said `required: false`, see [Troubleshooting](/guides/troubleshooting). A `type` that you added as a workaround can stay.

## Changes in 2026.12.21

These are changes of behaviour. None removes a prop, an event or a slot.

**Popconfirm, when the confirm handler returns a promise that rejects.** In React, plain HTML, Svelte, Astro, Alpine and Blade the panel now stays open and OK can be pressed again, as it already did in Vue. A page that relied on the panel closing after a failure must close it itself.

**Popconfirm for a destructive action.** In React, plain HTML, Svelte, Astro, Alpine and Blade the focus now starts on Cancel, and returns to Cancel after a rejection. A plain confirmation still starts on OK. A test that presses Enter right after opening a destructive confirmation now cancels it.

**Popconfirm that is closed and opened again while an answer is pending.** The late answer no longer closes the new panel or ends its wait (Vue, React, Alpine, Blade).

**Required fields in Vue.** A control inside a required `i-form-item` now has `aria-required="true"`: input, textarea, number input, select, auto-complete, cascader, OTP input and colour input. An `aria-required` that you pass yourself wins.

**Typed date and time ranges.** A new range typed over an old one no longer swaps at once when the first date or time is out of order with the old value of the other end. It waits in its field until you type the other end or leave the control, and then the pair is put in order. A time range with `autoSwap` set to `false` refuses the pair instead. While a pair is refused in plain HTML, Svelte, Astro, Alpine or Blade, the form sends neither end, so a server that takes a missing field as "unchanged" should require both. This changes `IRangePicker` in Vue and React, `ITimeRangePicker` in React and in Vue with `auto-swap`, `<ispa-picker>` with two inputs (also in Svelte and Astro), and the Alpine and Blade pickers with a range. A test that types one end and expects the two to swap on Enter must type the other end, or move the focus out of the control, before it reads the value.

**Escape in typed pickers in React.** In `IDatePicker`, `ITimePicker`, `IRangePicker` and `ITimeRangePicker`, Escape now drops the typed text. Before, the field kept it and committed it when the focus left.

**React pickers are `forwardRef` components.** `typeof IDatePicker` is now `'object'` and no longer `'function'`, and the same holds for the other three pickers. Code that calls one of them as a function, or checks for a function, has to render it as an element instead.

**Loading switch.** In Vue, React and Blade a loading switch no longer has the `disabled` attribute. It has `aria-disabled="true"` and `aria-busy="true"`, keeps the keyboard focus, and no press toggles it. It looks the same, and a form receives the same value as before. CSS or a test that matches `:disabled` or `[disabled]` on a loading switch stops matching. Use `[aria-busy="true"]` instead.

**Focus after a dialog closes.** A modal, drawer, lightbox or confirm gives the focus back in more cases, where it used to be lost:

- A dialog that was opened from a dropdown, a popover or a popconfirm that has closed returns the focus to the button of that panel.
- When the button that opened the dialog is loading, disabled or removed, the focus waits on the nearest element around it. That element has `tabindex="-1"` for that time.
- With dialogs over one another, the focus returns to the control of the page that opened the lower one, in any order of closing.

A page or a test that expected the focus on the body after such a dialog sees a different element.

A dialog that was opened with the mouse, or by a click that a script sends, now also returns the focus to the button that was pressed in Safari. After a press with a pointer, the button shows no focus ring.

**Dialogs over one another.** Each dialog under the top one now has the `inert` attribute until it is on top again. This concerns modals, drawers, confirms, lightboxes and the command palette.

**One Escape closes the top layer only.** A popover, a dropdown or the panel of a picker that is still open under a modal dialog no longer takes the key. The dialog closes first, and the panel closes at the next Escape.

**Action bar.** While it shows, `IActionBar` in React, Svelte and Blade sets `--ispa-action-bar-offset` on the root element to its height and gap, so an element fixed to the bottom of the window can sit above it. When the bar closes with the focus inside, the focus goes back to where it came from.

**Empty tree.** In React, Svelte and Astro, `ITree` without nodes now says "No data". Pass `empty` for your own content, or fill the slot `empty` in Astro. In Blade, `<x-ispa::tree>` does the same and its slot `empty` replaces the text. Move a message that your page shows for an empty tree into that place, or the page shows two.

**Disabled select in React.** A disabled `ISelect` now looks disabled, and its box has `aria-disabled`.

**Rating summary.** In English it now says "1 star" and "1 review" in React, React Native, Svelte, Astro and Blade. A test that matches "1 stars" must change. A page that gives its own texts should add the keys `ispa.rating-summary.star` and `ispa.rating-summary.review`.

**Blade language files.** The keys `tree.empty`, `timepicker.next_day`, `timepicker.swapped`, `timepicker.end_before_start`, `rating_summary.review` and `rating_summary.star` are new. A page that published these files should add them.

**Alpine class list.** `dist/classes.txt` now also lists the classes that the plugin switches from JavaScript. Projects that follow the Blade guide need no change.

**Forms in Vue: when `finish` is emitted.** `finish` is emitted only for values that all rules accepted. When a value changes during the check (typed, written by the page or by a rule), also when it is back afterwards, the form checks every field again before it answers. Rules, also those that ask a server, can therefore run more than once in one submit. The form starts at most 10 extra rounds, not counting the rounds caused by typing, and waits 60 seconds in all for the values to stop changing. The time that the rules take comes on top.

**Forms in Vue: the page must handle `outOfDate`.** When the form reaches such a limit, or cannot read or compare a value, it emits `finishFailed` with `outOfDate: true`. `errorFields` is then `[]`, or holds what rules had refused by then. With `[]` the form shows nothing: no message, an empty error summary and no move of the focus. Handle it in the page:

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

**Forms in Vue: what a rule does to its value.** `finish` hands over the values in the model, which the rules judged. During a submit, and during a `validate()` while a submit waits, each `validator` and `transform` gets its own copy of a list, a plain object or a date, so what it changes in that copy is dropped. Write a corrected value to the model, such as `model.name = value.trim()`. A `Map`, a `Set` and an instance of a class are not copied.

**Forms in Vue: overlapping submits.** A submit is answered once. A `validate()` that overlaps it no longer makes it fail with `outOfDate: true`, so a page that saves both in its `submit` handler and in `finish` now saves twice. A newer submit, `resetFields()` or the removal of the form ends a waiting submit, which then emits nothing: a page that clears its loading state in `finish` and `finishFailed` must also clear it when it resets the form. `resetFields()` and the removal of the form also reject a waiting `validate()` of those fields with `outOfDate: true`.

## New in 2026.12.21

These are additions. A time range without the new options still swaps the two times without a message.

- `ITimeRangePicker` in React and `ispaTimePicker` with `range` in Alpine take `allowOvernight`, which keeps an end before the start and shows "Next day", and `autoSwap`: `true` swaps the two and shows "Swapped", `false` refuses the pair.
- `ISwitch` in Svelte and Astro takes `textOff`. The tag `ispa-popconfirm` takes a question with markup from `<template data-part="title">` and `<template data-part="description">`.
- The date, time and range pickers in React take a `ref`, which gives the first field.
- `<x-ispa::embed :youtube-poster="false">` in Blade does not load the picture of the video from i.ytimg.com. The setting `ispa-element.embed.youtube_poster` does the same for the whole site. The default is unchanged: the picture is shown.
- On a development server (`NODE_ENV` is `development`), `IButton` in Vue and React writes a console warning for a `variant` or a `size` that it does not know. Tests and production builds stay silent.
- Under Windows forced colours (high contrast), buttons, text fields, selects, dialogs, checkboxes, radios, switches, sliders, progress lines, tabs and segmented controls keep their edges and states visible in Vue, React, plain HTML and the compiled CSS. Nothing changes in normal colours.

## Known limitations in 2026.12.21

- In Firefox, Shift+Tab from the first control of the top dialog leaves that dialog for one step. This is how the browser itself handles a modal `<dialog>`.
- The behaviour of dialogs over one another was tested by automation in Chromium, Firefox and WebKit. It was not tested in an installed Safari, on iOS or with VoiceOver.
- When a time range is refused, React and Vue still send the start value in a native form. The other adapters send nothing.

**For test authors.** A Playwright test that presses something inside a dialog whose markup sits inside another, inert dialog has to press with `page.mouse`. Playwright treats everything inside an inert element as inert, and the browser does not.

## New in 2026.12.22

No component changes in this release, and no code change is needed. The new parts are for coding agents and for tools that read the component data; see [Using iSPA Element with AI agents](/guides/ai-agents).

- The component registry in `@ispa-tech/element-contracts` covers every component contract in the six web adapters. Before, it covered nine components.
- `registry/catalog.json` is the file to read first. `registry/lookup.json` finds a component from one of its names, and `registry/groups.json` holds the groups.
- Each entry says how far its names were checked.
- An agent skill for Claude Code and Codex is in the library repository.

**For tools that read the registry.** The schema number is still 1, but two things can stop a strict reader: `example` can be `null`, and native handlers such as `onclick` in Svelte moved from `api.events` to `api.native_handlers`. Some wrong values of the older entries were corrected.

## New in 2026.12.23

No code change is needed. Some screens and tests can look different:

- A stat tile draws the currency sign on the side the locale writes it, such as `$187,268`, in every adapter. A negative amount reads `-$187,268`.
- In a drawer with `extra` in its header, the last action no longer lies under the close button.
- Row checkboxes of the React table are centred on their row, and their accessible name is the row, such as "Select row: Pear".
- `IFormItem` in Vue ties its label to its control outside an `IForm` too. Several controls in one item become a group named by the label.
- In Blade, the label of a form item is connected to a plain select.

**Types in Vue.** `@ispa-tech/element-vue` exports `FormRule`, `NamePath`, `TableColumn` and `MenuClick`:

```ts
import type { FormRule, TableColumn } from '@ispa-tech/element-vue'
```

**For test authors.** A test that finds a row checkbox of the React table by the exact name "Select row" has to be updated. Update snapshots that hold a currency.

**For coding agents.** The skill finds a component from a description in English or Vietnamese, knows common mistakes, and has recipes and 20 screen patterns. The registry compares 30 components between the adapters, up from 14. See [Using iSPA Element with AI agents](/guides/ai-agents).

## Changes in 2026.12.24

No prop, event or slot is removed. These changes of behaviour can be seen:

**Typed dates and times in Vue.** A form no longer sends the old date while the field shows text that is no date, such as `31/02/2027`. `IForm` refuses the submit and `validate()`, `finishFailed` names the field with the reason, and the field gets the focus. A native form is stopped in the same way. A range with one empty end is refused too. This holds without any rule on the item. A page that saves without a form can listen to the new event `textError`.

**A press outside a Vue picker reads the typed text.** It used to drop the text and put the old value back. Escape still brings the old value back. A choice in the panel that needs **OK** is still dropped without it.

**Parts of a date that the format does not show.** Text typed into a picker keeps them from the value, in every web adapter: `6 May` typed over a date in 2024 in the format `D MMM` stays in 2024, and a typed time keeps its day. Before, the year or the day of today took their place. Without a value they are still those of today.

**Page size in Blade.** After a new page size the list goes to page 1. Write `keep-on-resize="page"` to keep the number of the page, or `"item"` to keep the first item on screen. The defaults of the other adapters are the same as before, and `keepOnResize` changes them.

**Circle buttons with only an icon.** They are now real circles, also while they load. They were wider than high. A width that you added to correct this can go. In plain HTML, add the class `ispa-button--icon-only`.

**`parseDate` of the core package.** It reads month names, and refuses a text that two dates fit, such as `111 2026` in the format `DM YYYY`.

New in this release:

- Vue: [errors from the server](/guides/server-errors) at the fields of a form, `afterClose` for `confirm()`, and `headingLevel` for `IResult`.
- React: `IToast` with `message`, `IConfirm` with `confirm()`, `IThemeSwitch`, `okType` for `IModal`, and `sortOrder` and `defaultSortOrder` for the columns of `ITable`.
- For coding agents: the registry compares 53 components between the adapters, and the skill has 23 screen patterns.

If you give your own translations, add `ispa.datepicker.choose`, `ispa.rangepicker.incomplete` and `ispa.timepicker.incomplete`.

## Deprecated

`variant="danger"` on a button is deprecated since 2026.12.17. Mark a destructive action with the `danger` prop: `<i-button danger>`. The old value keeps working.
