---
title: Expressive layer
description: Opt in to richer motion and depth with data-motion and data-look, in Vue and in Blade.
---

By default the components are calm: short transitions and flat surfaces, suited to a data-dense admin. The expressive layer adds considered motion and depth on top. It is opt-in, it is the same switch in Vue and in Blade, and with the switches off every component renders exactly as before.

## The two switches

| Attribute | Value | What it turns on |
| --- | --- | --- |
| `data-motion` | `expressive` | The motion part: longer durations, a spring curve for selection, and press, enter and exit animations. |
| `data-look` | `expressive` | The depth part: glass panels, soft shadows, a lift on hover. |

Put them on `<html>`, or on any ancestor to limit the layer to one area:

```html
<html data-motion="expressive" data-look="expressive">
```

The two are independent. You can take the motion and leave the depth, or the other way round. Without the attributes, `:root` carries the calm values and no extra class applies.

## What changes

| Component | Motion | Depth |
| --- | --- | --- |
| button | Presses to `scale-[.97]` over 120ms, lifts 1px on hover. | Soft shadow on solid variants, a stronger one on hover. |
| input, textarea | The focus ring grows in. | Inset shade on focus. |
| select, dropdown, popover, tooltip | The panel slides 4px and scales from its anchor. | Glass panel, larger shadow. |
| modal, drawer | The modal scales and fades in with a spring; the drawer slides in. | Panel shadow. |
| tabs, segmented | The active indicator slides between tabs. | |
| switch, checkbox, radio | A spring knob, a check mark that draws in. | |
| table | Row hover tint, sort caret rotation, skeleton rows while loading. | |
| notification, toast, confirm | Slide in from the edge with a spring. | Glass card. |
| card, stat tile, empty | Hover lift; numbers count up once on enter. | Soft shadow. |

A component that reacts to the layer describes it in an Expressive section of its guide on its component page.

## Rules the layer keeps

- **Nothing slow on frequent actions.** No animation over 300ms on anything an operator triggers many times, such as menus, selects, table rows and tabs.
- **Cheap properties only.** Only `opacity`, `translate`, `scale` and `rotate` animate, never `width`, `height`, `top` or `left`, so the layer does not hurt interaction latency or cause layout shift.
- **Reduced motion wins.** Under `prefers-reduced-motion: reduce` every duration is clamped to 0. See [Accessibility and motion](/guides/accessibility).
- **Off means unchanged.** Every class added for the layer sits behind a variant that applies only with its switch. A parity test in the project checks that nothing leaks out.

## Try it

Every example on the component pages has an Expressive toggle above the preview. It reloads the example with `motion=expressive&look=expressive`, so you can compare the two presets on the same markup.

## Tokens

The depth part uses these tokens: `--shadow-soft`, `--shadow-lift`, `--color-glass`, `--color-glass-line`, `--color-shade`, `--color-shade-strong`. The motion part uses the duration tokens and `--ease-selection`, which the expressive preset maps to a spring. Override them in your own `@theme` to tune the layer for a site.
