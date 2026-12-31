---
summary: "Contenedor de los diálogos de confirmación que se lanzan desde el código, con un título, un mensaje y los botones OK y Cancel."
keyboard:
  - "Cancela y cierra el diálogo"
  - "Pulsa el botón que tiene el foco; el foco empieza en OK, o en Cancel cuando la acción es destructiva"
  - "En el campo de un diálogo con confirmText: confirma solo cuando el texto coincide; de lo contrario, no hace nada"
  - "Se desplaza entre Cancel y OK; el foco se mantiene dentro del diálogo"
reduced:
  - "Aparece al instante"
---
# Confirm

## Preparación

Coloca un `<i-confirm />` cerca de la raíz de la aplicación, junto a `<i-toast />`.

## Pide confirmación

```ts
import { confirm } from '@ispa-tech/element-vue'   // or: import { Modal } ... Modal.confirm(...)

confirm({
  title: 'Delete this post?',
  content: 'It cannot be restored.',
  okText: 'Delete',
  okType: 'danger',
  onOk: () => api.delete(id),   // a promise keeps the OK button loading
})
```

El paquete también exporta `Modal` con `confirm`. En React, las partes son `<IConfirm />` y `confirm` de
`@ispa-tech/element-react`; no hay objeto `Modal`, y `type` con `okCancel: false` da el mensaje con un solo
botón. Allí los textos y las etiquetas pueden ser cualquier contenido de React, y en un servidor una llamada no hace nada. Las opciones:

| Opción | Significado |
|---|---|
| `title`, `content` | Una cadena o un VNode |
| `okText`, `cancelText` | Etiquetas de los botones; los valores predeterminados son las cadenas `ispa.confirm.ok` e `ispa.confirm.cancel` |
| `okType` | `primary` (predeterminado) o `danger` |
| `okButtonProps` | `{ danger, disabled }` |
| `onOk` | Se llama al pulsar OK. Cuando devuelve una promesa, OK muestra un indicador de carga hasta que la promesa se resuelve o se rechaza |
| `onCancel` | Se llama al pulsar Cancel y con Escape |
| `afterClose` | Se llama una vez, después de que el diálogo se haya cerrado, sin importar qué lo cerró; consulta Mueve el foco. En Vue y React |
| `okCancel` | `false` omite el botón Cancel |
| `confirmText` | Un texto que la persona debe escribir antes de que OK se habilite; consulta Escribe para confirmar |
| `type` | El icono: `confirm` (predeterminado), `info`, `success`, `warning` o `error` |

`Modal.info`, `Modal.success`, `Modal.warning` y `Modal.error` abren el mismo diálogo con ese icono y un solo
botón, para un mensaje que la persona debe dar por leído. Escape lo sigue cerrando y llama a `onCancel`.

`confirm()` devuelve `{ destroy, update }`: `destroy()` cierra el diálogo sin llamar a nada, y
`update(options)` lo modifica mientras está abierto. Un diálogo lanzado antes de que el contenedor esté montado se abre cuando
el contenedor aparece. Un segundo diálogo lanzado mientras hay uno abierto se muestra encima; el primero vuelve cuando aquel se cierra.

## Blade y Alpine

Blade no tiene una etiqueta `confirm`. `@ispa-tech/element-alpine` ofrece el mismo diálogo de dos formas. Pon `x-ispa-confirm` en un botón de envío o en un enlace: el
clic pregunta primero, Cancel lo detiene y OK lo deja pasar. `.danger` pone OK en rojo. El elemento tiene que estar dentro de un componente de Alpine, así que añade `x-data`
cuando no lo esté: sin uno, el clic pasa y no se pregunta nada.

```blade
<x-ispa::button native-type="submit" x-data x-ispa-confirm.danger="'Delete this post?'">Delete</x-ispa::button>
```

Para definir un título y el texto del botón OK, pasa un objeto con las opciones de `$ispaConfirm`:

```blade
<x-ispa::button native-type="submit" x-data x-ispa-confirm.danger="{ title: 'Delete this post?', content: 'It cannot be restored.', okText: 'Delete' }">Delete</x-ispa::button>
```

El valor es una expresión de Alpine, así que un texto que haya escrito una persona nunca debe ser el valor completo ni ir sin escapar dentro de sus comillas: podría ejecutarse como código. Con valores de PHP, deja que Laravel escriba el objeto, para que una comilla en un título siga siendo texto: `x-ispa-confirm.danger="{{ Js::from(['title' => 'Delete '.$post->title.'?', 'okText' => 'Delete']) }}"`.

