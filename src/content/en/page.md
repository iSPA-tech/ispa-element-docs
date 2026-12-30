---
title: Get started with iSPA Element
description: An open source component library for admin interfaces, websites and phone apps, for Vue, Laravel, React, Astro, Svelte, Shopify, Mendix, plain HTML, React Native and Flutter.
---

iSPA Element is an open source (MIT) component library for admin interfaces, websites and phone apps, published at [github.com/iSPA-tech/ispa-element](https://github.com/iSPA-tech/ispa-element). One set of design tokens, behavior contracts and style recipes stands behind every package, so a component looks and behaves the same in a Vue application, a Laravel view and a page without any framework. The React Native and Flutter packages follow the same tokens and contracts with native views.

## Where to start

{% quick-links %}

{% quick-link title="Choose a package" icon="lightbulb" href="/getting-started/packages" description="What each package needs, how many components it has, and how they differ." /%}

{% quick-link title="Components" icon="plugins" href="/components" description="Every component, with live examples, props, keyboard map and ARIA." /%}

{% quick-link title="Vue" icon="installation" href="/getting-started/vue" description="Every component, in the Tailwind build of your application." /%}

{% quick-link title="Blade + Alpine" icon="presets" href="/getting-started/blade" description="Components for Laravel views, with Alpine for behavior." /%}

{% quick-link title="React and Next.js" icon="installation" href="/getting-started/react" description="Components with compiled styles, for client and server components." /%}

{% quick-link title="Plain HTML" icon="presets" href="/getting-started/html" description="One stylesheet and one script, without a build step." /%}

{% quick-link title="Astro" icon="installation" href="/getting-started/astro" description="Plain HTML from the server, with only the styles a page needs." /%}

{% quick-link title="Svelte and SvelteKit" icon="installation" href="/getting-started/svelte" description="Components for Svelte 5, with bindings and form actions." /%}

{% quick-link title="Shopify" icon="presets" href="/getting-started/shopify" description="26 blocks for the theme editor, inside an app of your own." /%}

{% quick-link title="Mendix" icon="presets" href="/getting-started/mendix" description="Pluggable widgets for Studio Pro." /%}

{% quick-link title="React Native" icon="installation" href="/getting-started/react-native" description="Native components for Android and iOS, with or without Expo." /%}

{% quick-link title="Flutter" icon="installation" href="/getting-started/flutter" description="Widgets for Material apps, Cupertino apps and apps with neither." /%}

{% /quick-links %}

## What is in the library

| Package | Purpose |
| --- | --- |
| `@ispa-tech/element-vue` | Vue 3 plugin, auto-import resolver and components. |
| `ispa-tech/element-blade` | Composer package with the Blade components for Laravel. |
| `@ispa-tech/element-alpine` | Alpine.js 3 plugin: the behavior of the Blade components, plus the reveal and count directives. |
| `@ispa-tech/element-react` | Components for React, and for the App Router of Next.js. |
| `@ispa-tech/element-html` | One stylesheet and one script for pages without a framework. |
| `@ispa-tech/element-astro` | Components for Astro. |
| `@ispa-tech/element-svelte` | Components for Svelte 5 and SvelteKit. |
| `@ispa-tech/element-react-native` | Components for React Native apps on Android and iOS. |
| `ispa_element` | The Flutter widgets, on pub.dev. |
| `@ispa-tech/element-css` | The styles as compiled CSS, for pages without Tailwind. |
| `@ispa-tech/element-tokens` | Tailwind CSS 4 `@theme` design tokens: colours with light and dark values, status colours, chart colours, motion. CSS only. |
| `@ispa-tech/element-contracts` | Behavior contracts (states, keyboard, ARIA, motion) checked against a JSON Schema. The component pages are generated from them. |
| `@ispa-tech/element-core` | Framework-free TypeScript logic shared by the packages. |
| `@ispa-tech/element-codemod` | Finds the Ant Design Vue components in a project and rewrites them to iSPA Element. |
| [Theme app extension](/getting-started/shopify) | 26 blocks for Shopify themes. |
| [Mendix widgets](/getting-started/mendix) | Pluggable widgets for Mendix web apps. |

## Principles

- **Contract first.** Each component has a contract that lists its props, slots, events, keyboard map, ARIA attributes and motion. A test and a browser gate check the component against it, so the tables on a component page are what the code does.
- **Tokens, not themes.** Colours, curves and durations are CSS variables on the web, and a theme object in React Native and Flutter. You map your own palette by setting a few semantic names. See [Theming](/guides/theming).
- **Readable before JavaScript.** Where a server writes the page, as with Blade, Next.js, Astro and SvelteKit, the content is in the HTML before any script runs.
- **Calm by default.** The expressive layer, with richer motion and depth, is opt-in. See [Expressive layer](/guides/expressive).
- **Accessible by default.** The web components are checked in light and dark, at 375px, with the keyboard only, under reduced motion, and with axe. The native ones have checks of their own. See [Accessibility and motion](/guides/accessibility).

{% callout title="Versions" %}
Releases use calendar versions: the year, the month and the count of releases in that month, such as `2026.12.23`. All packages of one release have the same number. Update them together.
{% /callout %}
