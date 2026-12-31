---
summary: "Un cuadro de búsqueda dentro de un diálogo que encuentra una página o una acción mientras escribes y la ejecuta con el teclado."
keyboard:
  - "Abre o cierra la paleta (el atajo definido en `hotkey`)"
  - "Mueve el resultado activo, saltando de un extremo al otro"
  - "Primer o último resultado"
  - "Ejecuta el resultado activo: emite select, cierra y va a su href"
  - "Cierra y devuelve el foco"
reduced:
  - "Aparece al instante"
---
# Command palette

Un diálogo con un cuadro de búsqueda. Al escribir se reduce una lista de páginas y acciones; las teclas de flecha permiten recorrerla y Enter
ejecuta el resultado activo.

- `items` son objetos `{ id, label, group?, hint?, icon?, href?, keywords? }`. Los resultados con `group` aparecen bajo el
  nombre de ese grupo, y los grupos siguen el orden en que aparecen por primera vez. Un resultado con `href` también se abre como enlace cuando se
  elige; todo resultado elegido emite `select` con el elemento. Con la opción `router` del plugin activada, un resultado cuyo `href` es una ruta de esta aplicación es un enlace del router.
  Las teclas que se pulsan mientras un método de entrada está componiendo se dejan en sus manos. Un `href` que ejecuta código (`javascript:`, `vbscript:`, `data:`)
  no se sigue.
- La búsqueda no distingue mayúsculas ni acentos, y trata `đ` como `d`, así que `dao` encuentra "Đào tạo". Todas las palabras que escribas deben coincidir.
  Orden: una etiqueta que empieza por la palabra, después una palabra dentro de la etiqueta, después cualquier parte de la etiqueta y después una palabra clave.
- `hotkey` (`mod+k` de forma predeterminada: Ctrl o Cmd más K) la abre y la cierra desde cualquier punto de la página. Una cadena vacía
  desactiva el atajo de teclado, y la página la abre con `modelValue` (Vue) o con la prop `open` y un botón. Un atajo
  sin tecla modificadora se ignora mientras la persona está escribiendo en un campo.
- Es un `<dialog>` nativo que se abre con `showModal()`: la página que queda detrás está inerte y el desplazamiento está bloqueado. El
  cuadro de búsqueda tiene el foco al abrirse. Escape y una pulsación en la zona oscura la cierran y devuelven el foco a lo que lo tenía. Si se abre
  sobre un modal, Escape cierra solo la paleta.
- El cuadro de búsqueda es un `combobox`; la lista es un `listbox`, y `aria-activedescendant` indica el resultado activo, así que el
  foco nunca sale del cuadro de búsqueda. El resultado activo se mantiene a la vista mientras la lista se desplaza.
- Cuando no hay resultados se muestra "No results" en lugar de la lista.
- `modelValue` (`v-model` en Vue, `open` en Blade) indica si está abierta.

## Capa expresiva

Bajo `data-motion="expressive"`, el diálogo pasa de una escala del 98% al 100% y aparece con un fundido de 150ms.
