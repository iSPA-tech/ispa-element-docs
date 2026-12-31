---
summary: "Campo de texto que sugiere valores mientras la persona escribe; se admite cualquier texto."
keyboard:
  - "Abre las sugerencias; se mueve a la siguiente o a la anterior"
  - "Coloca la sugerencia activa en el campo sin enviar el formulario; si no hay ninguna activa o la lista está cerrada, Enter queda para el formulario"
  - "Cierra las sugerencias y conserva el texto"
  - "Cierra las sugerencias y pasa al control siguiente"
reduced:
  - "Aparece al instante"
---
# Auto-complete

Un campo de texto con sugerencias. `v-model` contiene el texto: la persona puede elegir una sugerencia o escribir cualquier cosa.

- `options`: cadenas, o `{ value, label }`. Al elegir una, su `value` se coloca en el campo y se emite `select`.
  Los valores deben ser únicos.
- `filterOption`: `true` (predeterminado) conserva las sugerencias que contienen el texto escrito; una función
  `(input, option)` decide; `false` las muestra tal como se entregan, para las sugerencias que llegan del servidor al emitirse `search`.
- `optionsFor`: con `filterOption` en false, el texto al que responden las `options`, como en el [select](select.md#una-busqueda-en-un-servidor). Mientras haya otro
  texto escrito, las sugerencias están deshabilitadas. Con o sin él, escribir no deja ninguna sugerencia activa, así que Enter envía el texto al formulario.
- La lista solo se muestra mientras hay algo que sugerir.
- `allowClear` añade un botón que vacía el campo; no es una parada de tabulación.
- Mientras un método de entrada está componiendo (Telex vietnamita, pinyin), el texto filtra las sugerencias, y sus teclas no toman ninguna. `search` lleva el texto
  cuando la composición termina o lleva 400 ms en pausa, una vez por cada texto, como en el [select](select.md#texto-de-un-metodo-de-entrada). `update:modelValue`
  y `change` llevan cada paso, así que el valor es siempre el texto que se muestra, y un envío en medio de una palabra lo envía.

Home, End y las teclas de página mueven el cursor de texto, como en cualquier campo de texto: solo las flechas y Enter manejan la lista.

El campo informa de los cambios y de las pérdidas del foco al elemento de formulario mediante la opción `formField` del plugin, como `i-input`.
El mensaje que muestra el elemento de formulario describe el input nativo (`aria-describedby`).

## Capa expresiva

Bajo `data-motion="expressive"`, el panel aparece con un fundido y aumenta de tamaño desde su ancla (`animate-pop-in`, 160ms), y el origen de la escala sigue a `data-placement`, de modo que un panel que se ha volteado por encima de su ancla crece desde abajo. Bajo `data-look="expressive"` es una superficie esmerilada (`bg-glass`, `backdrop-blur-md`, `inset-ring-glass-line`, `shadow-lift`). No tiene animación de salida: al cerrarse se elimina al instante, así que no queda ningún panel a medio desvanecer. Además, las primeras ocho opciones aparecen con un fundido escalonado, con 15ms de diferencia entre una y otra.
