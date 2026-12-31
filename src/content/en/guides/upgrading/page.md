---
title: Upgrading
description: How iSPA Element versions are numbered, what a version range accepts, and what changes after 2026.12.18.
---

An upgrade has four steps:

1. Read the sections of this page for the versions between yours and the new one. The newest changes come first, then the older ones in their order.
2. Commit your work, so that you can go back.
3. Put **all** iSPA Element packages on the same exact number, with the tool below or by hand.
4. Build, run your tests, and look at the pages with forms, dialogs and dates. Most changes of behaviour are there.

In a Laravel project with Blade, the Composer package and the npm packages belong together. The tool changes only the npm packages:

```bash
composer require ispa-tech/element-blade:<version>
npm install --save-exact @ispa-tech/element-alpine@<version> @ispa-tech/element-tokens@<version>
php artisan view:clear
npm run build
```

If the project also has `@ispa-tech/element-contracts`, or the skill for coding agents, update them to the same number.

## Upgrade with the tool

From 2026.12.26, `@ispa-tech/element-codemod` keeps the iSPA Element version of a project and its workspaces in step. Run it in the project folder:

```bash
npx @ispa-tech/element-codemod check                            # what the project has, and where the numbers disagree
npx @ispa-tech/element-codemod upgrade --version 2027.1.1 --dry-run   # what would change, and what to act on; nothing is written
npx @ispa-tech/element-codemod upgrade --version 2027.1.1       # writes package.json and prints the install command
# run the printed install command yourself: it writes the lock file
npx @ispa-tech/element-codemod verify
git diff                                                        # review, test, commit: the tool commits nothing
```

`2027.1.1` stands for the version you move to. Write it without leading zeros: `2027.01.01` is refused.

- The upgrade pins `dependencies`, `devDependencies` and `optionalDependencies` to the exact number. It changes `package.json` files only and runs no install. Until you have run the printed command, `check` reports the lock file as stale.
- `undo` puts the `package.json` files back. The lock file is yours to restore, with git or with another install.
- Only reported, never changed: `peerDependencies`; `workspace:`, `file:`, `link:`, git, URL, alias and `catalog:` entries; `overrides` and `resolutions`; the Composer package `ispa-tech/element-blade`; the Flutter package `ispa_element`; lock files.
- Uncommitted changes of a manifest or a lock file, or a folder without git, stop the upgrade. `--allow-dirty` goes on.
- Exit code `0` means fine, `1` that something does not match, `2` that the tool refused or failed.

