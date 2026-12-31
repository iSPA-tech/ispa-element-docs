---
summary: "Campo de texto de varias líneas que puede crecer con su texto y mostrar un recuento de caracteres."
keyboard:
  - "Añade una línea y emite pressEnter"
reduced:
  - "Cambia de estado al instante"
---
# Textarea

Un campo de texto para varias líneas. `v-model` contiene su texto.

- `rows` fija la altura. La persona puede arrastrar la esquina para cambiar su tamaño.
- `autoSize` hace que, en su lugar, crezca con el texto: `true`, o `{ minRows, maxRows }` para limitarlo. Por encima de
  `maxRows`, el texto se desplaza dentro del campo. El control de la esquina desaparece, porque la altura sigue al texto.
- `showCount` muestra debajo del campo el número de caracteres, y el límite cuando hay `maxlength`. Los caracteres se
  cuentan como los cuenta una persona.
- `change` e `input` llevan el evento nativo en cada pulsación de tecla. No se
  emite nada mientras un método de entrada está componiendo, y un renderizado en ese momento conserva el texto que se está componiendo. Un campo que pierde el foco en
  medio de una palabra emite el texto tal como está.
  Limitación en Vue: un envío en medio de una composición con el foco todavía en el campo, como con `requestSubmit()` en un script, envía el texto anterior a ella.

Una fila mide 22px y la caja añade 10px, así que una fila es tan alta como un control `base` (32px).

En un formulario, informa de los cambios y de la pérdida del foco al elemento de formulario mediante la opción `formField` del plugin, como `i-input`.
El mensaje que muestra el elemento de formulario describe el textarea nativo (`aria-describedby`).
`class` y `style` van a la raíz; todos los demás atributos van al textarea nativo.

## Capa expresiva

Bajo `data-motion="expressive"`, el contorno de foco crece desde 0 durante `duration-fast` (150ms) en lugar de aparecer de golpe. Sin ese atributo no cambia nada.
