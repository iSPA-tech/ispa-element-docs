---
title: Expressive layer
description: Opt in to richer motion and depth with data-motion and data-look on the web, and with one option in React Native and Flutter.
---

By default the components are calm: short transitions and flat surfaces, suited to a data-dense admin. The expressive layer adds considered motion and depth on top. It is opt-in, and it is the same switch in every web package. [React Native and Flutter](#react-native-and-flutter) have the motion part. With the switches off, every component renders exactly as before.

## The two switches

| Attribute | Value | What it turns on |
| --- | --- | --- |
| `data-motion` | `expressive` | The motion part: longer durations, a spring curve for selection, and animations when something is pressed or appears. |
| `data-look` | `expressive` | The depth part: glass panels and soft shadows. |

Put them on `<html>`, or on any ancestor to limit the layer to one area:

```html
<html data-motion="expressive" data-look="expressive">
```

On an ancestor there is one limit. The Vue and React packages draw the panels that open over the page at the end of `<body>`, outside that element, so those panels stay calm.

The two are independent. You can take the motion and leave the depth, or the other way round. Without the attributes, `:root` carries the calm values and no extra class applies.

## What changes

| Component | Motion | Depth |
| --- | --- | --- |
| button | Presses to `scale-[.97]` over 120ms, lifts 1px on hover. | Soft shadow on the filled variants, a stronger one on hover. |
| card | Lifts 2px on hover. | Soft shadow, and a radius of 12px. |
| input, textarea | The focus ring grows in. | |
| select, dropdown, popover, popconfirm, date picker | The panel fades in and grows from its anchor. | Glass panel, larger shadow. |
| tooltip | Fades in and grows from its anchor. | |
| modal, drawer | The modal fades in and grows with a spring; the drawer slides in from its edge. | |
| confirm | Fades in and grows with a spring. | Glass panel. |
| notification, toast | Slide in over 280ms. | Glass card. |
| tabs | One line slides under the chosen tab. | |
| segmented, switch, radio | The mark of the chosen value moves with a spring. | |
| checkbox | The check mark draws in. | |
| table | The tint of a row fades, the sort caret turns. In Vue and Blade, skeleton rows take the place of the spinner. | |
| stat tile | The number counts up once when it comes into view, except in HTML and Astro. | |
| empty | Fades in and grows. | |

Panels and dialogs do not animate when they close. They are gone at once.

These are the most used ones. A component that reacts to the layer describes it in an Expressive section of its guide on its component page.

## React Native and Flutter

A phone app has the motion part of the layer, without the glass and the shadows. The movements take longer, and a selection springs. Turn it on in the theme:

```tsx
<IspaProvider theme={{ expressive: true }}>
```

```dart
IspaTheme(
  light: IspaThemeData.light(motion: IspaMotion.expressive),
  dark: IspaThemeData.dark(motion: IspaMotion.expressive),
  child: child,
)
```

The rest of this page is about the web packages.

## Rules the layer keeps

- **Nothing slow on frequent actions.** No animation over 300ms on anything an operator triggers many times, such as menus, selects, table rows and tabs.
- **No layout shift.** Movement uses `opacity`, `translate`, `scale` and `rotate`. A field, a row or a card can also fade its colour or its shadow. Nothing in the layer animates `width`, `height`, `top` or `left`.
- **Reduced motion wins.** Under `prefers-reduced-motion: reduce` the motion part does not apply, and what still animates ends at once. See [Accessibility and motion](/guides/accessibility).
- **Off means unchanged.** Every class added for the layer sits behind a variant that applies only with its switch. A parity test in the project checks that nothing leaks out.

## Try it

On the component pages, the examples of the web packages have an Expressive toggle above the preview. It reloads the example with `motion=expressive&look=expressive`, so you can compare the two presets on the same markup.

## Tokens

| Token | What it sets |
| --- | --- |
| `--shadow-soft`, `--shadow-lift` | The shadow of a button or a card, and the larger one on hover and under a panel |
| `--color-glass`, `--color-glass-line` | The surface and the edge of a glass panel |
| `--transition-duration-fast`, `--transition-duration-base`, `--transition-duration-slow` | The durations |
| `--ease-selection` | The curve of a selection. The layer sets it to a spring. |

To tune the layer for a site, set the colours of the glass on `:root`, with their dark values on `.dark`. The durations and the curve have values of their own while the layer is on, so set them on the attribute, after the import:

```css
:root {
  --color-glass: rgb(255 255 255 / 0.8);
}

.dark,
[data-theme="dark"] {
  --color-glass: rgb(30 41 59 / 0.8);
}

[data-motion="expressive"] {
  --transition-duration-base: 200ms;
}
```

The two shadows can change only in a project with Tailwind CSS, in `@theme`. The compiled CSS holds their values, not their names.
