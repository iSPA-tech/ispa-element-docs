---
title: Primeros pasos solo con los tokens
description: Usa los tokens de diseño de iSPA Element para Tailwind CSS 4 sin ningún componente.
---

`@ispa-tech/element-tokens` contiene solo CSS. Aporta a Tailwind CSS 4 un conjunto de colores semánticos con valores claros y oscuros, colores de estado, colores para gráficos y movimiento (curvas, duraciones y un ajuste predefinido sereno y otro expresivo). Úsalo por sí solo cuando construyas tus propios componentes pero quieras el mismo vocabulario de diseño.

## Uso

```bash
npm install @ispa-tech/element-tokens
```

```css
@import "tailwindcss";
@import "@ispa-tech/element-tokens";
```

Ahora existen estas utilidades: `bg-surface`, `text-ink-muted`, `border-border`, `bg-primary`, `text-success-ink`, `duration-base`, `ease-spring`, `animate-slide-in`.

## Archivos opcionales

| Archivo | Qué añade |
| --- | --- |
| `@ispa-tech/element-tokens/dark-variant.css` | Una variante `dark:` que sigue a `.dark` y `[data-theme="dark"]`, para proyectos que no tienen una propia. |
| `@ispa-tech/element-tokens/system-dark.css` | Valores oscuros según el esquema de color del sistema operativo, salvo que la página elija el claro. |
| `@ispa-tech/element-tokens/admin.css` | Las primitivas del panel de administración de iSPA: pilas de fuentes del sistema, tres sombras con un matiz slate y `neutral-*` como la escala slate. |

## Nombres que define el paquete

`tokens.css` establece únicamente nombres propios. No establece ningún nombre del tema predeterminado de Tailwind, así que un sitio que lo importe conserva sus fuentes, sombras y colores. Una prueba del paquete lo garantiza.

| Grupo | Nombres |
| --- | --- |
| Escala de marca | De `--color-brand-50` a `--color-brand-950` |
| Escala base (valores slate) | De `--color-base-50` a `--color-base-950` |
| Superficies y texto | `--color-bg`, `--color-surface`, `--color-surface-hover`, `--color-surface-sunken`, `--color-border`, `--color-border-strong`, `--color-ink`, `--color-ink-muted`, `--color-ink-faint` |
| Roles de marca | `--color-primary`, `--color-primary-hover`, `--color-primary-ink`, `--color-primary-soft`, `--color-on-primary`, `--color-focus` |
| Estado | `--color-success`, `--color-warning`, `--color-danger`, `--color-info`, cada uno con `-soft` e `-ink` |
| Gráficos | De `--color-chart-1` a `--color-chart-5`, `--color-chart-other`, `--color-chart-grid`, `--color-chart-axis` |
| Curvas | `--ease-standard`, `--ease-smooth`, `--ease-spring`, `--ease-selection` |
| Duraciones | `--transition-duration-instant`, `-fast`, `-base`, `-slow`, `-slower`, `-slowest` |
| Animaciones | `--animate-fade-in`, `--animate-slide-in`, `--animate-wiggle`, `--animate-shimmer` |

`admin.css` es el único archivo que establece nombres de Tailwind: `--font-sans`, `--font-mono`, `--shadow-xs`, `--shadow-md`, `--shadow-lg` y de `--color-neutral-50` a `--color-neutral-950`. Impórtalo solo donde la página deba tener el aspecto del panel de administración de iSPA.

## Además, el archivo incluye

- Una regla de foco: `:focus-visible` recibe un contorno de 2px en `--color-focus`.
- Un límite para el movimiento reducido: bajo `prefers-reduced-motion: reduce`, las animaciones y las transiciones duran 0.01ms.
- El ajuste predefinido de movimiento expresivo: `data-motion="expressive"` en `<html>` o en cualquier elemento antecesor da duraciones más largas y una curva de rebote para la selección.

Continúa con [Temas](/guides/theming) para asignar tu propia paleta.
