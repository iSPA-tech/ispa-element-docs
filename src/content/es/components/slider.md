---
summary: "Control deslizante sobre un riel que elige un número entre un mínimo y un máximo, con el puntero o con el teclado."
keyboard:
  - "Un paso más"
  - "Un paso menos"
  - "Una décima parte del rango más o menos, nunca menos de un paso"
  - "El mínimo y el máximo"
reduced:
  - "Cambia al instante"
---
# Slider

Un slider para un solo valor. El control deslizante es el slider: recibe el foco, lleva `aria-valuenow` y recibe
el `aria-label` o el `aria-labelledby` de la página.

- Una pulsación en el riel lleva el control hasta ese punto e inicia un arrastre; el puntero puede salir del riel mientras arrastra.
- `update:modelValue` y `change` se emiten con cada valor nuevo. `afterChange` se emite una vez cuando se suelta el puntero, y con
  cada pulsación de tecla.
- Los valores se ajustan a `step`, contado desde `min`; `max` siempre se permite. Desde un `max` que no coincide con un paso, una flecha va al
  paso inferior más cercano. Un valor fuera de `min` y `max` se muestra en el extremo más cercano.
- Una burbuja con el valor se muestra encima del control mientras el puntero está sobre el slider, cuando este tiene el foco desde el teclado
  o cuando se arrastra.
- `range`, `marks`, `dots` y los sliders verticales no se admiten.

## Capa expresiva

Con el atributo opcional de la capa expresiva, el control crece un poco mientras se arrastra; sin él no cambia nada.
