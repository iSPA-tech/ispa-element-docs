---
title: Getting started with Vue
description: Install the Vue 3 adapter, the design tokens and the Tailwind source line.
---

The Vue package has every component: {% component-count platform="vue" /%}. It needs Vue 3.5 or later and Tailwind CSS 4.2 or later. From 2026.12.27 the components can also be drawn on a server, as Nuxt does. The checks draw them with the server renderer of Vue and let a browser page take the markup over. A Nuxt application is not part of the checks.

This page explains the setup and the options. To build a whole page from an empty folder, follow [Your first CRUD with Vue](/guides/first-crud-vue).

## Install

```bash
npm install --save-exact @ispa-tech/element-vue @ispa-tech/element-tokens dayjs
```

The date pickers use `dayjs`.

In an application, `--save-exact` writes the exact version into `package.json`; commit the lockfile too. The numbers are not semantic versions. `2026.12.28` is the year, the month and a counter, so a `^` range takes every later release of the year, including releases that change behaviour. Upgrade on purpose, all iSPA Element packages together, after reading [Upgrading](/guides/upgrading).

## Set up Tailwind

The components carry their styling as Tailwind utility classes, so Tailwind has to scan the package. If your project does not have Tailwind yet, run `npm install --save-dev tailwindcss @tailwindcss/vite` and add its plugin to `vite.config.ts`:

```ts
import tailwindcss from '@tailwindcss/vite'
import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'

export default defineConfig({ plugins: [vue(), tailwindcss()] })
```

In your main CSS file, which is `src/style.css` in a new Vite project:

```css
@import "tailwindcss";
@import "@ispa-tech/element-tokens";
@import "@ispa-tech/element-tokens/dark-variant.css";
@source "../node_modules/@ispa-tech/element-vue/dist";
```

