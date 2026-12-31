---
summary: "Una opción de un radio group, dibujada como un punto con una etiqueta."
keyboard:
  - "Elige el radio que tiene el foco"
reduced:
  - "Cambia de estado al instante"
---
# Radio

Un radio nativo con el aspecto de element. Úsalo dentro de un `i-radio-group`, que contiene el valor: queda elegido el radio cuyo
`value` es igual al valor del grupo. El slot es la etiqueta.

Fuera de un grupo, `checked` establece el estado y `change` (el evento nativo) avisa a la página de que se ha elegido.

`class` y `style` van a la etiqueta; todos los demás atributos van al radio nativo.

## Capa expresiva

Bajo `data-motion="expressive"`, el punto crece con `ease-spring` durante `duration-base` (240ms). Sin ese atributo no cambia nada.
