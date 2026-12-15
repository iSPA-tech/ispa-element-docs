---
title: Getting started with tokens only
description: Take the iSPA Element design tokens for Tailwind CSS 4 without any component.
---

`@ispa-tech/element-tokens` is CSS only. It gives Tailwind CSS 4 a set of semantic colours with light and dark values, status colours, chart colours and motion (curves, durations, a calm and an expressive preset). Use it alone when you build your own components but want the same design vocabulary.

## Use

```bash
npm install @ispa-tech/element-tokens
```

```css
@import "tailwindcss";
@import "@ispa-tech/element-tokens";
```

The utilities now exist: `bg-surface`, `text-ink-muted`, `border-border`, `bg-primary`, `text-success-ink`, `duration-base`, `ease-spring`, `animate-slide-in`.

## Optional files

| File | What it adds |
| --- | --- |
| `@ispa-tech/element-tokens/dark-variant.css` | A `dark:` variant that follows `.dark` and `[data-theme="dark"]`, for projects that have none of their own. |
| `@ispa-tech/element-tokens/system-dark.css` | Dark values under the operating system colour scheme, unless the page chooses light. |
| `@ispa-tech/element-tokens/admin.css` | The iSPA admin primitives: system font stacks, three slate-tinted shadows, and `neutral-*` as the slate ladder. |

## Names the package defines

`tokens.css` sets only names of its own. It sets no name of Tailwind's default theme, so a site that imports it keeps its fonts, shadows and colours. A test in the package enforces this.

| Group | Names |
| --- | --- |
| Brand ladder | `--color-brand-50` to `--color-brand-950` |
| Base ladder (slate values) | `--color-base-50` to `--color-base-950` |
| Surfaces and text | `--color-bg`, `--color-surface`, `--color-surface-hover`, `--color-surface-sunken`, `--color-border`, `--color-border-strong`, `--color-ink`, `--color-ink-muted`, `--color-ink-faint` |
| Brand roles | `--color-primary`, `--color-primary-hover`, `--color-primary-ink`, `--color-primary-soft`, `--color-on-primary`, `--color-focus` |
| Status | `--color-success`, `--color-warning`, `--color-danger`, `--color-info`, each with `-soft` and `-ink` |
| Charts | `--color-chart-1` to `--color-chart-5`, `--color-chart-other`, `--color-chart-grid`, `--color-chart-axis` |
| Curves | `--ease-standard`, `--ease-smooth`, `--ease-spring`, `--ease-selection` |
| Durations | `--transition-duration-instant`, `-fast`, `-base`, `-slow`, `-slower`, `-slowest` |
| Animations | `--animate-fade-in`, `--animate-slide-in`, `--animate-wiggle`, `--animate-shimmer` |

`admin.css` is the one file that sets Tailwind names: `--font-sans`, `--font-mono`, `--shadow-xs`, `--shadow-md`, `--shadow-lg` and `--color-neutral-50` to `--color-neutral-950`. Import it only where the page should look like the iSPA admin.

## Also in the file

- One focus rule: `:focus-visible` gets a 2px outline in `--color-focus`.
- A reduced-motion clamp: under `prefers-reduced-motion: reduce`, animations and transitions take 0.01ms.
- The expressive motion preset: `data-motion="expressive"` on `<html>` or any ancestor gives longer durations and a spring curve for selection.

Continue with [Theming](/guides/theming) to map your own palette.
