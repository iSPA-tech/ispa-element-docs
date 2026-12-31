---
title: Choose a package
description: Which iSPA Element package fits your project, what it needs, and what it has.
---

The packages come from one set of tokens, behavior contracts and style recipes. A button has the same look, keyboard behavior and ARIA attributes on every web platform. In a phone app it has the same look, with the touch behavior and the screen reader names of the phone. What differs is how you install a package, and how many components it has.

## Which one to choose

Take the package of the framework that you already use. When you begin something new:

- **Laravel draws the pages:** Blade. **Laravel or another server only answers with JSON:** Vue or React.
- **An admin application with many kinds of screens:** Vue, because it is the only package with every component.
- **A page without a build step,** such as a PHP site or a report: plain HTML.

To begin with something that runs, copy a [starter](/starters). To learn step by step, build your first list with [Vue](/guides/first-crud-vue), [React](/guides/first-crud-react), [Laravel Blade](/guides/first-crud-blade) or [plain HTML](/guides/first-crud-html).

## By project

| Your project | Package | Needs | Components |
| --- | --- | --- | --- |
| [Vue](/getting-started/vue) | `@ispa-tech/element-vue` | Vue 3.5, Tailwind CSS 4.2 | {% component-count platform="vue" /%} |
| [Laravel Blade](/getting-started/blade) | `ispa-tech/element-blade` and `@ispa-tech/element-alpine` | PHP 8.3 with `ext-intl`, Laravel 12 or 13, Alpine.js 3.13, Tailwind CSS 4.2 | {% component-count platform="blade" /%} |
| [Laravel Rust](/getting-started/laravel-rust) | The React, Svelte or Vue package | Laravel for Rust, tried with starter 0.5.0 | As in the package you choose |
| [React, Next.js](/getting-started/react) | `@ispa-tech/element-react` and `@ispa-tech/element-css` | React 18 | {% component-count platform="react" /%} |
| [A page without a framework](/getting-started/html) | `@ispa-tech/element-html` | Nothing | {% component-count platform="html" /%} |
| [Astro](/getting-started/astro) | `@ispa-tech/element-astro` | Astro 5 | {% component-count platform="astro" /%} |
| [Svelte, SvelteKit](/getting-started/svelte) | `@ispa-tech/element-svelte` | Svelte 5.57 | {% component-count platform="svelte" /%} |
| [A Shopify theme](/getting-started/shopify) | A theme app extension, from the releases on GitHub | A Shopify app, an Online Store 2.0 theme | 26 blocks |
| [A Mendix app](/getting-started/mendix) | Widgets, from a repository of their own | Studio Pro, tried in 11.11 | {% component-count platform="mendix" /%} widgets |
| [A React Native app](/getting-started/react-native) | `@ispa-tech/element-react-native` | React Native 0.81, React 19 | {% component-count platform="react-native" /%} |
| [A Flutter app](/getting-started/flutter) | `ispa_element`, from pub.dev | Flutter 3.44 | {% component-count platform="flutter" /%} |
| [Your own markup, without Tailwind](/getting-started/css) | `@ispa-tech/element-css` | Nothing | Styles only |
| [Your own components, with Tailwind](/getting-started/tokens) | `@ispa-tech/element-tokens` | Tailwind CSS 4.2 | Tokens only |

The versions are the lowest ones. The npm packages install `@ispa-tech/element-core`, the logic they share, by themselves.

## What each package holds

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

## Look for your components first

