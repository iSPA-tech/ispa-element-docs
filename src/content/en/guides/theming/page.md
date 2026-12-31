---
title: Theming
description: Map a site palette to the iSPA Element semantic tokens, and switch between light and dark.
---

Components never use raw colours. They read CSS variables with semantic names, such as `--color-surface`, `--color-ink` and `--color-primary`. To theme a site, you set those names. The names and the values are the same in every web package. Where you set them depends on whether the project uses Tailwind CSS. React Native and Flutter have the same values in a [theme object](#react-native-and-flutter).

## Three layers

1. **Primitive.** The brand ladder (iSPA cyan), the base ladder (slate values) and the chart hues.
2. **Semantic.** Surfaces, text, lines, brand roles and status colours. This is the only layer that dark mode changes.
3. **Component.** Knobs for tiles, chips, cards, buttons and charts.

The primitives can stay as they are. Components read the semantic names.

## Map a site palette with Tailwind CSS

This is for the Vue and Blade packages, and for a project that takes the tokens alone. `@ispa-tech/element-tokens` defines the names inside a Tailwind 4 `@theme static` block. Set yours after the import:

```css
@import "tailwindcss";
@import "@ispa-tech/element-tokens";

@theme static {
  --color-primary: #1e3a8a;
  --color-bg: #f8f3e8;
  --color-ink: #2b3651;
}
```

Set the dark values below that, under `.dark, [data-theme="dark"]`:

```css
.dark,
[data-theme="dark"] {
  --color-primary: #93c5fd;
  --color-bg: #0f172a;
  --color-ink: #e2e8f0;
}
```

{% callout title="Check the contrast" type="warning" %}
The package defaults were checked at 4.5:1 for text and 3:1 for large text and non-text elements, in both themes. After you change a pair of tokens, check the new pair again. The faint text colour is already at the floor of 4.5:1 on the default surface.
{% /callout %}

## Map a site palette without Tailwind CSS

This is for the React, HTML, Astro and Svelte packages, for the compiled CSS, and for the Mendix widgets. Set the names in your own stylesheet:

```css
:root {
  --color-primary: #1e3a8a;
  --color-primary-hover: #172554;
  --color-primary-ink: #1e3a8a;
}

.dark,
[data-theme="dark"] {
  --color-primary: #1d4ed8;
  --color-primary-hover: #1e40af;
  --color-primary-ink: #93c5fd;
}
```

- Your values win whether your stylesheet comes before or after that of the package.
- Keep the dark block below the first one. A colour that you set on `:root` alone stays the same in dark mode.
- `--color-primary` is the fill of a button, with `--color-on-primary` for its text. `--color-primary-ink` is the text in the brand colour, such as a link.

To change the colours of one part of a page, set the names on a class or an attribute of the element around it. The panels of the React package keep the colours of the page, for the reason given under [Dark mode](#dark-mode).

The stylesheets do not colour the page itself. Take the same names for it, so that it changes with the components:

```css
body {
  background: var(--color-bg);
  color: var(--color-ink);
}
```

A Shopify block does not read these names from the theme. The merchant chooses its scheme and its accent colour in the settings of the block.

## React Native and Flutter

There are no CSS variables in a phone app. You give the primary colour once, and the package makes the text on it, the text in the colour and its soft fill, each with enough contrast on the default surfaces. When you change the surfaces as well, check the pairs again.

In React Native:

```tsx
<IspaProvider theme={{ primary: '#1e3a8a', light: { bg: '#f8f3e8' }, dark: { bg: '#0f172a' } }}>
```

In Flutter:

```dart
IspaTheme(
  light: IspaThemeData.light(primary: const Color(0xFF1E3A8A)),
  dark: IspaThemeData.dark(primary: const Color(0xFF93C5FD)),
  child: child,
)
```

The colours have the names of the table below, without `--color-` and written together: `--color-surface-sunken` is `surfaceSunken`. The guides for [React Native](/getting-started/react-native) and [Flutter](/getting-started/flutter) list the other options, such as the font and the corners.

## Roles

| Role | Tokens |
| --- | --- |
| Page background | `--color-bg` |
| Surfaces | `--color-surface`, `--color-surface-hover`, `--color-surface-sunken` |
| Text | `--color-ink`, `--color-ink-muted`, `--color-ink-faint` |
| Lines | `--color-border`, `--color-border-strong` |
| Brand action | `--color-primary`, `--color-primary-hover`, `--color-primary-soft` |
| Brand text | `--color-primary-ink` (primary coloured text on surfaces) |
| Text on a brand fill | `--color-on-primary` |
| Focus ring | `--color-focus` |
| Status | `--color-success`, `--color-warning`, `--color-danger`, `--color-info`, each with `-soft` and `-ink` |

With Tailwind CSS, use them as utilities: `bg-surface`, `text-ink-muted`, `border-border`, `bg-primary text-on-primary`.

## Dark mode

In a phone app the components follow the setting of the phone. This section is about the web packages.

Put `class="dark"` or `data-theme="dark"` on `<html>`, or on an element around the components. The dark values override the semantic variables only, so components carry no `dark:` prefixes. The theme switch of the packages sets `data-theme`; a test or a style of yours should look for that attribute.

On an element around the components, think of what opens over the page. The Vue and React packages draw a modal, a drawer, a popover, a tooltip, a popconfirm and a calendar at the end of `<body>`, outside that element. In Vue the list of a select and a dropdown stand there too. They all keep the theme of the page, so a whole page that is dark needs the class on `<html>`.

The components do not turn dark because the operating system is dark, since an application may have a theme of its own. To follow the system, run this script in the `<head>`, before the content of the page:

```html
<script>
  const system = matchMedia('(prefers-color-scheme: dark)')
  const follow = () => {
    document.documentElement.dataset.theme = system.matches ? 'dark' : 'light'
  }
  follow()
  system.addEventListener('change', follow)
</script>
```

In Astro, write `<script is:inline>`, so that the script stays where it is. In SvelteKit, put it in `src/app.html`. In Next.js, put its text in `<script dangerouslySetInnerHTML>` in the root layout, and add `suppressHydrationWarning` to `<html>`, because the script changes that element before React starts.

With Tailwind CSS there are two more files:

- **Without a script.** Import `@ispa-tech/element-tokens/system-dark.css` to get the dark values under `prefers-color-scheme: dark`, unless the page chooses light with `.light` or `data-theme="light"`.
- **The `dark:` variant.** The package does not declare a `dark:` variant, so it never changes the meaning of `dark:` in your project. If your project has none, import `@ispa-tech/element-tokens/dark-variant.css`.

**Other tabs.** Since 2026.12.25, a choice made with a theme switch is also shown in the other open tabs of the site. Only a page with a theme switch, or one that called `watchTheme` of `@ispa-tech/element-core`, follows another tab.

## Tailwind names

`tokens.css` sets no name from Tailwind's default theme, so your fonts, shadows and colours stay as they are. The admin look (system font stacks, slate shadows, the slate `neutral-*` ladder) is in `admin.css`. Import it only where the page should look like the iSPA admin.

## Motion

Durations and curves are tokens too: `--transition-duration-fast`, `--transition-duration-base`, `--transition-duration-slow`, `--ease-standard`, `--ease-smooth` and `--ease-spring`. With Tailwind CSS they are also utilities, such as `duration-fast` and `ease-smooth`. A preset chooses the values with `data-motion`. See [Expressive layer](/guides/expressive).
