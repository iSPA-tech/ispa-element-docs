---
title: Get started with iSPA Element
description: An open source component library for admin interfaces, with Vue and Blade + Alpine adapters driven by one set of behavior contracts.
---

iSPA Element is an open source (MIT) component library for admin interfaces, published at [github.com/iSPA-tech/ispa-element](https://github.com/iSPA-tech/ispa-element). One set of design tokens, behavior contracts and motion rules drives two adapters: a Vue 3 adapter (`<i-button>`) and a Blade + Alpine adapter for Laravel (`<x-ispa::button>`). Both render the same markup and the same Tailwind classes.

## Where to start

{% quick-links %}

{% quick-link title="Vue" icon="installation" href="/getting-started/vue" description="Install the Vue 3 adapter, the tokens and the Tailwind source line." /%}

{% quick-link title="Blade + Alpine" icon="presets" href="/getting-started/blade" description="Use the components in Laravel views, with Alpine for behavior." /%}

{% quick-link title="Tokens only" icon="theming" href="/getting-started/tokens" description="Take the design tokens without any component." /%}

{% quick-link title="Components" icon="plugins" href="/components" description="Every component, with live examples, props, keyboard map and ARIA." /%}

{% /quick-links %}

## What is in the library

| Package | Purpose |
| --- | --- |
| `@ispa-tech/element-tokens` | Tailwind CSS 4 `@theme` design tokens: colours with light and dark values, status colours, chart colours, motion. CSS only. |
| `@ispa-tech/element-contracts` | Behavior contracts (states, keyboard, ARIA, motion) checked against a JSON Schema. These pages are generated from them. |
| `@ispa-tech/element-core` | Framework-free TypeScript logic shared by the adapters. |
| `@ispa-tech/element-vue` | Vue 3 plugin, auto-import resolver and components. |
| `@ispa-tech/element-alpine` | Alpine.js 3 plugin: the behavior of the Blade components, plus the reveal and count directives. |
| `ispa-tech/element-blade` | Composer package with the Blade components. |
| `@ispa-tech/element-codemod` | Moves a Vue application from Ant Design Vue to iSPA Element. |

## Principles

- **Contract first.** Each component has a contract that lists its props, slots, events, keyboard map, ARIA attributes and motion. A test and a browser gate check the component against it, so the tables on a component page are what the code does.
- **Tokens, not themes.** Colours, curves and durations are Tailwind `@theme` variables. A site maps its own palette by setting a few semantic names.
- **Readable before JavaScript.** Blade components render their final state on the server. A page works before Alpine starts.
- **Calm by default.** The expressive layer, with richer motion and depth, is opt-in. See [Expressive layer](/guides/expressive).
- **Accessible by default.** Every component is checked in light and dark, at 375px, with the keyboard only, under reduced motion, and with axe. See [Accessibility and motion](/guides/accessibility).

{% callout title="Versions" %}
Releases use calendar versions (`YYYY.M.N`, for example `2026.12.0`). While a stable release is not published, install the prerelease from the `next` dist-tag.
{% /callout %}
