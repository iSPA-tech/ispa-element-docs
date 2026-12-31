---
title: iSPA Element
description: An open source component library for the screens people work in, for Vue, Laravel Blade, React, plain HTML, Svelte, Astro, Shopify, Mendix, React Native and Flutter.
---

iSPA Element is an open source component library for Vue, Laravel Blade, React, plain HTML and more. It is free under the MIT license and does not need iSPA CMS. The source is at [github.com/iSPA-tech/ispa-element](https://github.com/iSPA-tech/ispa-element). One set of design tokens, behavior contracts and style recipes stands behind every package, so a component looks and behaves the same in a Vue application, a Laravel view and a page without any framework. The React Native and Flutter packages follow the same tokens and contracts with native views.

## Choose your framework

The library has {% component-count platform="vue" /%} components. Vue has all of them, and every other package has a part. All packages follow the same contracts and carry the same version number:

| Framework | Components | Priority of the project |
| --- | --- | --- |
| [Vue](/getting-started/vue) | {% component-count platform="vue" /%}, every one | First |
| [Laravel Blade](/getting-started/blade) | {% component-count platform="blade" /%} | First |
| [React](/getting-started/react) | {% component-count platform="react" /%} | Second |
| [HTML](/getting-started/html) | {% component-count platform="html" /%} | Second |
| [Alpine.js](/getting-started/blade) | The behavior of the Blade components | Second |
| [Svelte](/getting-started/svelte) | {% component-count platform="svelte" /%} | Extended when a project needs more |
| [Astro](/getting-started/astro) | {% component-count platform="astro" /%} | Extended when a project needs more |
| [Shopify](/getting-started/shopify) | Blocks for the theme editor | Extended when a project needs more |
| [React Native](/getting-started/react-native) | {% component-count platform="react-native" /%} | At a pace of its own |
| [Flutter](/getting-started/flutter) | {% component-count platform="flutter" /%} | At a pace of its own |

For Mendix, there are [widgets for Studio Pro](/getting-started/mendix). [Where to begin](/getting-started/where-to-begin) has a way in for an existing Laravel project, a new Vue project, a React application and a page without a framework.

## Try a whole application

- [Library Management](/showcase/library), made with Vue: a lending desk with loans, returns, books and readers.
- [Project Tasks](/showcase/projects), made with React: the tasks of a small team, as a list and as a board.
- [Course Registration](/showcase/courses), made with Laravel Blade: courses, students, a limit of seats and a waiting list. It needs a server, so you run it on your own computer.
- [Admin list](https://examples-element.ispa.tech/demo/admin-list/), made with Vue: one page with filters, a table and an edit form, in English and Vietnamese.

All data in them is invented. See [Showcase](/showcase) for what each one shows and for the source code.

## Start from a working page

Three starters, for Vue, React and Laravel Blade, hold a small list with search, pages, editing in a dialog and every state of loading. One command copies one:

```bash
npx degit iSPA-tech/element-starters/vue my-app
```

A starter has no login and no access control. See [Starters](/starters).

To build such a page yourself from an empty folder, follow a tutorial: [Vue](/guides/first-crud-vue), [React](/guides/first-crud-react), [Laravel Blade](/guides/first-crud-blade) or [plain HTML](/guides/first-crud-html). To add the library to a project that has pages already, read [An existing project](/guides/existing-project) or [An existing Laravel project](/guides/existing-laravel). For one screen, copy a [pattern](/patterns).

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
- **Errors from the server.** Vue puts the errors of a Laravel 422 answer at their fields, Blade reads them from the error bag, and the form hook of React takes them as they are. See [Show server errors in a form](/guides/server-errors).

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

- Every component is in beta. It is released and checked, but its names and behaviour can still change with a release. See [Status and support](/support).
- The packages differ. React, HTML, Svelte and Astro have the components that most pages use, but no menu, upload or chart, for example.
- Blade has no chart. React has a hook for forms and no form component. A table that stacks on a phone is in Vue, React and Blade only.
- A version is the year, the month and a counter, not a semantic version. Pin the exact number, and read the [upgrade notes](/guides/upgrading) before you change it.
- The browser checks run in Chromium. Try the pages that matter to you in Safari and Firefox. See [Browser support and known limits](/guides/browser-support).
- The Vue components can be drawn on a server from 2026.12.27, but no Nuxt application was tested.

All packages of one release have the same number. Update them together.

## Open source, MIT license

You may use it in commercial work, change it and pass it on. [Report a bug](https://github.com/iSPA-tech/ispa-element/issues/new/choose), or read [how to contribute](https://github.com/iSPA-tech/ispa-element/blob/main/CONTRIBUTING.md).