The [readme of the package](https://github.com/iSPA-tech/ispa-element/tree/main/packages/codemod#readme) has the other options, such as `--offline`, `--json` and `--report`.

## Changes in 2026.12.28

Nothing in the code of a web application has to change. New settings are off until you use them. Look at the first two points if you have tests, and at the last part if you have a phone app.

- **The list of a select** has the name of the label of its field, in Vue, React and Blade. It had the placeholder before. A test that looks for `getByLabel('Country')` may find two elements: use `getByRole('combobox', { name: 'Country' })`.
- **The message under a field** starts 2 px lower, and 6 px lower in Blade. Pictures in tests can differ.
- **Blade and the npm package `@ispa-tech/element-alpine`** have to move together, because the new views need the new script.

**New, if you want it:**

| What | Where | Read |
| --- | --- | --- |
| A table that shows labels and values in a narrow box: `stack`, `fold`, `label`, `caption` | Vue, React, Blade | [A table on a phone and in a drawer](/guides/responsive-table) |
| A hook for forms: `useIspaForm` | React | [Forms in React](/guides/react-form) |
| Only the styles you use: `@ispa-tech/element-react/styled` | React | [Only the styles you use](/getting-started/react#only-the-styles-you-use) |
| A select that asks your application: `remote` | Blade | [Choose from many records in Blade](/guides/blade-remote-select) |
| Errors of a 422 answer at the fields: `$ispaErrors` | Blade | [Show server errors in a form](/guides/server-errors#a-blade-form-that-a-script-sends) |
| Other formats to type: `inputFormats` | Vue, React, Blade | [Dates and times](/guides/dates#other-formats-to-type) |
| No `'unsafe-eval'`, with `@alpinejs/csp` | Blade | [Blade without unsafe-eval](/guides/existing-project#blade-without-unsafe-eval) |
| `destroyOnClose` on a modal | React | [Forms and dialogs that save](/getting-started/react#forms-and-dialogs-that-save) |
| `routeLinks` for the router of your application | React, Vue | [Next.js](/getting-started/react#next-js) |
| The level of the title of an alert: `headingLevel` | Vue, React, Svelte, Astro, Blade | [Alert](/components/alert) |

**Work of your own that can go:**

- Blade: the `@source` line for `element-blade/src`, and the CSS rule that gave a checkbox and a radio their focus ring beside `@tailwindcss/forms`.
- Blade: a search field with radio buttons in place of a select for many records.
- React: your own state for values, messages and the busy button of a form.
- Vue, React, Blade: a second list of cards for phones beside the table.
- Tailwind CSS 3 with `element-css`: a copy of the stylesheet in the public folder.

### React Native and Flutter

No name changed. These parts behave differently, so look for them in your app:

| Part | Before | Now | In your code |
| --- | --- | --- | --- |
| Popconfirm whose action fails, both | It closed, which looked like success | It stays open, so that the person can try again | Show the error yourself. Remove code that opened it again |
| Popconfirm with `danger`, Flutter | The focus started on OK | It starts on Cancel | A test that presses Enter to delete has to change |
| Modal while the work of OK runs, both | Cancel and Back closed it, although the work could still succeed | They do nothing until it ends | Give your request a time limit. In React Native set `open` to close it all the same, in Flutter use `Navigator.pop` |
| Number field, React Native | A button could save the number from before | A press on a button of the package takes the typed number first | For a `Pressable` of your own, call `Keyboard.dismiss()` in `onPressIn` |
| Number field, Flutter | A decimal comma was dropped | `12,5` is 12.5 | Remove a `parser` that you wrote for the comma only |
| Date picker with a value in UTC, Flutter | The answer was a local time with the same clock | The answer is in UTC, with the day and the time that were shown | See below |
| Editable text that gets another value while it is edited, both | The text could be saved to the new record | The edit ends | Give each record its own `key` |

**If your Flutter app corrected the time zone itself,** check that code. When you give `IDatePicker` or `IRangePicker` a value in UTC, the answer is now right as it is:

```dart
// Give and take UTC. No correction is needed any more.
IDatePicker(value: meeting, showTime: true, onChanged: (picked) => setState(() => meeting = picked));
```

| Your correction | With 2026.12.28 |
| --- | --- |
| `DateTime.utc(picked.year, picked.month, picked.day, picked.hour, picked.minute)` | Still right. You can remove it |
| `picked.toUtc().add(picked.timeZoneOffset)` | Still right, because the offset of a UTC value is zero. You can remove it |
| `picked.toUtc().add(DateTime.now().timeZoneOffset)` | **Wrong now.** It moves the time a second time. Remove it |

A value in local time gives an answer in local time, as before. To show a UTC moment on the clock of the person, pass `value.toLocal()`, and send `picked.toUtc()`.

These changes were tried in simulators of iOS and Android. They were not tried on a real phone, with a real Vietnamese keyboard or with a screen reader.

## Changes in 2026.12.27

Nothing in your code has to change. A test may: look at the first two points.

- **The month and the year in the head of a calendar are named after what they show**, such as "December" and "2026", in Vue, React, HTML and Blade. "Choose a month" and "Choose a year" are now their description. A test that finds these buttons by the old name has to use the new one.
- **A link button is underlined under the pointer** and keeps its colour. In the dark theme the colour before had too little contrast.
- **Vue on a server.** Select, auto-complete, cascader, dropdown, popover, popconfirm, tooltip and the date and time pickers stopped a server, as with Nuxt, with `document is not defined`. They can be drawn there now, and the page takes over the markup in the browser. An open panel, a dialog and a drawer are still drawn in the browser only.
- **Vue forms.** A click on Cancel is no longer lost when the focus was in a field that is not valid. The message appears when the press is over, so it cannot move the button away.
- **Blade dialogs.** A modal or a drawer that comes back from the server with refused fields starts with the focus on the first of them. An element with `autofocus` still wins.
- **Blade listeners.** A listener of your own under a name that the component uses itself, such as `x-on:ispa-dialog-open.window` on a modal, no longer switches off the one of the component. Both run.
- **Blade questions.** `x-ispa-confirm` also takes an object, for a title, a text and the words on the buttons: `x-ispa-confirm.danger="{ title: 'Delete this post?', content: 'It cannot be restored.', okText: 'Delete' }"`.
- **Blade forms.** Markup in the `help` slot of a form item is drawn as markup.
- **Blade in the dark theme.** Chosen fields, bars, dots and status icons are lighter, so that they stand out from a card.
- **Touch screens.** A tap on a toast or a notification no longer keeps it on the page for ever, in Vue, React and Blade.

## Changes in 2026.12.26

### Input methods

This is about text that an input method composes before it is final, such as Vietnamese Telex or pinyin.

- **Enter and Escape that only end a word do nothing else**, also in Safari, which sends that key after the word has ended. Before, such a key could choose an option, add a tag, take a suggestion, save an edited text, confirm a dialog, search, change the page of a pagination, or close a list, a picker, a popover, a tooltip or a dialog. This holds for Vue, React, Svelte, plain HTML, Astro and Blade with Alpine.
- **Search waits for the word.** In Vue, React and Blade, a select, an auto-complete and a cascader no longer call `search` (`onSearch`) at each step. It comes when the word is finished, or when the text has stayed the same for 400 ms, once for each text. An answer to the earlier text is not taken with Enter.
- In Vue, the text of an input or a textarea is no longer lost when a person leaves the field in the middle of a word and the browser does not end the composition first.
- A name is found by its letters, however their marks are stored: "Đặng" finds a name that is stored with its marks apart (NFD). `confirmText` and `optionsFor` compare the same way. The text is passed on as it was typed.

One limit stays in Vue: a submit by script, such as `requestSubmit()`, while a word is still being composed in the focused field sends the text from before it.

### Forms

**`validate()` of a Vue form no longer resolves with the value before** while the focused field holds text that stands for another one: a number out of its limits, a text that is no number, a colour that was not taken yet, or a tag that was not entered. It rejects with an entry for the field, "Finish typing in this field first", and leaves the text as it is. A submit reads such text first, as before.

### Confirm in Blade and Alpine

`$ispaConfirm({ danger: true })` and `x-ispa-confirm.danger` start with the focus on Cancel, as `confirm` in Vue and React does. Before, the focus was on OK, so Enter confirmed the destructive action. A test or a script that presses Enter to confirm has to press OK.

### Trees whose children load later

A saved key whose node is not loaded stays checked when its parent is cleared, unless the tree knows where it stands. The new `parentKeys` (`parent-keys` in Blade) gives the parent of each such key: the parent then shows as half checked, and clearing it takes the key away. `data-unplaced` on the tree is the number of checked keys that the tree cannot place. See the [tree](/components/tree) page.

Also: the Astro tree now sends a checked key whose node is not in `items`, where it left it out before, and the trees of plain HTML, Astro and Svelte draw their rows again when the form is reset.

### Tables

- In Vue and Blade, a control that gets the focus is no longer hidden behind a fixed column. A `scroll-padding` that you added for this is not needed any more.
- In Blade, `data-source` takes a Laravel paginator. Before, it drew ten empty rows. See [Getting started with Blade](/getting-started/blade#a-page-of-records-from-eloquent).

### Theme at start-up

`element-vue` and `element-react` export `applyTheme` and `readTheme`, so the start-up line needs no import from `@ispa-tech/element-core`. The old import keeps working.

### Code and password fields in Alpine

`ispaOtp` and `ispaPasswordStrength` follow a reset of their form.

### Back, reload and autofill

A browser that opens a page again puts the old values into the fields of server HTML and sends no event for it. A field could then show one value and send another. Now the side that holds the value decides:

- In HTML, Astro, Svelte, Blade without `x-model`, and Vue and React with only a default value, the restored value is taken over.
- In Vue with `v-model`, React with `value` and Blade with `x-model`, the field shows the value of the page again.
- A Blade switch, select or picker, and every other control that posts through a hidden input, starts with the value of the server.

No `input` or `change` is raised for it, so do not wait for one after Back. A page that opens in the ordinary way behaves as before.

In Blade, text that a password manager or a fast person enters before the scripts have started is now counted and can be cleared. In Vue with `v-model` and React with `value`, the value of the page still replaces such text, as these frameworks do with a native field.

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

## Changes in 2026.12.25

No prop, event or slot is removed. This release is about what a form sends, so several behaviours change. Read the list before you upgrade, and update all the iSPA Element packages of a project together. With Blade, that means the Composer package `ispa-tech/element-blade` and the npm script `@ispa-tech/element-alpine`: a new view with an old script, or the other way round, keeps the old faults.

### Date and time pickers

- **A press outside commits.** With a picker that needs **OK** (a range or a date with `show-time`, a time, a time range), a press anywhere outside, also on the empty page, now commits a complete and valid choice and then does its own work. Half a pair is refused: it stays in the fields with the reason and the form is not sent. Before, the choice was dropped. Escape still restores the old value. A Cancel button of your page restores it only if it writes the old value back itself. A finger that scrolls a touch screen does nothing to the open panel.
- **A date that cannot be read stops the submit**, in Vue, React, Svelte, Astro, plain HTML, Alpine and Blade. Text such as `31/02/2027`, a blocked day or one end of a range stays in the field with the reason, and the old value is not sent in its place, also with `novalidate`. A page that sends without a form listens for the reason: `textError` (Vue), `onTextError` (React), `ontexterror` (Svelte), the event `ispa:text-error` (HTML and Astro) or `text-error` (Alpine and Blade), and saves only while it is empty.
- Published Blade views of the four pickers still stop the form but show no message. Publish them again, and the upload view too if you published it: without its new line it shows the reason for a running upload only in its alert region.

### Other fields

- **Typed tags are kept.** In a select with `mode="tags"` (Vue and Blade), text that was typed and not entered becomes a tag when the person leaves the field, and in a submit. Escape drops it.
- **A colour field refuses wrong text.** A Vue form reads the text of `IColorInput` and `IInputNumber` when it is submitted. Text that is not a colour now refuses the submit, where the old colour was sent.
- **Tree and chip group keep unknown keys.** In Vue, React, Svelte and React Native, a checked key whose node or option is not loaded stays in the value. A key that your server has deleted is therefore sent back at each save. If the server refuses unknown keys, drop them when everything is loaded: `checked = checked.filter((key) => allKeys.has(key))`.

- **An upload in Vue names the files it drops.** When the page puts another list in `fileList` while `beforeUpload` still checks a file, that file is not added. It is now named under the control, and `reject` has it with the reason `replaced`. If your page loads its list late, disable the upload until the list is there.

### Blade forms

- **A form is refused while an upload runs**, when the upload has an `action`. Before, the form was sent without the file. A button with `formnovalidate` still sends it.
- **A reset restores Alpine values too.** A reset now puts every control back, including a value that came from `x-model`. A `reset` handler of your page goes first, and what it writes stays. What it writes has to differ from the value the control holds; to clear a form in every case, use a button that is not a reset.

### Server search

A field whose options come from a server no longer offers old results as the answer to new text. Pass `optionsFor` (`options-for` in Vue), the text that the options answer: only then does the field also know a late answer, a failed request and the time before a request is sent. Without it the field can only compare the arrays it gets. See the [select](/components/select) page.

### Theme

A theme that is chosen in one tab is now shown in the other open tabs of the site. A switch that follows the system no longer stores `system` over the choice made in another tab.

### New texts

A project with its own translations, or with published Blade language files, adds these keys, in English and in Vietnamese: `toast.label`, `datepicker.blocked`, `datepicker.invalid`, `datepicker.choose`, `rangepicker.incomplete`, `timepicker.invalid`, `timepicker.incomplete`, `upload.wait` and `upload.cancel`. In the web packages other than Blade the keys start with `ispa.`. Vue also has `ispa.upload.rejected_replaced`.

### Also visible

- In Vue and Blade an option with a description is named "Binh Tran binh.tran", without the comma it had. A test that looks for the exact name has to change.
- The toast messages of Vue, React and Blade are in a region named "Messages" while there are any.
- The React `ITable` goes back to page 1 when the sorting changes.

### New in this release

- Blade: [`send-once`, `form-key` and `error-bag`](/getting-started/blade#forms-and-dialogs-that-save) on `x-ispa::form`, `@ispaCell` in a table, and `opener` on a modal and a drawer.
- React: `onSearch`, `filterOption` and `optionsFor` on `ISelect`, and `afterClose` for `confirm()`.
- For coding agents: the skill has short guides for a double submit, forms with the same field names, table cells and more, and finds them by words in English or Vietnamese.

### Known limits

`form.submit()` in a script and a button with `formnovalidate` skip the checks above. `send-once` and a busy button spare the server most double clicks, but they are no idempotency: where a duplicate does harm, the server has to refuse it.

## Deprecated

`variant="danger"` on a button is deprecated since 2026.12.17. Mark a destructive action with the `danger` prop: `<i-button danger>`. The old value keeps working.