Only Vue has every component. The packages without Tailwind have the ones that most pages use: buttons, forms, date pickers, tables, dialogs, tabs, status and progress. They have no menu, dropdown, upload or chart, for example. Toasts are there in Vue, Blade, React, React Native and Flutter. The HTML package has their styles only, and [the tutorial for plain HTML](/guides/first-crud-html#5-write-the-script) shows the few lines of script around them.

Each page under [Components](/components) names the platforms of the component below its title, and shows the examples of the platform you choose.

## With or without Tailwind CSS

The Vue and Blade components carry Tailwind utility classes, and your own build makes the CSS. The other web packages bring compiled CSS, with class names that start with `ispa-`. Their pages need no Tailwind and no CSS reset, and the styles change nothing outside the components.

A project with Tailwind can use the compiled packages too, with one difference. Tailwind 4 puts its utilities in a cascade layer, and a rule outside any layer wins over them. A utility therefore cannot change what the component sets itself, such as the radius of a button. Mark that utility as important:

```tsx
<IButton className="mt-4">The margin works, because the button sets none</IButton>
<IButton className="rounded-full!">The radius needs the exclamation mark</IButton>
```

For the colours, set the [tokens](/guides/theming) instead of single classes.

The React Native and Flutter packages have no CSS at all. Their colours come from a theme object.

## Add it to an existing project

Nothing has to be rewritten. The components can stand beside your present ones, and you can change one page at a time.

1. **Look at your Tailwind CSS.** Vue and Blade need version 4.2. With version 3, [upgrade it first](https://tailwindcss.com/docs/upgrade-guide), or use a package with compiled CSS.
2. **Protect your existing pages.** Styles of your own can change the components, and `@import "tailwindcss"` resets the headings, lists and buttons of your pages. The [next section](#a-project-with-its-own-css) keeps the two apart.
3. **Install and set up** as the guide of your framework says, and put one button on one page. If it has its colours, the setup is right.
4. **Choose who sets the theme.** The components turn dark with `class="dark"` or `data-theme="dark"` on `<html>`. If your project already has a dark mode, let it set one of the two. If it declares a `dark` variant of its own, leave out `dark-variant.css`.
5. **Set your colours** in the [tokens](/guides/theming), so that old and new parts look alike.

If the project uses Ant Design Vue, `@ispa-tech/element-codemod` lists its components and rewrites many of them, see its [readme](https://github.com/iSPA-tech/ispa-element/tree/main/packages/codemod#readme).

### A project with its own CSS

Two things go wrong without a warning, because neither the build nor the browser reports them:

- **Your rules for bare elements reach the components.** A rule such as `button { … }`, `input { … }` or `table { … }` outside a cascade layer wins over the classes of the components, so a delete button takes your brand colour and a field gets two borders.
- **The setup reaches your pages.** `@import "tailwindcss"` resets headings, lists, buttons and fields. `@ispa-tech/element-tokens` sets a focus ring on every element. The packages with compiled CSS bring no such reset.

Put your present rules for bare elements inside a wrapper, and undo the reset there. If these pages use Tailwind utilities already, leave out the line with `all: revert`: it takes the utilities away too, and the pages lose their layout.

```css
/* after the setup lines */
:where(.old-pages) {
  /* What the reset of Tailwind took away. */
  :where(:not(svg, svg *, img, video, canvas, iframe)) { all: revert; }

  /* Your rules for bare elements, moved in here unchanged. */
  * { box-sizing: border-box; }
  h2 { font-size: 1.3rem; }
  button { background: #a8326b; color: white; border-radius: 999px; }
}
```

Then put `class="old-pages"` on the parts of the page that have no component of iSPA Element: the old header, and the `<main>` of the old pages. Leave it off the new pages. Rules for `html`, `body` and your own classes stay outside, as they are.

- Do not put the class on `<body>`. Dialogs, questions and messages are drawn at the end of `<body>`, and your rules would reach them again.
- Take a picture of each old page before and after. In a test project with three pages, 28 pictures were identical afterwards, in light and dark, at 390 and 1280 px.

## One button on each platform

**Vue**

```html
<i-button variant="primary" @click="save">Save</i-button>
```

**Blade**

```html
<x-ispa::button variant="primary" @click="save">Save</x-ispa::button>
```

**React**

```tsx
<IButton variant="primary" onClick={save}>Save</IButton>
```

**Astro**

```html
<IButton variant="primary" id="save">Save</IButton>
```

**Svelte**

```html
<IButton variant="primary" onclick={save}>Save</IButton>
```

**Plain HTML**

```html
<button type="button" class="ispa-button ispa-button--primary ispa-button--base" id="save">Save</button>
```

**React Native**

```tsx
<IButton variant="primary" onPress={save}>Save</IButton>
```

**Flutter**

```dart
IButton(variant: IButtonVariant.primary, onPressed: save, child: const Text('Save'))
```

## Values, events and content

The tables on the component pages use the names of the contract. This is how each platform writes them:

| What | Vue | Blade | React | Svelte | Astro and plain HTML |
| --- | --- | --- | --- | --- | --- |
| Value | `v-model` | `model-value`, `x-model` | `value` and `onChange` | `bind:value` | The value of the native field |
| Opening a modal | `v-model` | `$dispatch('ispa-dialog-open', { id })` | `open` and `onClose` | `bind:open` | A button with `commandfor`, or `showModal()` |
| Event | `@change` | `@change` | `onChange` | `onchange` | `addEventListener` |
| Content with markup | Slot | Slot | A prop, such as `title` or `footer` | Snippet | Slot in Astro, your own markup in HTML |
| Other texts | `t` of the plugin | Language files of Laravel | `IspaProvider` | `setTexts` | `data-ispa-texts` |

The two packages for phone apps:

| What | React Native | Flutter |
| --- | --- | --- |
| Value | `value` and `onChange` | `value` and `onChanged` |
| Opening a modal | `open` and `onClose` | `IModal.show` or `IModal.confirm` |
| Event | `onPress`, `onChange` | `onPressed`, `onChanged` |
| Content of your own | A prop, such as `title` or `footer` | A widget as `child`, `title` or `footer` |
| Other texts | `t` of `IspaProvider` | `t` of `IspaTheme` |

## Versions

All npm packages, the Blade package and the Flutter package have the same version number: the year, the month and the count of releases in that month, such as `2026.12.25`. Update them together. `@ispa-tech/element-react` asks for exactly its own version of `@ispa-tech/element-css`, and npm stops with `ERESOLVE` when the versions in your project disagree. Name both in one command:

```bash
npm install --save-exact @ispa-tech/element-react@latest @ispa-tech/element-css@latest
```

An application pins the exact version and commits its lockfile. The number is the year, the month and a counter, not a semantic version: a `^` range takes every later release of the same year, including releases that change behaviour, and none of the next year. `--save-exact` writes the number without a range; for Composer, name the number, as in `composer require ispa-tech/element-blade:<version>`.

The Flutter package is updated with `flutter pub upgrade ispa_element`. The Shopify extension carries the number of the release it belongs to. The Mendix widgets have a version number of their own.

## Browsers

This is about the web packages. The compiled ones work in Chrome 114, Firefox 128 and Safari 17, or later. The Vue and Blade packages need at least the [browsers of Tailwind CSS 4](https://tailwindcss.com/docs/compatibility). Most checks run in Chromium only. Try the pages that matter to you in Safari and Firefox before you publish them. [Browser support and known limits](/guides/browser-support) says what was tested where.
