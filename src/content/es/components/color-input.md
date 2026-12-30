---
summary: "Campo de color con una muestra de color nativa, un cuadro de texto hexadecimal, muestras predefinidas opcionales y una comprobación opcional del contraste con un fondo."
keyboard:
  - "En el cuadro hexadecimal: toma el color escrito cuando es válido; si no, muestra el error"
  - "Se mueve de la muestra al cuadro hexadecimal y a los ajustes predefinidos (una sola parada de tabulación para todo el grupo de ajustes predefinidos)"
  - "En los ajustes predefinidos: se mueve al siguiente o al anterior y lo elige"
  - "En los ajustes predefinidos: elige el primero o el último"
  - "En un ajuste predefinido: lo elige"
reduced:
  - "Cambia de estado al instante"
  - "Cambia de estado al instante"
---
# Color input

Para un ajuste que es un color: un color de marca, un color de menú, un color de categoría. Un solo valor, guardado como `#rrggbb`.

## Valor

- `v-model` contiene el color como `#rrggbb` en minúsculas, o una cadena vacía cuando no hay color.
- El cuadro hexadecimal lee lo que escribe la gente: `#ABC`, `abc` y ` #AbCdEf ` se convierten en `#aabbcc` y `#abcdef`. El texto se lee al perder el foco
  y con Enter, no con cada tecla, así que un color a medio escribir nunca hace parpadear el valor.
- Cualquier otra cosa conserva el último valor válido, pone `aria-invalid="true"` en el cuadro y muestra debajo "Enter a color like
  #1a2b3c". El texto escrito se queda en el cuadro para que se pueda corregir. Un cuadro vacío no es un error: borra el color.
- Vue: un formulario que se envía mientras el cuadro contiene un texto que no es el valor lee primero ese texto. Un color se envía; cualquier otra cosa
  rechaza el envío y `validate()`, con el mensaje debajo del cuadro, así que el color anterior nunca se envía en su lugar. Blade envía
  el texto tal como está, para que lo juzgue el servidor.
- Vue: un texto rechazado detiene el envío también en una parte oculta de la página, como lo hace un control no válido del navegador. En un
  `<fieldset>` que la página deshabilita no interviene. Un restablecimiento del formulario devuelve el cuadro al valor que proporciona la página.
- `update:modelValue` y `change` se disparan cuando se elige la muestra, cuando se elige un ajuste predefinido y cuando el hexadecimal escrito es válido.
  La muestra nativa también emite `update:modelValue` mientras se arrastra en el selector; `change` espera a que el selector se cierre.
  Con un valor vacío, la muestra aparece en negro; confirmar el negro en el selector establece `#000000`.
- `name` es el nombre del cuadro hexadecimal, así que un formulario normal envía el valor. La muestra y los ajustes predefinidos no se envían.
- `status="error"` (o un elemento de formulario en estado de error) dibuja el cuadro con el color de peligro. El mensaje de valor no válido se muestra
  junto con el estado, no en su lugar.

## Partes

- La muestra es un input de color nativo con forma de cuadrado, con la etiqueta "Choose a color". Abre el selector del sistema.
- El cuadro hexadecimal tiene `autocomplete="off"` y `spellcheck="false"`. No tiene `maxlength`, que cortaría un ` #AbCdEf ` pegado antes de que se lea.
- `presets` es una lista de colores hexadecimales. Cada uno es un radio dentro de un grupo de radios llamado "Preset colors". El ajuste predefinido que es igual al
  valor muestra un anillo y una marca de verificación, así que el estado nunca depende solo del color. La marca de verificación es negra o blanca,
  la que se lea mejor sobre ese color. Un ajuste predefinido que no es un color hexadecimal se omite.
- `contrastWith` es un color de fondo. Cuando es válido y el valor es válido, una línea debajo del campo indica la relación de contraste WCAG 2.x
  del valor sobre ese fondo y si cumple el nivel AA para texto normal (4.5:1), por ejemplo
  "Contrast 8.88:1 · Passes AA". La línea tiene un icono y palabras, así que nunca depende solo del color, y es una región dinámica (live region)
  de tipo polite, así que un lector de pantalla anuncia sus cambios. La relación se redondea hacia abajo a 2 decimales, y si cumple o no se determina a partir
  de ese número, así que un color que queda justo por debajo de un umbral (4.499:1) muestra 4.49:1 y no cumple.
- Los tamaños siguen las alturas de los controles: `xs` 24px, `sm` 28px, `base` 32px, `md` 36px, `lg` 40px. Un tamaño desconocido es `base`.

## Sin script (Blade)

El cuadro hexadecimal por sí solo envía su valor. La muestra, los ajustes predefinidos, la línea de contraste en vivo y el mensaje de error los conecta Alpine
(`ispaColorInput`); el primer renderizado ya muestra la línea de contraste y el ajuste predefinido marcado. La raíz lanza el evento del DOM
`ispa-color-change` con `detail.value`, en cada paso mientras se arrastra en el selector; el cuadro hexadecimal recibe un único `change` nativo cuando el selector se cierra.

## Capa expresiva

Bajo `data-motion="expressive"`, el anillo del cuadro y el de los ajustes predefinidos crecen durante 150ms.