En un script, `$ispaConfirm` devuelve una promesa que se resuelve con `true` al pulsar OK y con `false` al pulsar Cancel o Escape:

```html
<button type="button" x-data x-on:click="await $ispaConfirm({ title: 'Publish now?', content: 'Readers see it at once.', okText: 'Publish' }) && publish()">Publish</button>
```

Las opciones son `title`, `content`, `okText`, `cancelText`, `danger` y `confirmText`. No hay `okType`, `onOk` ni `onCancel`.

## Escribe para confirmar

```ts
confirm({
  title: 'Delete the site "my-site"?',
  content: 'Its pages and files are removed for good.',
  okText: 'Delete site',
  okType: 'danger',
  confirmText: 'my-site',
  onOk: () => api.deleteSite(id),
})
```

Con `confirmText`, el diálogo muestra un campo de texto debajo del mensaje, con la etiqueta "Type my-site to confirm" (la cadena
`ispa.confirm.type-to-confirm`, con el texto en negrita). El foco empieza en el campo y no en OK. OK permanece
deshabilitado hasta que el contenido del campo, sin los espacios de ambos extremos, sea igual a `confirmText` sin los espacios de ambos extremos; la coincidencia es exacta,
incluidas las mayúsculas y minúsculas. No importa cómo estén guardados los signos diacríticos de una letra. Enter en el campo confirma solo cuando el texto coincide y antes de eso no hace nada; un Enter que termina una palabra de un método de entrada no hace nada. Un `confirmText` que
queda vacío tras quitar los espacios no pide nada. Cada diálogo empieza con el campo vacío. En Alpine la opción es la misma:
`$ispaConfirm({ ..., confirmText })`. La variante `danger` es la combinación esperada.

## Mueve el foco

```ts
confirm({
  title: 'Delete "Dune"?',
  okType: 'danger',
  onOk: () => removeRow(id),                 // the button that opened the dialog goes with its row
  afterClose: () => heading.value?.focus(),  // an element with tabindex="-1"
})
```

En `onOk` y `onCancel` el diálogo todavía está abierto, así que la página que queda detrás no puede recibir el foco. `afterClose` se ejecuta después de que el diálogo se haya
cerrado y haya devuelto el foco: tras OK, Cancel, Escape y `destroy()`, y no mientras un `onOk` rechazado mantiene el diálogo abierto.
Cuando otro diálogo sigue abierto, espera hasta que se cierre el último; las llamadas llegan entonces en el orden en que se cerraron los diálogos.
Es una opción de `confirm` y `Modal.*` en Vue y de `confirm` en React, con el nombre del evento del [modal](modal.md).

## Comportamiento

- Es un `<dialog>` nativo que se abre como modal: la página que queda detrás no se puede usar, y el foco se mantiene dentro.
- El foco empieza en OK, o en Cancel cuando la acción es destructiva (en el campo con `confirmText`). Enter pulsa
  el botón que tiene el foco y Escape cancela. Un clic fuera no hace nada.
- Cuando la promesa de `onOk` se resuelve, el diálogo se cierra. Cuando se rechaza, el diálogo sigue abierto, el indicador de carga
  se detiene y el rechazo queda gestionado: no se lanza nada.
- Recuperación: tras un fallo, la persona puede volver a pulsar OK o cancelar (con Cancel o Escape), y el foco está en uno de los
  dos botones. El diálogo no muestra ningún error propio; lo hace la página. Un throw síncrono desde `onOk` se trata igual.
- Mientras `onOk` está pendiente, Cancel y Escape no hacen nada, por muchas veces que se pulse Escape. Cada diálogo tiene su propio estado
  pendiente: uno que espera debajo de un segundo diálogo sigue ocupado cuando vuelve.
- La página no se desplaza detrás del diálogo.
- Cuando el diálogo se cierra, el foco vuelve al control que lo abrió, según las reglas del [modal](modal.md).

## Capa expresiva

Bajo `data-motion="expressive"`, el diálogo aparece con un efecto de rebote (`animate-pop-in`, 220ms, spring). Bajo `data-look="expressive"` es una superficie esmerilada. No hay animación de salida.
