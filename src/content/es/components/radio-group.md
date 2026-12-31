---
summary: "Conjunto de radios o de segmentos de botón unidos que contiene el único valor elegido."
keyboard:
  - "Va al siguiente radio habilitado y lo elige"
  - "Va al radio habilitado anterior y lo elige"
  - "Entra en el grupo y sale de él: es una sola parada de tabulación"
  - "Elige el radio que tiene el foco"
---
# Radio group

`v-model` contiene el valor elegido y conserva su tipo: un número sigue siendo un número.

- `options`: valores, o `{ label, value, disabled }`. `optionType="button"` los renderiza como segmentos unidos.
- O bien coloca elementos `i-radio` o `i-radio-button` en el slot.
- `buttonStyle`: `outline` (predeterminado) colorea el borde y el texto del segmento elegido, `solid` lo rellena.
- `size` es la altura de los segmentos de botón, en la escala de los controles; `base` (32px) de forma predeterminada.
- `optionType="card"` renderiza cada opción como una tarjeta con borde que tiene un punto de radio, la etiqueta en negrita y la
  `description` debajo. Una opción puede llevar `description` y `extra`, un texto corto alineado a la derecha, como un precio.
  La tarjeta elegida tiene un anillo de color primario. Toda la tarjeta es la etiqueta, así que un clic en cualquier punto elige la opción; el radio interior es
  nativo, por lo que el teclado y los formularios se comportan como con los radios normales.
- `cols` es el número de columnas de tarjetas a partir de 640px. Por debajo de 640px, las tarjetas forman una sola columna. Solo se lee para las
  tarjetas.
- `change` lleva un evento cuyo `target.value` es el valor elegido.

## Teclado

El grupo es una sola parada de tabulación. Las teclas de flecha van al siguiente radio habilitado o al anterior y lo eligen, y en los extremos
dan la vuelta. Esto es lo que hacen los navegadores con los radios nativos; el grupo lo hace por sí mismo para que los segmentos de botón se comporten
igual.

Ponle nombre al grupo con `aria-label` o `aria-labelledby`.
