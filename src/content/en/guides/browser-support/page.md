---
title: Browser support and known limits
description: The browsers that the web packages need, what is tested in which browser, what nobody has tested, and what the library does not do.
---

This page is about version 2026.12.28. It keeps three things apart: what a package needs, what was tested, and what was not.

## What the packages need

| Package | Browsers |
| --- | --- |
| React, plain HTML, Astro, Svelte and the compiled CSS | Chrome 114, Firefox 128, Safari 17, or later |
| Vue and Blade | At least the [browsers of Tailwind CSS 4](https://tailwindcss.com/docs/compatibility) |

These are the lowest versions that the code is written for. They are not a list of browsers in which every component was tried.

In a plain HTML collapse whose panels share a `name`, one panel stays open at a time from Chrome 120, Firefox 130 and Safari 17.2. Before that, several can be open.

## What is tested

The tests are automatic. Firefox and WebKit are the builds of the test tool Playwright. WebKit is the engine of Safari, not Safari itself.

| Checks | Chromium | Firefox | WebKit |
| --- | --- | --- | --- |
| Every example of Vue, React, Blade, HTML and Svelte: light and dark, 375 px, keyboard, reduced motion, axe | On every change | No | No |
| What fields and forms send, such as typed dates, late answers and double submits | On every change | Before the release | Before the release |
| Dialogs that lie over one another: focus, Tab, Escape | On every change | Before the release | Before the release |
| A table in a narrow box, and the form hook of React | On every change | Before the release | Before the release |

The runs in Firefox and WebKit found one difference: the step with Shift+Tab in Firefox, described below. Six cases of the second row, such as those about the page cache, ran in Chromium only.

The [starters](/starters), the applications of the [showcase](/showcase) and the tutorials of this site were tried in Chromium only. The exception is the tutorial for [plain HTML](/guides/first-crud-html), whose finished page was also tried in Firefox and WebKit.

## What was not tested

- An installed Safari, and any browser on an iPhone or an iPad.
- Screen readers, such as VoiceOver and NVDA.
- The keyboards and input methods of an operating system, such as Telex, UniKey and Gboard. Their events were imitated in the tests.
- Password managers and the autofill of a browser. They were imitated too.
- The React Native and Flutter packages on a real phone. They were tried in simulators.
- A Nuxt application. The components were drawn with the server renderer of Vue only.

"Not tested" does not mean "broken". Try the pages that matter to you with the browsers and devices of your users, and [report what you find](https://github.com/iSPA-tech/ispa-element/issues/new/choose).

## Known limits

**Browsers**

- In Firefox, Shift+Tab from the first control of the top dialog leaves the dialog for one step and goes to the toolbar of the browser. A native `<dialog>` does the same. The page behind is not reached.

**Components**

- Only Vue has every component. React, plain HTML, Astro and Svelte have no menu, dropdown, upload or chart. Blade has no chart. Each [component page](/components) names its platforms.
- React has a hook for forms, `useIspaForm`, and no form component, see [Forms in React](/guides/react-form). HTML, Svelte and Astro check fields with what the browser has.
- A select can take its options from a server while a person types in Vue, React and Blade, not in HTML, Svelte or Astro.
- A date picker reads only the format that it shows, unless you list others, which Vue, React and Blade can do, see [Dates and times](/guides/dates#other-formats-to-type).
- The width of a table column is one number for every screen width. In Vue, React and Blade a narrow table can [stack or fold](/guides/responsive-table); in the other packages it scrolls.
- Livewire is not officially supported. Inside a Livewire component, a select or a switch needs `wire:ignore`, see [the limits of the Laravel guide](/guides/existing-laravel#known-limits).

**Forms**

- A busy button and `send-once` stop most double submits. `form.submit()` in a script goes around them. Where a duplicate does harm, the server has to refuse it.
- In Vue, a submit by script while a word is still being composed sends the text from before that word.

**Projects**

- The Vue and Blade packages need Tailwind CSS 4.2. The compiled CSS also works beside Tailwind CSS 3, see [Tailwind versions](/guides/existing-project#tailwind-versions).
- In Vue the styles of a component come from your Tailwind build, for the whole package. There is no entry with the styles of single components, as `/styled` is for [React](/getting-started/react#only-the-styles-you-use).
- A version is the year, the month and a counter, not a semantic version. [Upgrading](/guides/upgrading) lists what changes.
