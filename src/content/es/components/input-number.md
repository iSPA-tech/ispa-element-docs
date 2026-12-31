---
summary: "Campo numérico con límites, un paso, decimales fijos y un formateador para unidades o agrupación de cifras."
keyboard:
  - "Un paso hacia arriba o hacia abajo, dentro de min y max"
  - "Diez pasos"
  - "Ajusta a los límites y redondea el texto escrito y después emite pressEnter"
reduced:
  - "Cambia de estado al instante"
  - "Aparece al instante"
---
# Input number

Un campo para un solo número. `v-model` contiene un número, o `null` cuando el campo está vacío.

## Escritura

- El texto permanece tal como se ha escrito. Todo texto que sea un número comprendido entre `min` y `max` se notifica al instante
  (`update:modelValue` y después `change`, ambos con el número).
- Al salir del campo, o al pulsar Enter, el valor queda fijado: el número se ajusta a `min` y `max` y se redondea según `precision`,
  y un texto que no sea un número vuelve al último valor.
- Vue y React: un formulario que se envía mientras la persona todavía está en el campo fija primero el valor, de la misma forma, así que lo que se envía
  es lo que muestra el campo. Cuando la página solo tiene el número nuevo con un renderizado posterior, el envío se vuelve a realizar después de este: la página
  recibe un solo `submit`. Una página de React que no acepta el número recibe el envío después de un segundo.
- Un valor que la página establezca mientras el campo tiene el foco (un restablecimiento) sustituye al texto escrito, salvo que el texto ya exprese
  ese número.
- El separador decimal es un punto. React Native y Flutter también leen una coma decimal, el único separador del teclado decimal de un teléfono en vietnamita; un texto con más de un separador no se puede leer.

## Qué hacen los límites con un valor escrito

`min` y `max` corrigen, no informan. El número que se ha escrito se sustituye sin ningún mensaje, así que ni una regla del formulario ni el servidor lo ven nunca:

| Adaptador | Mientras se escribe | Al salir del campo, o con Enter | Enviado sin ninguna de las dos cosas (`requestSubmit()` en un script) |
|---|---|---|---|
| Vue, React | un número fuera del rango no se notifica; el valor sigue siendo el último que estaba dentro del rango | el valor pasa a ser el límite más cercano, y se notifica | lo mismo que al salir del campo |
| React Native, Flutter | lo mismo | lo mismo, y también una pulsación en un control del paquete (React Native) o un toque fuera del campo (Flutter) antes de que se ejecute su manejador | el último valor dentro del rango, no el texto del campo: sal primero del campo (`Keyboard.dismiss()`, `unfocus()`) y envía después del siguiente renderizado. Un número que todavía se está escribiendo cuando desaparece su pantalla no se notifica |
| Blade con Alpine | lo mismo para `change` y `x-model` | el texto pasa a ser el límite más cercano | el texto tal como se ha escrito |
| Blade sin JavaScript | nada | nada | el texto tal como se ha escrito: `min` y `max` solo se anuncian |
| Svelte, Astro, HTML | nada | nada | un `type="number"` nativo: el navegador rechaza el envío y dice por qué, salvo que el formulario tenga `novalidate` o el botón `formnovalidate` |

- En las tres primeras filas, un valor que la página asigna fuera de los límites se muestra tal cual, y se corrige en cuanto la persona pasa por el campo, también sin escribir.
- Para que sea una regla o el servidor quien diga qué está permitido, no pongas `min` ni `max` y da los límites a la regla. En ese caso, los botones de paso y las teclas de flecha tampoco tienen límite.

## Incremento por pasos

Las flechas arriba y abajo aumentan o reducen el valor en `step`; con Shift, en diez pasos. Los dos botones aparecen al pasar el puntero y al recibir el foco, y hacen
lo mismo para el puntero; no son paradas de tabulación. Un paso conserva los decimales de `step` y nunca muestra el ruido binario
(0.1 + 0.2 es 0.3). Desde un campo vacío, el primer paso se sitúa en `min`, o a un paso de cero si no hay mínimo.

## Formato

`precision` fija el número de decimales que se muestran. `formatter` convierte el valor en el texto que se muestra mientras el campo
no tiene el foco (una unidad, la agrupación de cifras); `parser` convierte el texto escrito de nuevo en un número. Con un formateador
y sin parser, se edita el número sin formato y, al salir, vuelve el formateado.

## Aspecto stepper

`look="stepper"` muestra un botón de menos, el campo y un botón de más en una sola fila con borde. Los botones están siempre
visibles y son cuadrados, tan altos como el campo. El texto está centrado y el teclado muestra el teclado numérico
(`inputmode="numeric"` cuando `precision` es 0, `decimal` en los demás casos). El botón de menos está deshabilitado en `min` y el
botón de más en `max`; un valor escrito fuera del rango también se ajusta al salir del campo. El ancho predeterminado es de 144px,
y `class="w-full"` llena una columna de 320px en todos los tamaños. `controls="false"` oculta los dos botones. Los botones no son
paradas de tabulación: el teclado no cambia (flechas arriba y abajo en el campo).

## En un formulario

El campo informa de los cambios y de las pérdidas del foco al elemento de formulario mediante la opción `formField` del plugin, como `i-input`.
El mensaje que muestra el elemento de formulario describe el input nativo (`aria-describedby`).

## Tamaños

La escala de los controles: `xs` 24px, `sm` 28px, `base` 32px (predeterminado), `md` 36px, `lg` 40px. El ancho es de 90px, salvo que una
clase en el elemento raíz establezca otro (`class="w-full"`).

## Capa expresiva

Bajo `data-motion="expressive"`, el contorno de foco crece desde 0 durante `duration-fast` (150ms) en lugar de aparecer de golpe. Sin ese atributo no cambia nada.
