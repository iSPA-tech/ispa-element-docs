---
summary: "Botón de acción que también se renderiza como enlace, con variantes de color, cinco tamaños y un estado de carga."
keyboard:
  - "Activa el botón; no hace nada mientras está cargando"
  - "Sigue el enlace cuando el botón se renderiza como enlace"
reduced:
  - "Cambia de estado al instante"
  - "La regla base de los tokens limita el giro a 0.01ms, por lo que el anillo ya no se percibe en movimiento"
  - "Anillo estático"
  - "Cambia al instante"
---
# Button

## Variantes

- `default` y `neutral`: relleno de superficie con un anillo interior marcado. La acción secundaria estándar.
- `primary`: relleno del color de marca. Una por vista.
- `ghost`, `muted`, `secondary`: transparentes hasta que se pasa el puntero por encima.
- `success`, `warning`, `danger`, `info` (también `tone-*`): relleno suave del color de estado con texto del color de tinta.
- `gray`, `red`, `yellow`, `green`, `blue`, `indigo`, `purple`, `pink`: colores directos de la paleta, que se conservan para los usos ya existentes.
- `solid-green`, `solid-cyan`, `solid-yellow`, `solid-indigo` (con relleno) y `outline-green`, `outline-cyan` (un borde de color
  que se rellena al pasar el puntero): se conservan para los usos ya existentes.
- `link`: texto del color de marca, sin relleno. `text`: el color pleno del texto, sin borde y con un relleno suave al pasar el puntero.
  `dashed`: un botón neutro con borde discontinuo.
- Una variante desconocida se renderiza como `gray` en Vue y Blade, y como `default` en React, Svelte y Astro.

`danger` (booleano) es la forma de marcar una acción destructiva. Pone en rojo un botón `primary`, `default`, `dashed`, `ghost`, `text` o
`link` respetando su propio estilo: relleno, contorno o texto. `ghost` quita el relleno de un botón `primary`, `default` o `dashed` y conserva el borde y el texto, para
usarlo sobre un fondo de color. Las demás variantes ignoran ambas.

### Obsoleto: `variant="danger"`

Usa la prop `danger` en su lugar. El valor sigue funcionando y se dibuja como antes (un relleno rojo suave con texto rojo), sin
ninguna advertencia en la consola. Ninguna combinación con `danger` produce ese mismo aspecto suave; la más parecida es `danger` sobre la variante `default`
(borde y texto rojos sobre la superficie). `tone-danger` también dibuja el aspecto suave y no está obsoleta.

## Tamaño

`size` es `xs`, `sm`, `base` (valor predeterminado), `md` o `lg`. Un tamaño desconocido equivale a `base`.

## Forma

`shape` es `default` (esquinas redondeadas), `flat` (sin redondeo) o `circle`.

- Un botón `circle` con icono y sin etiqueta es un círculo de verdad en todos los tamaños: tan ancho como alto, con el icono en el
  centro. Sigue siéndolo mientras carga. No tiene texto, así que necesita un nombre: `ariaLabel` (o `aria-label`).
- Un botón `circle` con etiqueta tiene forma de píldora. También la tiene uno con `block`, que pide todo el ancho disponible.
- "Sin etiqueta" es lo que el componente puede ver: nada en los slots `left`, `default` y `right` (en React y Svelte: sin
  hijos). El icono va en `icon`; un icono escrito como etiqueta cuenta como etiqueta, y también el texto oculto que tenga al lado.
  En Svelte, un `{#if}` vacío también cuenta como etiqueta: escribe un botón con la etiqueta y otro sin ella.
- HTML puro: CSS no puede detectar que falta el texto, así que la página añade `ispa-button--icon-only` junto a `ispa-button--round`.

## Icono

El slot `icon`, o la prop `icon` con un VNode o un componente (`:icon="h(SaveOutlined)"`), se sitúa antes de la
etiqueta. Mientras `loading` está activo, el indicador de carga ocupa su lugar.

## Estado completado

`done` marca la acción como terminada. Una marca de verificación ocupa el lugar del icono (o del indicador de carga), el botón recibe
`data-state="done"` y adopta el tono de éxito de su variante: verde con relleno para `primary` y `solid-*`, borde y texto
verdes para `default`, `dashed`, texto verde para `ghost`, `text` y `link`, y el relleno verde suave para todas las demás
variantes. La etiqueta se mantiene, y después de ella se añade un "Done" oculto visualmente para que el nuevo estado forme parte del nombre del botón. Un
botón deshabilitado conserva su aspecto deshabilitado.

- La página establece `done` y después lo quita. `doneFor` (en milisegundos, `0` de forma predeterminada) hace que el botón lo pida
  emitiendo `update:done` con `false` pasado ese tiempo, de modo que `v-model:done` con `done-for="2000"` es una confirmación fugaz.
