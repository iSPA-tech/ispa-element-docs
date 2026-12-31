---
title: iSPA Element
description: An open source component library for the screens people work in, for Vue, Laravel Blade, React, plain HTML, Svelte, Astro, Shopify, Mendix, React Native and Flutter.
---

iSPA Element is an open source component library for Vue, Laravel Blade, React, plain HTML and more. It is free under the MIT license and does not need iSPA CMS. The source is at [github.com/iSPA-tech/ispa-element](https://github.com/iSPA-tech/ispa-element). One set of design tokens, behavior contracts and style recipes stands behind every package, so a component looks and behaves the same in a Vue application, a Laravel view and a page without any framework. The React Native and Flutter packages follow the same tokens and contracts with native views.

## Choose your framework

All packages follow the same contracts and carry the same version number. They do not all have the same components:

| Framework | Components | Priority of the project |
| --- | --- | --- |
| [Vue](/getting-started/vue) | {% component-count platform="vue" /%}, every one | First |
| [Laravel Blade](/getting-started/blade) | {% component-count platform="blade" /%} | First |
| [React](/getting-started/react) | {% component-count platform="react" /%} | Second |
| [HTML](/getting-started/html) | {% component-count platform="html" /%} | Second |
| [Alpine.js](/getting-started/blade) | The behavior of the Blade components | Second |
| [Svelte](/getting-started/svelte) | {% component-count platform="svelte" /%} | As projects need it |
| [Astro](/getting-started/astro) | {% component-count platform="astro" /%} | As projects need it |
| [Shopify](/getting-started/shopify) | Blocks for the theme editor | As projects need it |
| [React Native](/getting-started/react-native) | {% component-count platform="react-native" /%} | A roadmap of its own |
| [Flutter](/getting-started/flutter) | {% component-count platform="flutter" /%} | A roadmap of its own |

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

## Try a whole application

- [Library Management](https://element.ispa.tech/showcase/library/): a lending desk with loans, returns, books and readers. It runs in the browser with invented data and a fake server.
- [Admin list](https://examples-element.ispa.tech/demo/admin-list/): filters, a table, an edit form, and slow and failed requests, in English and Vietnamese.

See [Showcase](/showcase) for what each one shows and for the source code.

## Start from a working page

Three starters, for Vue, React and Laravel Blade, hold a small list with search, pages, editing in a dialog and every state of loading. One command copies one:

```bash
npx degit iSPA-tech/element-starters/vue my-app
```

A starter has no login and no access control. See [Starters](/starters).

To build such a page yourself from an empty folder, follow a tutorial: [Vue](/guides/first-crud-vue), [React](/guides/first-crud-react) or [Laravel Blade](/guides/first-crud-blade).

## What is in the library

The library was made for admin screens first, so tables, forms, filters, dialogs and messages received the most work. See [all components](/components).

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

## Forms and data that stay correct

- **Answers that arrive late.** A select that searches on a server does not offer the results of the previous text as the answer to the new one. See [Server search](/guides/upgrading#server-search).
- **Saving twice.** While the submit button is loading, a second press or Enter sends nothing. In a dialog, OK stays busy until your promise settles. The server still has to refuse a duplicate that does harm. See [Forms and dialogs that save](/getting-started/vue#forms-and-dialogs-that-save).
- **Input methods.** The Enter that ends a Vietnamese or Chinese word does not also choose an option, save or search. See [Input methods](/guides/upgrading#input-methods).
- **Errors from the server.** Vue puts the errors of a Laravel 422 answer at their fields, Blade reads them from the error bag, and React takes the message through the form item. See [Show server errors in a form](/guides/server-errors).

## Keyboard and accessibility

The examples of each web component are opened in Chromium and checked with the keyboard only, with axe-core, in light and dark, at 375px and with reduced motion. An installed Safari, iOS and screen readers such as VoiceOver are not part of the checks. See [Accessibility and motion](/guides/accessibility).

## For coding agents

The package `@ispa-tech/element-contracts` has the names of every component for each web adapter. A skill for Claude Code and Codex looks them up for the installed version. This site is also served as Markdown and JSON, from [llms.txt](https://element.ispa.tech/llms.txt). See [Using iSPA Element with AI agents](/guides/ai-agents).

## Principles

- **Contract first.** Each component has a contract that lists its props, slots, events, keyboard map, ARIA attributes and motion. A test and a browser gate check the component against it, so the tables on a component page are what the code does.
- **Tokens, not themes.** Colours, curves and durations are CSS variables on the web, and a theme object in React Native and Flutter. You map your own palette by setting a few semantic names. See [Theming](/guides/theming).
- **Readable before JavaScript.** Where a server writes the page, as with Blade, Next.js, Astro and SvelteKit, the content is in the HTML before any script runs.
- **Calm by default.** The expressive layer, with richer motion and depth, is opt-in. See [Expressive layer](/guides/expressive).
- **Accessible by default.** The web components are checked in light and dark, at 375px, with the keyboard only, under reduced motion, and with axe. The native ones have checks of their own. See [Accessibility and motion](/guides/accessibility).

## Before you choose it

- The adapters differ. React, HTML, Svelte and Astro have the components that most pages use: no menu, upload or chart, for example.
- Blade has no chart. React has no form component that checks fields: it shows the errors that your form library gives it.
- A version is a date, not a semantic version. Pin the exact number, and read the [upgrade notes](/guides/upgrading) before you change it.
- The browser checks run in Chromium. Try the pages that matter to you in Safari and Firefox. See [Browser support and known limits](/guides/browser-support).
- The Vue components are made for applications that run in the browser. Rendering them on a server is not checked.

{% callout title="Versions" %}
Releases use calendar versions: the year, the month and the count of releases in that month, such as `2026.12.27`. All packages of one release have the same number. Update them together.
{% /callout %}

## Open source, MIT license

You may use it in commercial work, change it and pass it on. [Report a bug](https://github.com/iSPA-tech/ispa-element/issues/new/choose), or read [how to contribute](https://github.com/iSPA-tech/ispa-element/blob/main/CONTRIBUTING.md).
