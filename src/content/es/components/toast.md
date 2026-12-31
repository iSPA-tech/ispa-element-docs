---
summary: "Contenedor de mensajes breves que se apilan en una esquina y desaparecen solos, lanzados desde código con message o useToast."
keyboard:
  - "Se mueve al botón de acción de un toast, si lo tiene, y después a su botón de descartar"
  - "Descarta el toast que tiene el foco"
  - "Ejecuta la acción si el foco está en el botón de acción, o descarta si está en el botón de descartar"
reduced:
  - "Aparece al instante"
  - "Desaparece al instante"
  - "El anillo de carga permanece quieto"
---
# Toast

## Configuración

Coloca un `<i-toast />` cerca de la raíz de la aplicación. No renderiza nada hasta que se lanza un mensaje.

React tiene las mismas dos piezas: un `<IToast />` cerca de la raíz, dentro de `IspaProvider`, y `message` o `useToast()` de
`@ispa-tech/element-react`. Allí, `content` es cualquier contenido de React. En un servidor, una llamada no hace nada, porque su proceso
renderiza para muchas personas.

## Lanzar un mensaje

```ts
import { message } from '@ispa-tech/element-vue'   // or: const message = useToast()

message.success('Saved')                 // 3 seconds; an error stays by default
message.error('Could not save', 8)       // 8 seconds
const close = message.loading('Uploading', 0)   // 0 keeps it until closed
close()
```

`message` tiene `success`, `error`, `warning`, `info` y `loading`, cada uno con `(content, duration, onClose?)` y
la duración en segundos (3 de forma predeterminada, 0 para `error`, que permanece hasta que se descarta), y cada uno devuelve una función que cierra ese mensaje. `onClose` se llama cuando el
mensaje desaparece; también puede ser el segundo argumento, o `onClose` en la forma de objeto. La forma de objeto también funciona:

```ts
message.loading({ content: 'Publishing', key: 'publish', duration: 0 })
message.success({ content: 'Published', key: 'publish' })   // replaces the first one in place
message.destroy('publish')   // or message.destroy() for all
```

`content` es una cadena, o un VNode cuando el mensaje necesita un enlace o un botón Undo.

Un mensaje puede llevar un botón de texto, `action`:

```ts
message.success({ content: 'Post deleted', action: { label: 'Undo', onClick: restore } })
```

`action` es `{ label, onClick?, event? }`. El botón se sitúa antes del botón de descartar. Al activarlo, se llama a `onClick`,
después se despacha en `window` un `CustomEvent` con el nombre de `event` y por último se descarta el mensaje. Blade y Alpine no pueden pasar una
función, así que allí la acción es `{ label, event }` y la página escucha el evento:

```html
<div x-data x-on:post-undo.window="restore()">
  <button x-on:click="$ispaToast.success({ content: 'Post deleted', action: { label: 'Undo', event: 'post-undo' } })">Delete</button>
</div>
```

Los mensajes lanzados antes de que se monte el contenedor (un guard del router que falla muy pronto) lo esperan: sus temporizadores empiezan
cuando aparece el contenedor.

## Comportamiento

- Se muestran tres como máximo, dos por debajo de 640px; el límite cambia cuando la ventana cruza ese ancho. Los demás no se
  pierden: esperan y se muestran, los más antiguos primero, a medida que quedan huecos libres, y el temporizador de un mensaje empieza cuando se muestra. Un error
  que permanece cuenta como cualquier otro. Cuando la ventana se estrecha, los mensajes más recientes vuelven a la espera con el tiempo que
  les quedaba (uno que esté bajo el puntero o tenga el foco se queda).
- La función de cierre, `message.destroy(key)` y el reemplazo por key también funcionan con un mensaje en espera. Al cerrarlo se llama a
  su `onClose` aunque nunca se haya mostrado.
- Un mensaje con el mismo tipo y el mismo texto que otro visible o en espera no se añade de nuevo: el primero muestra `×2`
  (se lee como "2 times") y su temporizador vuelve a empezar. Su función de cierre cierra ese único mensaje, y se llama a todos los
  `onClose`. Un mensaje con `key`, con un VNode como contenido, con `action` o de tipo `loading` nunca se acumula
  en otro, y `merge: false` en la forma de objeto mantiene un mensaje por separado.
- El temporizador de un mensaje se detiene mientras un ratón o un lápiz está encima o el foco está dentro, y continúa con el
  tiempo que quedaba. Las dos condiciones son independientes (que el puntero salga no lo reanuda si el foco sigue dentro), y un
  mensaje reemplazado por key las conserva.
- Un mensaje con una acción permanece al menos 10 segundos (una duración mayor se respeta, `0` lo mantiene hasta que se descarta), y
  nunca se elimina mientras el foco está dentro, para que el botón no desaparezca mientras alguien intenta llegar a él.
- Cada mensaje tiene un botón de descartar. Escape descarta el mensaje que tiene el foco. En una pantalla táctil, deslizar
  hacia la derecha lo descarta.
- Mientras hay un diálogo modal abierto, el contenedor vive dentro del diálogo que está encima (como un popover manual, para que la caja del diálogo no lo desplace
  ni lo recorte) y vuelve a su sitio cuando este se cierra. Todo lo que está fuera de un diálogo modal abierto queda tapado e inerte, así que esto es lo que
  permite que un mensaje lanzado por un guardado fallido siga siendo legible y sus botones utilizables. Escape sobre un mensaje no cierra el diálogo.
- Posición: abajo a la derecha a partir de 640px; a todo lo ancho en la parte inferior en un teléfono.
- El foco nunca se pierde: cuando se descarta el mensaje que tiene el foco, este pasa al botón de descartar del
  mensaje siguiente, o al del anterior. Cuando no queda ninguno, vuelve al elemento que tenía el foco antes de entrar en
  la pila.

## Accesibilidad

El contenedor mantiene dos regiones dinámicas (live regions) ocultas. Un mensaje nuevo se copia en la de tipo polite, o en la de tipo assertive
cuando es un error, de modo que un lector de pantalla anuncia los errores de inmediato y todo lo demás cuando está libre.
Cuando se lanzan varios mensajes a la vez, se escriben uno tras otro, con unos 150ms de separación, para que se anuncie cada uno.
Los mensajes visibles no son regiones dinámicas; siguen siendo accesibles para leerlos y usar sus botones. Mientras hay alguno, su lista es
una región de referencia (landmark) (`role="region"`, cuyo nombre es la cadena `ispa.toast.label`), así que una persona a la que se le anuncia un mensaje puede ir hasta su botón. Sin mensajes no hay ninguna.

No pongas en un toast la única forma de hacer algo: desaparece. Un Undo está bien cuando la página también ofrece uno. La
etiqueta de la acción es texto sin formato; no se anuncia dos veces, porque las regiones dinámicas solo leen el mensaje.

## Movimiento reducido

Los mensajes aparecen y desaparecen sin movimiento, y el anillo de carga permanece quieto.

## Capa expresiva

Bajo `data-motion="expressive"`, un toast entra deslizándose en 280ms y la pila se reorganiza con una transición de `transform` (`duration-base`) cuando uno sale. Bajo `data-look="expressive"`, su tarjeta es una superficie esmerilada.