- Un botón sin icono es tan ancho como su etiqueta. Para mostrar el indicador de carga o la marca, crece lo que miden el icono y la separación (22px)
  a lo largo de la duración base, y después vuelve a encogerse, así que lo que está a su lado se desplaza esa misma distancia. Un botón con
  icono propio mantiene el mismo ancho en reposo, durante la carga y al completarse, porque el indicador de carga y la marca se dibujan en el lugar del icono.
- Esto se aplica cuando la página pasa `done` (incluso como `false`) o `doneFor`. Sin ninguna de las dos props, el botón se renderiza exactamente
  como antes, y el indicador de carga aparece al instante.
- La marca crece desde el 60% durante 150ms con el ajuste predefinido de movimiento expresivo; si no, aparece al instante.

## Elemento renderizado

| Condición | Elemento |
|---|---|
| sin `to` ni `href`, `as="button"` | `<button type="nativeType">` |
| `as="a"`, o con `href` y sin `to` | `<a href>` |
| con `to`, o `as="router-link"`, con la opción `router: true` del plugin y vue-router instalado en la aplicación | `RouterLink` |
| con `to`, o `as="router-link"`, en los demás casos | `<a>`; `href` es `to` cuando `to` es una cadena |

El paquete nunca importa vue-router. Usa el componente `RouterLink` que la aplicación haya registrado.

## Deshabilitado y cargando

Tanto un botón deshabilitado como uno que está cargando establecen `aria-disabled="true"`, no emiten `click`, no siguen ningún enlace y
no envían ningún formulario, tampoco mediante la tecla Enter en un campo del formulario. Un botón de envío que está cargando detiene además el evento `submit`
de su propio formulario, de modo que el formulario no se vuelve a enviar mediante otro botón de envío ni mediante `requestSubmit()`. El clic que
activa `loading` todavía envía el formulario. Un botón con `formnovalidate` también se detiene; `form.submit()` en un script no dispara ningún evento y no se detiene (la tabla "Formas de enviar" de `form.md`). Se diferencian en el foco:

- `disabled`: ignora el puntero. Un botón nativo recibe además `disabled`, y un enlace recibe `tabindex="-1"`, así que ninguno de los dos recibe el foco.
- `loading`: sin `disabled` y sin `tabindex`. La persona que pulsó el botón conserva el foco mientras se ejecuta la acción, un
  lector de pantalla puede anunciar que está ocupado, y un tooltip sobre él sigue abriéndose. El botón establece `aria-busy="true"`, y un indicador de carga sustituye al slot `icon`. Un botón que está cargando conserva su color y solo deja de responder al puntero.

Con ambos, `disabled` decide el foco. Un adaptador tiene que detener el clic por sí mismo, antes que cualquier otro listener del botón. En
Blade, el plugin de Alpine lo hace para toda la página.

El botón solo puede detener lo que ocurre una vez que `loading` está activo. Dos llamadas a `requestSubmit()` en la misma tarea, antes de que la página
haya activado `loading`, llegan ambas al manejador de envío, así que un manejador que deba ejecutarse una sola vez tiene que mantener su propia variable de control:

```ts
let saving = false
async function onSubmit() {
  if (saving) return
  saving = true
  try {
    await save()
  } finally {
    saving = false
  }
}
```

## Foco

El botón no añade ninguna clase de foco. El indicador de foco es el contorno de la regla base de los tokens
(`:focus-visible`), y el botón nunca debe quitarlo.

## Slots

Orden dentro del botón: `icon` (o el indicador de carga), `left`, `default`, `right`. Un botón que solo tiene icono necesita `ariaLabel`.

## Resplandor

`glow` es para una llamada a la acción. Un fino anillo de luz se sitúa justo por fuera de un botón habilitado, dibujado por una capa situada detrás que
es más grande que el botón, de modo que la etiqueta y el área de clic mantienen su tamaño. El anillo es decorativo (`aria-hidden`).
Los botones `link`, `text`, deshabilitados y en estado de carga no tienen ninguno.

El anillo necesita `data-look="expressive"`, y gira despacio (4 segundos por vuelta, solo en la propiedad `rotate`) bajo
`data-motion="expressive"`; con movimiento reducido permanece quieto. Sin esos atributos, el botón se renderiza exactamente igual
que sin la opción. Un elemento padre con `overflow: hidden` recorta los 3px que el anillo ocupa fuera del botón.

## Capa expresiva

Bajo `data-motion="expressive"`, un botón habilitado (que no sea `link` ni `text`) se reduce a `scale-[.97]` en 120ms al pulsarlo y se eleva 1px al pasar el puntero. Bajo `data-look="expressive"`, los botones `primary` y `solid-*` reciben `shadow-soft`, y `shadow-lift` al pasar el puntero. Los botones deshabilitados y en estado de carga no hacen nada. Sin esos atributos no cambia nada.
