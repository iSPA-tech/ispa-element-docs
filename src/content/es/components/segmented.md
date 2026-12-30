---
summary: "Alterna entre dos y cinco opciones, con un indicador que se desliza hasta la elegida."
keyboard:
  - "Selecciona y enfoca la opción siguiente"
  - "Selecciona y enfoca la opción anterior"
  - "Selecciona y enfoca la primera opción"
  - "Selecciona y enfoca la última opción"
  - "Selecciona la opción que tiene el foco"
  - "Entra en el grupo por la opción seleccionada y después sale de él"
reduced:
  - "Se coloca al instante sobre la opción elegida"
  - "Cambia al instante"
---
# Segmented

Una única elección entre unas pocas opciones que están todas a la vista. Para más de cinco opciones, o para opciones con
textos largos, usa un select o una lista de radios.

## Opciones

```ts
{ label: string; value: string | number; disabled?: boolean }
```

De dos a cinco opciones; una compilación de desarrollo muestra una advertencia fuera de ese rango. Las etiquetas no se dividen en varias líneas. Cuando el grupo es más ancho
que su contenedor, se desplaza en horizontal dentro de sí mismo, de modo que la página nunca se desborda; el lado recortado se desvanece y la opción
elegida se desplaza hasta quedar a la vista.

## Tamaño

`size` puede ser `xs`, `sm`, `base` (predeterminado), `md` o `lg`: 24, 28, 32, 36 y 40px, las alturas de los demás controles. La
altura es el relleno de la pista (2px en `xs` y `sm`, 4px en los demás) más la opción. Un tamaño desconocido equivale a `base`.

## Valor

`v-model` contiene el `value` de la opción elegida. Al elegir se emite `update:modelValue` y después `change`, ambos con
el valor. Los valores se comparan como texto, así que la opción `2` y el modelo `'2'` coinciden (un valor procedente de la barra de direcciones o del marcado es
texto), y los eventos llevan el valor propio de la opción. Elegir la opción que ya está elegida no emite nada. Un valor que no coincide con ninguna opción no muestra
ningún indicador, y la primera opción habilitada ocupa la parada de tabulación.

## Teclado

El grupo es una sola parada de tabulación: Tab se detiene en la opción elegida. Las teclas de flecha mueven la elección y el foco a la vez
y dan la vuelta al llegar a un extremo; Home y End van a los extremos. Las opciones deshabilitadas se omiten; siguen visibles y están marcadas con
`aria-disabled`.

## Indicador

El indicador se mide, no se calcula: toma la posición y el ancho de la opción elegida, así que funciona con etiquetas de cualquier
longitud. Se vuelve a medir cuando el grupo cambia de tamaño (una traducción más larga, una fuente que se carga tarde, un
contenedor más estrecho). La primera colocación no tiene transición.

Un movimiento solo anima `translate` y `scale`: el indicador adopta el nuevo ancho al instante, pero con una escala que le devuelve el ancho anterior
desde su borde izquierdo, y la escala avanza hasta 1 (`moveIndicator` en core). En reposo la escala es 1.

La curva es el token `--ease-selection`: standard en el ajuste predefinido sereno y spring en el expresivo.

## Nombre

Da un nombre al grupo con `ariaLabel`, o con `aria-labelledby` cuando un encabezado visible lo nombre.

## Flutter

`ISegmented(block: true)` ocupa todo el ancho de su elemento padre, con la misma proporción para cada opción; cuando una etiqueta
no cabe, la fila se desplaza. Una opción admite un `icon` antes de su etiqueta.

## Capa expresiva

Sin cambios: el indicador ya se desliza, y `ease-selection` pasa a ser `ease-spring` bajo `data-motion="expressive"`.
