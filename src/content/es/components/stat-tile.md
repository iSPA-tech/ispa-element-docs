---
summary: "Cifra de un panel de control con una etiqueta con mayúscula solo al principio, un valor con una unidad atenuada y, opcionalmente, una píldora de tendencia, un medidor, un badge y un gráfico pequeño."
keyboard:
  - "Activa el mosaico cuando es un botón"
  - "Sigue el enlace cuando el mosaico tiene un destino"
reduced:
  - "Muestra el valor nuevo al instante"
  - "Cambia al instante"
  - "Bloque estático, sin pulso"
---
# Stat tile

Neutro de forma predeterminada. El color solo aparece cuando la cifra requiere atención: un punto junto a la etiqueta para `warning`
y `danger`, el chip del badge, el relleno del medidor y `valueTone` en el propio valor. Un valor cero nunca recibe el
punto ni el color del valor.

## Elemento raíz

| Condición | Elemento |
|---|---|
| `to` definido, opción `router: true` del plugin, vue-router instalado | `RouterLink` |
| `to` definido en cualquier otro caso | `<a>`; `href` es `to` cuando `to` es una cadena que no ejecuta código (`javascript:`) |
| `as="button"`, o tiene asociado un listener de clic | `<button type="button">` |
| en los demás casos | `<div>` |

## Valor

- Los números reciben el formato de la configuración regional del plugin (`locale()`).
- `format="currency"` usa `currency`; `format="percent"` muestra como máximo un decimal y la unidad `%`.
- `fractionDigits` solo se aplica a los números sin formato de moneda ni de porcentaje.
- Con `compact`, los valores a partir de un millón usan la notación compacta, y `title` contiene el valor completo.
- El símbolo de moneda o `%` se separa como una unidad atenuada, delante de la cifra cuando la configuración regional lo escribe ahí.
- El `tone` `error` se interpreta como `danger` y `processing` como `info`. Un mosaico que es un enlace o un botón muestra un chevron.
- Una cadena no numérica se muestra tal cual.

## Conteo ascendente

El valor cuenta hasta el número nuevo cuando cambia (token de duración `slow`). No cuenta en el primer renderizado,
durante la carga, con valores no numéricos ni con movimiento reducido. Durante el conteo, el valor visible tiene
`aria-hidden` y un elemento oculto visualmente contiene el texto final.

## Tendencia

`delta` es la variación en porcentaje. Sin él, la variación se deriva de `previous` cuando `previous` es mayor que
cero y hay un valor. Primero se redondea a un decimal, así que una variación que se lee como 0% es neutra. `reverse` marca un aumento como algo negativo; la flecha sigue mostrando la dirección real. La píldora usa los iconos
`arrow-up` y `arrow-down`, que la aplicación debe registrar.

## Gráfico pequeño

`spark` solo se dibuja cuando algún punto es mayor que cero, mediante el componente `IChart` que la aplicación haya registrado
(el plugin lo registra). Sin `IChart` no se dibuja ningún gráfico. `sparkSlot` elige la posición de color del gráfico.

## En una franja

Dentro de `i-stat-strip`, el mosaico prescinde de su propio borde y radio y dibuja líneas muy finas en sus bordes derecho e inferior.

## Capa expresiva

Bajo `data-motion="expressive"`, la cifra cuenta una vez desde cero cuando el mosaico entra por primera vez en la vista al desplazarse (600ms). El valor final sigue disponible para los lectores de pantalla durante el conteo. Un cambio posterior del valor cuenta como antes.
