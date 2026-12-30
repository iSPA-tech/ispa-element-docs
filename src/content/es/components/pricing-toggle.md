---
summary: "Selector de planes con un conmutador de facturación mensual o anual, precios que ruedan como un odómetro y la lista de características del plan elegido."
keyboard:
  - "En el conmutador de facturación o en la lista de planes, elige la opción siguiente y le da el foco"
  - "En el conmutador de facturación o en la lista de planes, elige la opción anterior y le da el foco"
  - "Pasa del conmutador de facturación al plan elegido y después a la acción"
reduced:
  - "Se sitúa al instante en el plan elegido"
  - "Muestra al instante las cifras finales"
  - "No se mueve"
  - "Aparece al instante"
---
# Pricing toggle

El primer componente expresivo. Está pensado para las páginas de un sitio: úsalo bajo `data-motion="expressive"`.

## Planes

`plans` es una lista de objetos:

| Campo | Significado |
|---|---|
| `name` | Nombre del plan |
| `hint` | Una línea bajo el nombre (opcional) |
| `monthly` | Precio por mes cuando se paga mensualmente |
| `yearly` | Precio por mes cuando se paga anualmente; la línea bajo el precio muestra doce veces este valor |
| `features` | Lista de textos cortos (opcional) |
| `recommended` | `true` muestra la etiqueta "Recommended" junto al nombre (opcional) |

`plan` es el índice del plan elegido y `cycle` es `monthly` o `yearly`. Los precios se formatean en la moneda `currency`
(ISO 4217) para la configuración regional activa; un precio entero no lleva decimales, y cualquier otro precio lleva dos. `yearlyNote` es una etiqueta corta junto al conmutador de facturación, por
ejemplo "2 months free"; si está vacía, se oculta. `name` es el nombre de los botones de radio de los planes en un formulario; si está vacío, se
genera uno.

## Comportamiento

- `plan` y `cycle` se pueden enlazar (`v-model:plan`, `v-model:cycle`) o dejar sin enlazar: en ese caso, el propio componente conserva la elección.
- El conmutador de facturación es un `segmented`. Los planes son botones de radio nativos, así que las teclas de flecha y los formularios funcionan sin
  script.
- La tarjeta de un plan muestra al instante su selección con un anillo. Un resalte suave se desliza hasta la tarjeta elegida. Adopta de inmediato la altura de la nueva tarjeta y representa el cambio con `scale` desde su borde superior, de modo que solo se animan `translate` y `scale`.
- Los precios son `count` en modo odómetro: al cambiar, solo ruedan las cifras que varían.
- La etiqueta junto al conmutador se balancea una vez cuando se elige la facturación anual.
- Cada plan tiene su propia lista de características; solo se muestra la lista del plan elegido. Las líneas entran una tras otra cuando
  cambia el plan, no cuando se carga la página.
- El slot `action` se sitúa debajo de las características. En Vue recibe `plan` (el objeto del plan elegido), `index` y
  `cycle`. En Blade está dentro del componente de Alpine, así que puede leer `selected`, `plan`, `cycle` y `yearly`.

## Eventos

`update:plan` y `update:cycle` llevan el nuevo valor. `change` lleva `{ plan, cycle }` después de que cambie cualquiera de los dos.
En Alpine, `change` se envía con el mismo detail, y `x-model` en la etiqueta del componente enlaza el índice del plan.

## Accesibilidad

Las listas de características están en una región dinámica (live region) de tipo polite, así que se anuncia un cambio de plan. Cada precio se lee como su valor final
formateado, nunca como columnas de cifras. El resalte es decorativo y está oculto para las tecnologías de asistencia.

## Movimiento reducido

Nada se desliza, rueda ni se balancea: cada parte muestra al instante su estado final.
