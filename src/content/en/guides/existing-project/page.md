---
title: Fit it into a project that has its own CSS
description: What happens beside your own stylesheet, Bootstrap, another Tailwind version, a dark mode, a Content Security Policy or a server that draws the pages, and what to do about it.
---

Each part below names what you see, why, and what works. The numbers come from small test pages with version 2026.12.27, in Chromium: the computed styles and the size of every element, with and without the conflict.

Two kinds of packages behave differently:

| Packages | Their CSS | Beside other CSS |
| --- | --- | --- |
| Vue, Blade | Tailwind utilities, made by your build. They stand in a cascade layer | A rule of yours outside a layer wins over them |
| React, plain HTML, Svelte, Astro, `element-css` | Compiled files with class names that start with `ispa-`. They stand in no layer | A rule for a bare element, such as `button { … }`, loses against them |

For a project with much old CSS, the second kind is the easier one. For Laravel step by step, read [Add it to an existing Laravel project](/guides/existing-laravel).

## Tailwind versions

| Your project | What works |
| --- | --- |
| Tailwind CSS 4.2 or later | Every package |
| Tailwind CSS 3 | React, plain HTML and `element-css`, as below. Svelte and Astro were not tried. Vue and Blade only after the [upgrade](https://tailwindcss.com/docs/upgrade-guide) |
| No Tailwind | The compiled packages. Vue and Blade need Tailwind added, and its reset changes your present pages |

**With Tailwind 3,** import the stylesheet of the library after your own. From 2026.12.28 the compiled files go through a build with Tailwind 3:

```bash
npm install --save-exact @ispa-tech/element-html@2026.12.28
```

```js
import '../css/app.css'
import '@ispa-tech/element-html/element.css'
import '@ispa-tech/element-html'
```

The other way round, lines between rows disappear. Do not install `@ispa-tech/element-tokens`: it needs Tailwind 4, and `npm install` stops with `ERESOLVE`.

**An earlier release stops the build** with "`@layer base` is used but no matching `@tailwind base` directive is present". Update it, or copy the stylesheet to your public folder and load it with a `<link>`.

### The plugin @tailwindcss/forms

This plugin styles all fields of a page.

| Package | You see | Do this |
| --- | --- | --- |
| React, plain HTML and the other compiled ones | A checked box is dark and not in your colour | Load the plugin with `strategy: 'class'`. Your own fields then need its classes, such as `form-input` |
| Blade before 2026.12.28 | A select with two arrows, a second ring in a focused field, or no focus ring on a checkbox and a radio | Update the package |

In Tailwind 3, the option stands in `tailwind.config.js`: `plugins: [forms({ strategy: 'class' })]`. After it, the fields of the plain HTML package were as they are without the plugin.

## Order of the CSS

**Vue and Blade.** Tailwind comes first, then the tokens, then your own `@theme`:

```css
@import "tailwindcss";
@import "@ispa-tech/element-tokens";
@import "@ispa-tech/element-tokens/dark-variant.css";

@theme static {
  --color-primary: #1e3a8a;
}
```

If your `@theme` stood before the tokens, their values would win: your button would turn cyan, and so would each `bg-primary` on your old pages. The lines with `@source` are in the guide of [Vue](/getting-started/vue#set-up-tailwind) and [Blade](/getting-started/blade#set-up-tailwind).

**Compiled packages.** For bare element rules and for Bootstrap, the order made no difference to the components. Tailwind CSS 3 is the exception: there the stylesheet of the library comes last, see [Tailwind versions](#tailwind-versions). Your colours in `:root { … }` win in both orders, but not from inside a layer, see [Theming](/guides/theming#map-a-site-palette-without-tailwind-css).

## Rules for bare elements

**You see:** buttons in your old colour, fields with two borders, or a table with lines that the component does not have.

**Vue and Blade.** Your rule stands outside a layer, so it wins. With four rules for `button`, `input`, `table` and `th, td`, 98 of 270 elements of a Blade page changed. What was tried:

| Where your rules stand | Elements of the components that change |
| --- | --- |
| Outside a layer, as before | 98 of 270 |
| In `@layer base` | 43 of 270. A utility wins only where the component sets that property |
| Inside a wrapper `:where(.old-pages) { … }` | 0 of 270 |

Use the wrapper. It is in [A project with its own CSS](/getting-started/packages#a-project-with-its-own-css), and for a project with Tailwind in [step 3 of the Laravel guide](/guides/existing-laravel#your-rules-for-bare-elements).

**Compiled packages.** The same four rules changed 0 of 1369 elements, before or after the stylesheet of the library. Rules with more weight do reach them:

```css
form button { background: #a8326b; }
input[type="text"] { border: 2px solid #a8326b; }
```

Put your stylesheet into a layer. Rules without a layer then win over it, and those of the components have none:

```css
@import url("/css/site.css") layer(site);
```

The components were unchanged afterwards. Load all of your own CSS this way and not only a part, so that your rules keep their order among themselves. Your values for the colours of the library, such as `--color-primary`, are the exception: keep them in a file outside the layer, or they have no effect. A rule with `!important` still wins.

## Bootstrap

Tried with Bootstrap 5.3.

**React and plain HTML work beside it.** Inside the components only small things changed, such as the legend of a group of chips that takes the full width. Bare elements that you put into a component, such as a label or a link, look as Bootstrap wants.

**Vue and Blade do not fit on the same page.** 26 of 62 elements of a Vue page changed. A primary button turned blue, and buttons lost their round corners. In the other direction, an open Bootstrap `collapse` became invisible.

The cause is the names. Bootstrap and Tailwind both have `bg-primary`, `px-3`, `collapse` and `container`, and Bootstrap writes many of its with `!important`. A layer for Bootstrap did not help: 23 of 62 elements still changed, and Bootstrap lost the width of its `container`.

What works is one stylesheet per page. In Laravel, make `resources/css/element.css` with the lines for Tailwind and the library, and leave Bootstrap in `app.css`:

```css
@import "tailwindcss";
@import "@ispa-tech/element-tokens";
@import "@ispa-tech/element-tokens/dark-variant.css";
@source "../../vendor/ispa-tech/element-blade/resources/views";
@source "../../node_modules/@ispa-tech/element-alpine/dist/classes.txt";
```

Add the file to `input` in `vite.config.js`, and let the layout choose:

```blade
@vite([request()->routeIs('customers.*') ? 'resources/css/element.css' : 'resources/css/app.css', 'resources/js/app.js'])
```

**The limit:** the navigation of the new page has no Bootstrap either, so it needs a second version. An application with one page for everything, as with Vue Router, cannot separate the two. Use a compiled package there.

## Dark mode

The components turn dark with `class="dark"` or `data-theme="dark"` on `<html>`, and with nothing else. Your pages may do it in another way:

| Your pages | You see | Do this |
| --- | --- | --- |
| Are light only | With `<x-ispa::theme-head />`, a person with a dark computer gets dark components on a light page | Leave out `theme-head` and the theme switch. Keep `dark-variant.css` |
| Use `dark:` and follow the computer | Dark pages with light components. With `dark-variant.css`, your own `dark:` stops following the computer | Import `system-dark.css` in place of `dark-variant.css`. Or keep `dark-variant.css` and let `theme-head` set the theme |
| Set `class="dark"` themselves, with a `@custom-variant dark` | Nothing wrong, as long as `theme-head` is not there. It sets a second theme beside yours | Leave out `dark-variant.css`, `theme-head` and the theme switch |
| Use another name, such as Bootstrap's `data-bs-theme` | Light components on a dark page | Set `data-theme` with the same script |

[Theming](/guides/theming#dark-mode) has the script for the head of a page, and the colours.

## Content Security Policy

This is what the packages need. Violations were counted with the policy as a response header, while buttons, dialogs, selects, switches and messages were used.

| Package | `script-src` | `style-src` |
| --- | --- | --- |
| Vue, React, drawn in the browser | `'self'` | `'self'` |
| Plain HTML | `'self'` | `'self'`, and `style-src-attr 'unsafe-inline'` for markup with a `style` attribute |
| Vue, React, Next.js, drawn on a server | `'self'`, and what your framework needs for its own scripts | `'self'`, and `style-src-attr 'unsafe-inline'` |
| Blade with `@alpinejs/csp` | `'self'`, and a nonce for `theme-head` | `'self'`, and `style-src-attr 'unsafe-inline'` |
| Blade with the usual Alpine | `'self' 'unsafe-eval'`, and a nonce for `theme-head` | `'self'`, and `style-src-attr 'unsafe-inline'` |

### Blade without unsafe-eval

**You see:** the page is there, but no button, switch or select does anything. The console names `unsafe-eval`.

**The cause:** the usual build of Alpine.js runs the text in attributes such as `x-on:click` as JavaScript, and the policy forbids that.

**Do this:** use the build of Alpine for strict policies. From 2026.12.28 the components of the Blade package work with it. This is a choice that you make; with the usual build nothing changes.

```bash
npm install --save-exact @alpinejs/csp
```

```js
import Alpine from '@alpinejs/csp'
import IspaAlpine from '@ispa-tech/element-alpine'

Alpine.plugin(IspaAlpine)
Alpine.start()
```

This build also limits the expressions that you write yourself:

| Works | Does not work |
| --- | --- |
| `open = true`, `save($event)`, `a ? b : c` | Two statements with `;`, arrow functions, `?.`, `??`, template literals |
| `x-data="{ open: false }"` | A method inside `x-data="{ … }"` |
| `$dispatch('x')`, `$ispaToast.success('Saved')` | `window`, `JSON`, `Math`, `fetch` |

Put the rest into `Alpine.data('name', () => ({ … }))` in your script. For a value from PHP write `{{ \IspaTech\Element\Blade\Js::from($value) }}`: `@js` of Laravel writes `JSON.parse(…)` for a list, which this build does not know. The [guide of the package](https://github.com/iSPA-tech/ispa-element/blob/main/packages/blade/docs/csp.md) has the whole table.

If you stay with the usual build, the policy needs `'unsafe-eval'` in `script-src`. A project in which Livewire starts Alpine was not tried with this build.

In Laravel, a middleware writes the policy. Create `app/Http/Middleware/ContentSecurityPolicy.php`:

```php
<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Vite;
use Symfony\Component\HttpFoundation\Response;

class ContentSecurityPolicy
{
    public function handle(Request $request, Closure $next): Response
    {
        $nonce = Vite::useCspNonce();
        $response = $next($request);

        $response->headers->set('Content-Security-Policy', implode('; ', [
            "default-src 'self'",
            "script-src 'self' 'nonce-{$nonce}'",
            "style-src 'self' 'nonce-{$nonce}'",
            "style-src-attr 'unsafe-inline'",
            "img-src 'self' data:",
        ]));

        return $response;
    }
}
```

Add it in `bootstrap/app.php`, inside `withMiddleware`:

```php
$middleware->web(append: [\App\Http\Middleware\ContentSecurityPolicy::class]);
```

If your layout has the theme head, give it the nonce. Without it the stored theme comes only after the page is drawn, or never:

```blade
<x-ispa::theme-head :nonce="Vite::cspNonce()" />
```

`<x-ispa::strings />` needs no nonce, because it holds data and no script. Add the hosts that your pages use, such as one for fonts. This policy is for the built files: `npm run dev` loads from another address.

**Your own `onclick` attributes stop working** under this policy, because a nonce does not cover them. In Laravel Breeze this is the link "Log Out", which then ends on an error page. In `resources/views/layouts/navigation.blade.php`, replace its `onclick="…"` in both places:

```blade
x-on:click.prevent="$el.closest('form').submit()"
```

### Style attributes

**You see,** without `style-src-attr 'unsafe-inline'`: a Blade dialog that is only as wide as its text, 171 px in place of 400 px. In plain HTML, progress bars, selects and stars with a wrong size.

**The cause:** the markup has a `style` attribute for sizes that you choose, and the policy blocks it. A style that a script sets later is allowed, which is why Vue and React in the browser need nothing. Pages of Vue and React from a server had such attributes too. In the test they looked the same after the script had started.

A `style` attribute runs no script, so this is a much smaller opening than `'unsafe-inline'` for scripts.

## Pages drawn on a server

**Blade** draws each component finished. The page can be read before Alpine starts.

**Next.js.** A page of the App Router with buttons, fields, a select, a table and a dialog was built with Next.js 16. The HTML of the server had the components, and the browser took it over without a message. Components with functions need `'use client'`, see [Next.js](/getting-started/react#next-js).

**Vue.** From 2026.12.27 the components can be drawn with `renderToString`.

- **You see:** `Hydration completed but contains mismatches`, when the page has a dialog.
- **The cause:** a dialog is drawn into `<body>`, and Vue gives this part separately.
- **Do this:** write it into the page, before `</body>`:

```js
import { createSSRApp } from 'vue'
import { renderToString } from 'vue/server-renderer'
import App from './App.vue'

export async function render() {
  const context = {}
  const html = await renderToString(createSSRApp(App), context)

  return `<!doctype html><html lang="en"><body><div id="app">${html}</div>${context.teleports?.body ?? ''}</body></html>`
}
```

Add your stylesheet and your script as before. With an older version, or with a package that still says `document is not defined`, upgrade first.

## Over the end of the year

**You see:** `npm update` or `composer update` finds nothing new in January.

**The cause:** the first number of a version is the year. The range `^2026.12.28` takes no version of 2027.

**Do this:** write exact numbers, and change all iSPA Element packages together, after reading [Upgrading](/guides/upgrading#a-caret-range-stops-at-the-end-of-the-year).

## Known limits

**There is no solution for these:**

- Vue and Blade do not work with Tailwind CSS 3, and not on one page with Bootstrap.
- Blade needs `style-src-attr 'unsafe-inline'` in a Content Security Policy, also with `@alpinejs/csp`.

**These were not tested:**

- Firefox and Safari. All results of this page come from Chromium.
- Nuxt, SvelteKit, and pages that a server sends in parts (streaming).
- Svelte and Astro beside other CSS and under a policy. Their CSS has the same form as that of React and plain HTML.
- The nonce of Next.js. The test allowed inline scripts with `'unsafe-inline'`.
- Components that load something from outside, such as a video or a map, under a policy. They need its address in `frame-src` or `img-src`.
- `@tailwindcss/forms` with the Vue package.
- The dark mode of Bootstrap (`data-bs-theme`) together with `data-theme`.

## Next steps

- [Add it to an existing Laravel project](/guides/existing-laravel): the whole way, with a table, a form and a dialog.
- [A project with its own CSS](/getting-started/packages#a-project-with-its-own-css): the wrapper for a project without Tailwind.
- [Theming](/guides/theming): your colours, light and dark.
- [Troubleshooting](/guides/troubleshooting): other faults, by what you see.