If your project has pages and CSS already, read [A project with its own CSS](/getting-started/packages#a-project-with-its-own-css) first: these lines change the look of bare elements.

Adjust the relative path of the `@source` line to where your CSS file lives. The line covers `dist/index.js` and `dist/classes.txt`. The second file lists every Tailwind class found in the component sources, extracted with Tailwind's own scanner, so classes built from bindings and class maps are not missed.

The `dark-variant.css` line makes Tailwind's `dark:` follow the theme of the page, as explained under [Dark mode](#dark-mode). Leave it out if your project declares a `dark` variant of its own.

The package injects no CSS at run time.

## Use a component

Import the components by name in the component that uses them. A bundler leaves out the ones you do not import.

```html
<script setup lang="ts">
import { IButton, IInput } from '@ispa-tech/element-vue'
import { ref } from 'vue'

const name = ref('')
const saving = ref(false)
</script>

<template>
  <IInput v-model="name" aria-label="Name" placeholder="Type a name" />
  <IButton variant="primary" :loading="saving">Save changes</IButton>
</template>
```

In a template, `<IButton>` and `<i-button>` are the same component. The component pages write the second form.

Every field binds with `v-model`, the select included. If you come from Ant Design Vue, note that `v-model:value` is neither an error nor a warning by default: the value is simply never written. With [`checkUnknownProps`](/guides/vue-type-check), `vue-tsc` reports it.

A column list that is written on its own needs its type. Without it, `align` and `fixed` become plain strings and the type check fails:

```ts
import { type TableColumn } from '@ispa-tech/element-vue'

const columns: TableColumn[] = [{ title: 'Stock', dataIndex: 'stock', align: 'right' }]
```

Props, slots and events of every component are on its page under [Components](/components). The live examples there are the same files the quality gate runs.

## Register every component

The plugin registers all the components at once, with an `i-` prefix: `<i-button>`, `<i-input>`, `<i-table>`. You then need no import in each component:

```ts
import { createApp } from 'vue'
import { IspaElement } from '@ispa-tech/element-vue'
import App from './App.vue'
import './style.css'

createApp(App)
  .use(IspaElement, { locale: () => 'en-US' })
  .mount('#app')
```

The price is bundle size, because every component ends up in the bundle. In [an admin list with 13 components](https://github.com/iSPA-tech/ispa-element/tree/main/examples/vue-admin-list), all the JavaScript of the application was 246 kB with the plugin and 102 kB with imports by name (gzip, version 2026.12.17). The CSS was the same.

## Options

Every option can be left out. With the plugin, they are the second argument of `app.use`. Without it, provide them yourself:

```ts
import { ISPA_ELEMENT_CONFIG } from '@ispa-tech/element-vue'

app.provide(ISPA_ELEMENT_CONFIG, { locale: () => 'en-US' })
```

| Option | Purpose |
| --- | --- |
| `locale` | A function that returns the current locale tag. Used for number and date formatting in `count`, `stat-tile` and `chart`. |
| `t` | A function `(key, fallback) => string` for the default strings of the components. See [Texts and language](#texts-and-language). |
| `icons` | A map from icon name to SVG path. The package ships no icon map; register the icons your application uses. |
| `router` | Set to `true` to render `RouterLink` for the `to` prop of `button` when vue-router is installed. |

The SVG paths in this sample come from `@mdi/js`. Install it with `npm install @mdi/js`.

```ts
import { mdiCheck, mdiHome } from '@mdi/js'

app.provide(ISPA_ELEMENT_CONFIG, {
  icons: { check: mdiCheck, home: mdiHome },
})
```

`IIcon` then draws an icon by its name. The `icon` prop of `IButton` takes a component or a VNode, so put a registered icon in its slot:

```html
<script setup lang="ts">
import { IButton, IIcon } from '@ispa-tech/element-vue'
</script>

<template>
  <IButton><template #icon><IIcon icon="home" :size="16" /></template>Home</IButton>
</template>
```

## Texts and language

The components bring English texts, such as "Close" and "Today". The package also has a text pack for English and one for Vietnamese. Each pack is an entry of its own, so the bundle holds only the one you import:

```ts
import { ISPA_ELEMENT_CONFIG, textsOf } from '@ispa-tech/element-vue'
import vi from '@ispa-tech/element-vue/locale/vi'

app.provide(ISPA_ELEMENT_CONFIG, { locale: () => 'vi-VN', t: textsOf(vi) })
```

With the plugin, give the same options to `app.use(IspaElement, …)`.

The keys are in the Strings table of each component page. To change some of the texts, spread the pack. A key that the pack does not have keeps the English text of the component:

```ts
textsOf({ ...vi, 'ispa.modal.ok': 'Đồng ý' })
```

In an application with more than one language, `t` reads the current language, and the texts change with it:

```ts
import en from '@ispa-tech/element-vue/locale/en'
import vi from '@ispa-tech/element-vue/locale/vi'
import { ref } from 'vue'

const packs = { en, vi }
export const language = ref<'en' | 'vi'>('en')

app.provide(ISPA_ELEMENT_CONFIG, {
  locale: () => (language.value === 'vi' ? 'vi-VN' : 'en-US'),
  t: (key, fallback) => textsOf(packs[language.value])(key, fallback),
})
```

## Messages, questions and the theme

`message` and `confirm` are functions that you call from anywhere. Each needs its host once, near the root of the application. Without a host nothing is shown, and the console says nothing.

```html
<script setup lang="ts">
import { IConfirm, IThemeSwitch, IToast } from '@ispa-tech/element-vue'
</script>

<template>
  <IToast />
  <IConfirm />
  <IThemeSwitch />
</template>
```

With the plugin, the tags are `<i-toast />`, `<i-confirm />` and `<i-theme-switch />` without the import.

The theme switch remembers the choice. Apply it in the entry, before the application mounts:

```ts
import { applyTheme, readTheme } from '@ispa-tech/element-vue'

applyTheme(readTheme())
```

The adapter exports these two functions from 2026.12.26. In an earlier release, import them from `@ispa-tech/element-core` and add that package to your own dependencies at the same version.

The components do not colour the page. Give it the colours of the tokens in your CSS:

```css
body {
  background: var(--color-bg);
  color: var(--color-ink);
}
```

## Forms and dialogs that save

While a submit button of a form is `loading`, the form is not sent again: another submit button, the Enter key in a field and `requestSubmit()` do nothing. The click that turns `loading` on still sends the form. If your code turns `loading` on for a check and then calls `requestSubmit()` itself, turn `loading` off before that call.

A modal works the same way. While `confirm-loading` is true, OK is busy and the person cannot close the dialog. When the request fails, set it to `false` and show the error; the dialog is still open:

```html
<IModal v-model="open" title="Rename the tag" :confirm-loading="saving" @ok="save">
  <IInput v-model="name" aria-label="Name" />
</IModal>
```

**Typed values.** A date or time that cannot be read, and since 2026.12.25 a wrong colour text, refuse the submit of `IForm` with the reason at the field. A choice in an open picker is committed by a press on the save button. [Dates and times](/guides/dates) has more.

**A table on a phone** can show each record as labels and values, see [A table on a phone and in a drawer](/guides/responsive-table).

**Errors from the server.** `IForm` shows the errors of a 422 answer at the fields, see [Show server errors in a form](/guides/server-errors).

**A drawer** works like a modal: `v-model` opens it. Take a modal for a short question or form, and a drawer for more fields or for details beside the list.

## Search on a server

A select can ask your server while the person types. `:filter-option="false"` leaves the filter to the server. `options-for` names the text that `options` answer, so that a result of an older search cannot be chosen. Keep the two in one value:

```vue
<script setup lang="ts">
import { ISelect } from '@ispa-tech/element-vue'
import { ref } from 'vue'

type Person = { value: number; label: string }

const props = defineProps<{ find: (query: string) => Promise<Person[]> }>()
const person = defineModel<number | null>({ default: null })
const answer = ref<{ query: string; people: Person[] }>({ query: '', people: [] })
const loading = ref(false)
let latest = 0

async function search(query: string) {
  const request = ++latest
  loading.value = true
  let people: Person[] = []
  try {
    people = await props.find(query)
  } catch {
    // Nothing was found out: the list stays empty.
  }
  // A newer search has started: this answer comes too late.
  if (request !== latest) return
  answer.value = { query, people }
  loading.value = false
}
</script>

<template>
  <ISelect
    v-model="person"
    aria-label="Person"
    show-search
    :filter-option="false"
    :options="answer.people"
    :options-for="answer.query"
    :loading="loading"
    @search="search"
  />
</template>
```

`search` comes when a word is finished, or when the text has stayed the same for 400 ms while an input method composes it. Add a delay of your own if your server needs one. To show the name of a saved choice, put that person into `people` at the start. The [Vue starter](/starters#vue) does this in `src/components/CoachSelect.vue`.

## Auto-import

To use the components without an import in each file and without registering them all, use the resolver with `unplugin-vue-components`:

```ts
import Components from 'unplugin-vue-components/vite'
// The resolver has its own entry: a Vite config runs in Node, which cannot load the components.
import { IspaElementResolver } from '@ispa-tech/element-vue/resolver'

Components({ resolvers: [IspaElementResolver()] }) // <i-button> and <IButton>
```

## Dark mode

The tokens write their dark values under `.dark` and `[data-theme="dark"]`. Add the class or the attribute to `<html>` and every component follows.

Some components, such as the table and the tag, also use the `dark:` variant of Tailwind. By default that variant follows the operating system, not your class or attribute. The import of `@ispa-tech/element-tokens/dark-variant.css` above corrects this. Without it, a dark page on a computer that is set to light keeps white table lines and light tags.

To follow the operating system setting, set the attribute with the script in [Theming](/guides/theming#dark-mode). A page without a theme switch can do without the script: import `@ispa-tech/element-tokens/system-dark.css` in place of `dark-variant.css`. Do not import both, because the table lines and the tags then stay light when the operating system is dark.

## Unit tests with Vitest

Let Vite process the package, so the tests share one copy of Vue:

```ts
test: { server: { deps: { inline: [/@ispa-tech\/element-/] } } }
```

## Next steps

- [Your first CRUD with Vue](/guides/first-crud-vue): a list, a dialog and a server, file by file.
- [Vue starter](/starters#vue): the same as an application that you can copy.
- [An admin list](https://examples-element.ispa.tech/demo/admin-list/) built with this package: filters, a table, an edit form, slow and failed requests, in English and Vietnamese. The [source](https://github.com/iSPA-tech/ispa-element/tree/main/examples/vue-admin-list) is in the repository.
- [Theming](/guides/theming): map your palette to the tokens.
- [Expressive layer](/guides/expressive): turn on richer motion and depth.
