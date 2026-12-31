---
title: Browser support and known limits
description: The browsers that the web packages need, what is tested in which browser, what nobody has tested, and what the library does not do.
---

This page is about version 2026.12.27. It keeps three things apart: what a package needs, what was tested, and what was not.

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

The runs in Firefox and WebKit found one difference: the step with Shift+Tab in Firefox, described below. Six cases of the second row, such as those about the page cache, ran in Chromium only.

The [starters](/starters), the applications of the [showcase](/showcase) and the tutorials of this site were tried in Chromium only. The exception is the tutorial for [plain HTML](/guides/first-crud-html), whose finished page was also tried in Firefox and WebKit.

## What was not tested

- An installed Safari, and any browser on an iPhone or an iPad.
- Screen readers, such as VoiceOver and NVDA.
- The keyboards and input methods of an operating system, such as Telex, UniKey and Gboard. Their events were imitated in the tests.
- Password managers and the autofill of a browser. They were imitated too.
- A Nuxt application. The components were drawn with the server renderer of Vue only.

"Not tested" does not mean "broken". Try the pages that matter to you with the browsers and devices of your users, and [report what you find](https://github.com/iSPA-tech/ispa-element/issues/new/choose).

## Known limits

**Browsers**

- In Firefox, Shift+Tab from the first control of the top dialog leaves the dialog for one step and goes to the toolbar of the browser. A native `<dialog>` does the same. The page behind is not reached.

**Components**

- Only Vue has every component. React, plain HTML, Astro and Svelte have no menu, dropdown, upload or chart. Blade has no chart. Each [component page](/components) names its platforms.
- React has no form component that checks fields. `IFormItem` shows the message that you give it, see [Show server errors in a form](/guides/server-errors#react).
- A select can take its options from a server while a person types in Vue and React, not in Blade, HTML, Svelte or Astro.
- A date picker reads only the format that it shows, see [Dates and times](/guides/dates).
- The width of a table column is one number for every screen width.

**Forms**

- A busy button and `send-once` stop most double submits. `form.submit()` in a script goes around them. Where a duplicate does harm, the server has to refuse it.
- In Vue, a submit by script while a word is still being composed sends the text from before that word.

**Projects**

- The compiled CSS does not go through a build with Tailwind CSS 3, see [Troubleshooting](/guides/troubleshooting#tailwind-css-3-stops-at).
- A version is the year, the month and a counter, not a semantic version. [Upgrading](/guides/upgrading) lists what changes.
