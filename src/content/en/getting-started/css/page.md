---
title: Compiled CSS
description: Take the styles of the components as plain CSS files with BEM class names, for markup of your own.
---

`@ispa-tech/element-css` holds the styles of the components as plain CSS, with class names that say what they are. The packages for React, Astro, Svelte and plain HTML use these files. Take them alone when a platform of your own writes the markup, such as a template engine or another framework.

The page needs no Tailwind CSS and no CSS reset. For the behavior as well, such as a calendar or a dialog that closes on a press beside it, use the [plain HTML package](/getting-started/html). It has the same classes.

## Use

```bash
npm install @ispa-tech/element-css
```

```css
@import "@ispa-tech/element-css/tokens.css";
@import "@ispa-tech/element-css/badge.css";
```

```html
<span class="ispa-badge ispa-badge--success ispa-badge--md">Paid</span>
```

| File | What it holds |
| --- | --- |
| `tokens.css` | The variables: colours with light and dark values, curves and durations. Load it once per page. |
| `badge.css`, `card.css` and so on | The styles of one component, and nothing outside its class |
| `all.css` | The tokens and every component in one file |

A page that already has the tokens from `@ispa-tech/element-tokens` does not need `tokens.css`.

## Class names

| Class | Meaning |
| --- | --- |
| `.ispa-badge` | The component |
| `.ispa-badge__dot` | A part of it |
| `.ispa-badge--success` | One value of a choice, such as the variant or the size |
| `.ispa-badge--dot` | Something that is on |

Write one class for each choice. A badge with `ispa-badge` alone has neither a colour nor a size, because each of the two is a class of its own. A part that a choice changes needs the class as well, such as `ispa-input__field--base` for the field of an input in the size `base`.

## On a page with styles of its own

- The files change nothing outside the classes that start with `ispa-`.
- Sizes are in `px`, so they do not change with the font size of `<html>`.
- A button, a field or a heading inside a component takes off the styles of your theme first.
- Animations stop for people who asked their system for less motion.

Colours and dark mode are in [Theming](/guides/theming).
