---
title: Theming
description: Map a site palette to the iSPA Element semantic tokens, and switch between light and dark.
---

Components never use raw colours. They read semantic names such as `--color-surface`, `--color-ink` and `--color-primary`, which `@ispa-tech/element-tokens` defines inside a Tailwind 4 `@theme static` block. To theme a site, you set those names after the import.

## Three layers

1. **Primitive.** The brand ladder (iSPA cyan), the base ladder (slate values) and the chart hues.
2. **Semantic.** Surfaces, text, lines, brand roles and status colours. This is the only layer that dark mode changes.
3. **Component.** Knobs for tiles, chips, cards, buttons and charts.

The primitives can stay as they are. Components read the semantic names.

## Map a site palette

```css
@import "tailwindcss";
@import "@ispa-tech/element-tokens";

@theme static {
  --color-primary: #1e3a8a;
  --color-bg: #f8f3e8;
  --color-ink: #2b3651;
}
```

Set the dark values under `.dark, [data-theme="dark"]`:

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

Use them as Tailwind utilities: `bg-surface`, `text-ink-muted`, `border-border`, `bg-primary text-on-primary`.

## Dark mode

Dark values are written with plain selectors: `.dark` and `[data-theme="dark"]`. Dark values override the semantic variables only, so components carry no `dark:` prefixes.

- **Class or attribute.** Put `class="dark"` or `data-theme="dark"` on `<html>`. This is the default, because an application that applies its own theme must not turn dark because of the operating system.
- **Follow the system.** Import `@ispa-tech/element-tokens/system-dark.css` to get the dark values under `prefers-color-scheme: dark`, unless the page chooses light with `.light` or `data-theme="light"`.
- **The `dark:` variant.** The package does not declare a `dark:` variant, so it never changes the meaning of `dark:` in your project. If your project has none, import `@ispa-tech/element-tokens/dark-variant.css`.

## Tailwind names

`tokens.css` sets no name from Tailwind's default theme, so your fonts, shadows and colours stay as they are. The admin look (system font stacks, slate shadows, the slate `neutral-*` ladder) is in `admin.css`. Import it only where the page should look like the iSPA admin.

## Motion

Durations and curves are tokens too: `duration-fast`, `duration-base`, `duration-slow`, `ease-standard`, `ease-smooth`, `ease-spring`. A preset chooses the values with `data-motion`. See [Expressive layer](/guides/expressive).
