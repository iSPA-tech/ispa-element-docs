---
title: Accessibility and motion
description: How iSPA Element is checked for keyboard use, ARIA, contrast and reduced motion, on the web and in phone apps.
---

Accessibility is part of each component contract, not an afterthought. A contract lists the keyboard map, the ARIA role and attributes and the motion with its reduced-motion behavior. The component pages show them as tables, and the quality gate checks the real component against them.

Most of this page is about the web packages. [React Native and Flutter](#react-native-and-flutter) have a section of their own.

## What the gate checks

The examples of the Vue, Blade, React, HTML and Svelte packages are opened in Chromium and checked for:

| Check | What it means |
| --- | --- |
| `light` and `dark` | The component renders correctly in both themes. |
| `375px` | No horizontal scroll at a phone width. |
| `keyboard` | The component can be operated with the keyboard only, and the focus ring is visible. |
| `reduced-motion` | With reduced motion emulated, the component ends in its final state. |
| `axe` | axe-core finds no serious violations. |
| `no-console-errors` | The example logs no errors. |

The list on each component page, under Reference, shows which checks apply to it.

For Vue, Blade, React, HTML and Svelte the checks run on every change to the code. For the Shopify blocks they are started by hand before a release. The Astro components have no run of their own: a test compares what they write with the HTML examples.

## Keyboard

The keyboard table on every component page lists the keys and what they do, for example `Enter` and `Space` activate a button, and `ArrowLeft` and `ArrowRight` move the selection in a segmented control. A unit test reads the contract, so a change to the table without a matching change to the code fails the build.

## Focus

There is one focus rule, in the tokens: `:focus-visible` gets a 2px outline in `--color-focus`. Components add no focus classes of their own and must never remove the outline. The focus colour has enough contrast on light and on dark surfaces.

## ARIA

The Accessibility section of a component page gives the role and the attributes the component sets, such as `aria-disabled`, `aria-busy` and `aria-label`. Where a component can be icon-only, the page says that it needs a label, for example an icon-only button needs `ariaLabel`.

## Contrast

Every text and surface token pair is validated in both themes: 4.5:1 for text, 3:1 for large text and non-text elements. If you map your own palette, check your pairs again. See [Theming](/guides/theming).

## Reduced motion

The tokens carry one base rule: under `prefers-reduced-motion: reduce`, every animation and transition takes 0.01ms, so each state ends in its final position without movement. The Motion table on each component page states the component's own reduced-motion behavior, for example "changes state at once".

Under the [expressive layer](/guides/expressive) the same rule applies. The layer never adds motion that the clamp does not cover.

## Browsers and screen readers

The checks above run in Chromium only. They do not replace a test with a screen reader, or in Safari and Firefox. Try the pages that matter to you there as well.

A few sets of tests also run in Firefox and in WebKit, the engine of Safari, before a release. [Browser support and known limits](/guides/browser-support) has the table.

## React Native and Flutter

Tests draw every native component and check it, without a browser and without axe:

| Check | React Native | Flutter |
| --- | --- | --- |
| Contrast of the texts, in light and dark | Yes | Yes |
| A name for every control | Yes | Yes |
| An area of 48 by 48 for a finger | | Yes |
| Text twice as large on a screen 320 wide | | Yes |

The React Native tests run on every change to the code. Those of Flutter are started by hand before a release.

A component gives VoiceOver and TalkBack its role, its state and its name. When a person has reduced motion turned on in the phone, sheets and dialogs open at once.

Nobody has gone through all components with VoiceOver and TalkBack yet. Listen to the screens that matter to you before you release your app.

## Pages without JavaScript

Where a server writes the page, the components are in the HTML in their final state, and the page can be read before any script runs. What works beyond that differs:

| Package | Before the script runs, or without it |
| --- | --- |
| Blade | The page can be read and its forms send their values. An element that is already on screen is never hidden by the reveal directive. |
| HTML, Astro, Svelte | Fields, selects and date fields are those of the browser, and send their value. The [HTML page](/getting-started/html) lists what is missing for each kind of component. |
| React in Next.js | The page can be read. Fields react when React has started. Modals and drawers are not in the HTML. |
| Vue | The application draws the page in the browser, so nothing is there before the script runs. A server can draw it first, as Nuxt does; an open panel and a dialog still need the script. |
