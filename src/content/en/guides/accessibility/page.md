---
title: Accessibility and motion
description: How iSPA Element is checked for keyboard use, ARIA, contrast and reduced motion.
---

Accessibility is part of each component contract, not an afterthought. A contract lists the keyboard map, the ARIA role and attributes and the motion with its reduced-motion behavior. The component pages show them as tables, and the quality gate checks the real component against them.

## What the gate checks

Every component example is opened in a browser and checked for:

| Check | What it means |
| --- | --- |
| `light` and `dark` | The component renders correctly in both themes. |
| `375px` | No horizontal scroll at a phone width. |
| `keyboard` | The component can be operated with the keyboard only, and the focus ring is visible. |
| `reduced-motion` | With reduced motion emulated, the component ends in its final state. |
| `axe` | axe-core finds no serious violations. |
| `no-console-errors` | The example logs no errors. |

The list on each component page, under Reference, shows which checks apply to it.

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

## Pages without JavaScript

The Blade components render their final state on the server. An element that is already on screen is never hidden by the reveal directive, and under reduced motion nothing moves. The page is readable and usable before Alpine starts.
