---
summary: "Control de encendido y apagado con un tirador deslizante, texto de estado opcional y un título y una descripción opcionales a su lado."
keyboard:
  - "Cambia el estado"
reduced:
  - "Salta al otro lado"
  - "Cambia al instante"
  - "Cambia al instante"
---
# Switch

Un `button` nativo con `role="switch"`, así que Space y Enter cambian su estado y se omite cuando está deshabilitado.

## Valor

`v-model` contiene `valueOn` o `valueOff` (de forma predeterminada, `true` y `false`). El switch está encendido cuando el valor es igual a
`valueOn`.

Al montarse, un valor que no sea ninguno de los dos se normaliza: el switch emite `update:modelValue` con `valueOff`
una sola vez. Las páginas dependen de esto para convertir `null` o un valor inesperado en un "apagado" limpio.

Al cambiar de estado se emite `update:modelValue` con el valor nuevo, después `change` con el evento y el valor nuevo, y después
`toggle` con el valor nuevo y el evento.

Ejecuta un efecto secundario (un guardado, una petición) desde `toggle`, no desde `update:modelValue`: la normalización al montarse
también emite `update:modelValue`, y un listener puesto ahí se ejecutaría al abrir la página. Escucha `@toggle` en lugar de `@change`.

## En un formulario

Dentro de un elemento de formulario, cambiar el estado informa de un cambio y salir del switch informa de una pérdida del foco, así que el elemento ejecuta sus reglas. La normalización al
montarse no informa de nada.

En Blade, `name` convierte el switch en un campo de formulario: un input oculto envía `valueOn` o `valueOff` en ambos estados (`true` y `false` se envían como
`1` y `0`), Alpine lo mantiene sincronizado, `old()` lo vuelve a rellenar y el botón lleva `aria-invalid` y el id del mensaje. Siempre
envía un valor, así que no necesita el marcador `_ispa_fields[]`; un switch deshabilitado no envía nada. Con un `name`, el valor se compara con `valueOn`
como texto, de modo que el `1` de una columna de base de datos cuenta como encendido. Sin un `name` no envía nada y compara teniendo en cuenta el tipo, como en Vue.

## Texto

- `textOn` y `textOff` muestran, a continuación del switch, el estado. Si solo se indica `textOn`, se muestra en ambos estados.
  Al hacer clic en este texto cambia el estado del switch.
- `title` y `desc` son un encabezado y una línea de ayuda que van delante del switch; la fila se estira entonces a todo el ancho.
  `float="right"` permite que el texto ocupe el espacio libre, lo que empuja el switch hasta el borde opuesto.

## Nombre

El switch toma su nombre de `title` y del texto de estado; sin un `title`, de la etiqueta de su elemento de formulario y del texto de estado. `desc` lo describe. Si no hay ninguno de ellos, pasa `aria-label`:
los atributos `aria-*` van al botón, y todos los demás atributos, al elemento raíz.

## Colores

`colorOn` y `colorOff` reciben un tono: `default` y `secondary` son neutros (secondary es más oscuro); `primary`,
`success`, `warning`, `danger` e `info` usan su token. Un tono desconocido se renderiza como el valor predeterminado de la prop.

## Icono

`showIcon` pone una marca de verificación o una cruz en el tirador. `iconOn` e `iconOff` reciben una clase de fuente de iconos en lugar del
dibujo; se mantienen para las páginas de 0.x y están obsoletas.

## Tamaños

`small` es una pista delgada con el tirador superpuesto. `default` y `big` mantienen el tirador dentro de la pista.

## Sustituir 0.x

- `aria-pressed="false"` (fijo y erróneo) pasó a ser `role="switch"` con un `aria-checked` que se actualiza.
- El texto de estado se puede leer en ambos estados; la versión 0.x lo coloreaba con el color de la pista, que era casi invisible
  cuando estaba apagado.
- Los colores provienen de tokens. `violet` y `pink` han desaparecido; ninguna página los usaba.
- Un `valueOn` con valor `0` o `''` ahora funciona; la versión 0.x trataba un `valueOn` falsy como `true`.

## Estado de carga

`loading` muestra un pequeño anillo en el tirador, establece `aria-busy` y `aria-disabled`, y el estado del switch no se puede cambiar hasta que termina, ni siquiera con un reset de su formulario. Conserva el foco: no lleva el atributo `disabled`.

## Capa expresiva

Sin cambios: el tirador ya se mueve con efecto de rebote mediante `ease-selection`, que `data-motion="expressive"` establece en `ease-spring`.
