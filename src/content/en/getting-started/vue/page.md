---
title: Getting started with Vue
description: Install the Vue 3 adapter, the design tokens and the Tailwind source line.
---

The Vue package has every component: {% component-count platform="vue" /%}. It needs Vue 3.5 or later and Tailwind CSS 4.2 or later. The components are made for an application that runs in the browser. Rendering them on a server, as Nuxt does, is not part of the checks.

## Install

```bash
npm install @ispa-tech/element-vue @ispa-tech/element-tokens
```

## Set up Tailwind

The components carry their styling as Tailwind utility classes, so Tailwind has to scan the package. In your main CSS file:

```css
@import "tailwindcss";
@import "@ispa-tech/element-tokens";
@source "../node_modules/@ispa-tech/element-vue/dist";
```

Adjust the relative path of the `@source` line to where your CSS file lives. The line covers `dist/index.js` and `dist/classes.txt`. The second file lists every Tailwind class found in the component sources, extracted with Tailwind's own scanner, so classes built from bindings and class maps are not missed.

The package injects no CSS at run time.

## Register the plugin

```ts
import { createApp } from 'vue'
import { IspaElement } from '@ispa-tech/element-vue'
import App from './App.vue'

createApp(App)
  .use(IspaElement, { locale: () => 'en-US' })
  .mount('#app')
```

The plugin registers every component with an `i-` prefix: `<i-button>`, `<i-input>`, `<i-table>`.

### Plugin options

| Option | Purpose |
| --- | --- |
| `locale` | A function that returns the current locale tag. Used for number and date formatting in `count`, `stat-tile` and `chart`. |
| `t` | A function `(key, fallback) => string` for the default strings of the components. Connect it to your own i18n. |
| `icons` | A map from icon name to SVG path. The package ships no icon map; register the icons your application uses. |
| `router` | Set to `true` to render `RouterLink` for the `to` prop of `button` when vue-router is installed. |

```ts
import { mdiCheck, mdiHome } from '@mdi/js'

app.use(IspaElement, {
  icons: { check: mdiCheck, home: mdiHome },
})
```

## Use a component

```html
<script setup lang="ts">
import { ref } from 'vue'

const saving = ref(false)
</script>

<template>
  <i-button variant="primary" :loading="saving">Save changes</i-button>
</template>
```

Props, slots and events of every component are on its page under [Components](/components). The live examples there are the same files the quality gate runs.

## Auto-import

To import components on demand instead of registering them all, use the resolver with `unplugin-vue-components`:

```ts
import Components from 'unplugin-vue-components/vite'
// The resolver has its own entry: a Vite config runs in Node, which cannot load the components.
import { IspaElementResolver } from '@ispa-tech/element-vue/resolver'

Components({ resolvers: [IspaElementResolver()] }) // <i-button> and <IButton>
```

## Dark mode

The tokens write their dark values under `.dark` and `[data-theme="dark"]`. Add the class or the attribute to `<html>` and every component follows. To follow the operating system setting, import `@ispa-tech/element-tokens/system-dark.css`. See [Theming](/guides/theming).

## Unit tests with Vitest

Let Vite process the package and the icon component it uses, so the tests share one copy of Vue:

```ts
test: { server: { deps: { inline: [/@ispa-tech\/element-/, '@jamescoyle/vue-icon'] } } }
```

## Next steps

- [Theming](/guides/theming): map your palette to the tokens.
- [Expressive layer](/guides/expressive): turn on richer motion and depth.
