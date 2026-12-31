---
summary: "Diálogo sobre la página con un título, un cuerpo y botones OK y Cancel, construido sobre un elemento nativo de diálogo modal."
keyboard:
  - "Emite cancel y solicita cerrar, salvo que keyboard sea false o confirmLoading sea true"
  - "Se desplaza entre los controles del diálogo; la página que queda detrás está inerte"
  - "Pulsa el botón que tiene el foco, incluido el botón de cerrar"
reduced:
  - "Aparece al instante"
---
# Modal

Un diálogo que se sitúa sobre la página y la bloquea hasta que la persona responde. Es un `<dialog>` nativo que se abre con
`showModal()`: vive en la capa superior (top layer) del navegador, así que ningún z-index decide qué queda encima, la página que queda detrás está inerte y
Escape llega como un evento `cancel` que controla el componente.

```vue
<i-modal v-model="open" title="Rename the tag" :confirm-loading="saving" @ok="save" @cancel="reset">
  <i-input v-model="name" />
</i-modal>
```

El componente nunca se cierra solo: OK, Cancel, el botón de cerrar, un clic en la zona oscura y Escape emiten `ok` o
`cancel` (y `update:modelValue` con `false` en las cuatro formas de cancelar); la página establece `modelValue`. Así funciona
el modal.

## Comportamiento

- El cuerpo se renderiza la primera vez que se abre el modal y se conserva después. Con `destroyOnClose` (Vue, React) se elimina una vez que el diálogo se ha cerrado, así que un formulario que esté dentro empieza de nuevo.
- Mientras `confirmLoading` es true, el resultado aún no se conoce: las solicitudes de cierre se ignoran, y el botón Cancel y el de cerrar
  están deshabilitados. La página sí puede cerrar el diálogo por sí misma.
- React y Svelte: `onOk` / `onok` pueden devolver una promesa, y ocurre lo mismo hasta que se resuelve o se rechaza (en Svelte, también mientras
  `confirmLoading` es true). Después, tanto si se cumple como si se rechaza, la persona puede volver a cerrar el diálogo. En Svelte,
  el diálogo se cierra cuando la promesa se cumple, salvo que devuelva `false`; en React, cerrarlo es tarea de la página.
- Blade: un listener de `ispa-ok` puede llamar a `event.detail.wait(promise)`, y ocurre lo mismo hasta que la promesa se resuelve o se rechaza; el botón OK
  no dispara un segundo `ispa-ok`. Cuando se cumple, el diálogo se cierra o se envía el formulario de `okForm`; cuando se rechaza, el
  diálogo sigue abierto, no se envía nada y se puede volver a pulsar el botón OK. Un diálogo que la página haya cerrado entretanto se deja como está,
  también si se volvió a abrir. Sin `wait`, el diálogo se cierra al instante, y un botón OK de tipo submit envía su formulario al instante.
- HTML y Astro no tienen estado de espera: el botón OK cierra el diálogo al instante.
- Recuperación: el modal no guarda ningún estado sobre la petición. Cuando esta falla, la página pone `confirmLoading` en false y muestra
  su propio error; el diálogo sigue abierto, y el botón OK, el botón Cancel, el de cerrar, Escape y la máscara vuelven a funcionar de inmediato.
- Escape y un clic en la zona oscura cancelan, salvo que `keyboard` o `maskClosable` sea false. Una pulsación que empieza dentro
  del diálogo y termina en la zona oscura (al arrastrar sobre un texto) no cancela.
- Decide la página, no el navegador. Escape se consume al pulsar la tecla, también con `keyboard` en false: un navegador solo permite que una página
  impida el evento `cancel` del diálogo una vez por cada acción del usuario, y después cierra el diálogo por su cuenta. Cuando aun así el diálogo se
  cierra de forma nativa (un segundo gesto de retroceso, un formulario con `method="dialog"`), el componente solicita cerrar y
  vuelve a mostrar el diálogo si la página lo mantiene abierto. El bloqueo del desplazamiento siempre se libera con el último cierre.
- Escape cierra una capa cada vez: un panel, un popconfirm o un tooltip que esté dentro se cierra primero.
- Al abrirse, el navegador mueve el foco al primer control del interior. Blade: un diálogo que el servidor envía abierto de nuevo
  con campos rechazados empieza en el primero de ellos (`aria-invalid`), salvo que algo dentro tenga `autofocus`.
- Al cerrarse, el foco vuelve al
  control que lo abrió, también cuando este se pulsó con el ratón en un navegador que no da el foco a un botón pulsado
  (Safari). Ese control es el que tenía el foco cuando se abrió el diálogo; cuando nada lo tenía, o solo algo que rodea al
  botón, es el último botón pulsado. Cuando la página abre el diálogo por su cuenta y no se había pulsado nada, el
  foco no va a ningún lugar concreto. Un botón que recupera el foco después de una pulsación con un puntero no muestra contorno de foco;
  después de una tecla, muestra lo que muestre el navegador.
- Cuando el control que lo abrió ya no está o no puede recibir el foco:
  - estaba en un menú o panel que se ha cerrado: el botón de ese menú o panel recibe el foco;
  - estaba en un diálogo que también se ha cerrado: el control que abrió ese diálogo, y así sucesivamente. Con diálogos superpuestos,
    el foco termina por tanto en el control de la página que abrió el primero, sea cual sea el orden en que
    se cierren, y también cuando un diálogo abierto desaparece de la página;
  - ha desaparecido o no puede recibir el foco, y el diálogo en el que está sigue abierto: ese diálogo recibe el foco;
  - en los demás casos (cargando, deshabilitado, oculto o eliminado), el foco espera en el elemento más cercano que lo rodea y pasa al control
    en cuanto este pueda recibirlo, salvo que la persona ya se haya movido a otro sitio.
- El foco nunca entra en un diálogo que se ha cerrado y nunca sale del diálogo que está encima: uno que se cierra por debajo de él, o
  mientras el de encima se está abriendo, deja el foco donde está.
- Solo se puede usar el modal, drawer, confirm, lightbox o command palette que está encima. Cada uno de los que quedan debajo tiene el atributo
  `inert` hasta que vuelve a estar encima: Tab, Enter, una pulsación y un lector de pantalla no llegan a él. Un `inert` que la página
  haya puesto antes de que el diálogo quedara debajo de otro se mantiene como estaba; uno que la página ponga cuando el diálogo ya está
  debajo de otro se quita cuando el diálogo vuelve a estar encima. Los paneles del diálogo que está encima (un popover, un select, un selector de fecha u hora) se dibujan
  dentro de ese diálogo y se pueden usar. Un `<dialog>` que la página abra sin estos componentes no forma parte de esto.
- La página no se desplaza detrás del diálogo. Los modales anidados bloquean la página una vez y la liberan cuando se cierra el último.
- `afterClose` se emite una vez que el diálogo se ha cerrado.
- `footer`: si se omite, el pie contiene Cancel (botón con el estilo default) y OK (con el estilo primary, con el indicador de carga mientras `confirmLoading` es true), separados por 8px y
  alineados a la derecha. `null` o `false` lo ocultan (en Blade solo `false`: `null` cuenta como omitido); el slot `footer` lo sustituye.
- `okType="danger"` es un botón rojo con relleno; `okType="default"` es un botón normal.
- `width` es un número en píxeles o cualquier longitud CSS, `100%` incluido. Nunca supera el ancho del viewport menos 32px.
- `wrapClassName` se añade al `<dialog>` raíz; `class` y `style` puestos en el componente van al panel.
- `fullscreen` hace que el panel ocupe todo el viewport: sin ancho, separación superior, margen ni radio; es una columna flex cuyo cuerpo ocupa
  la altura restante y se desplaza, con la cabecera y el pie fijos en su sitio.
- `bodyStyle` es un objeto de propiedades CSS que se aplican al elemento del cuerpo.
- React Native y Flutter: la promesa o el future de `onOk` cuenta como se indica arriba. Cancel, el botón de cerrar, la zona oscura y el gesto
  de retroceso no hacen nada hasta que se resuelve o se rechaza.

## Blade: un diálogo abierto después de una recarga

`open` renderiza el diálogo abierto, por ejemplo después de un formulario rechazado. Ninguna pulsación lo abrió, así que no hay ningún control al que pueda volver el foco. `opener` es el id de
ese control: recibe el foco cuando el diálogo se cierra, también cuando otra cosa de la página había tomado el foco al cargar. Un diálogo que se abre con una pulsación sigue
devolviendo el foco a lo que se pulsó; `opener` es solo para cuando no se pulsó nada.

## Capa expresiva

Bajo `data-motion="expressive"`, el panel aparece con un efecto de rebote (`animate-pop-in`, 220ms, spring) y la zona oscura aparece con un fundido de 200ms. Bajo `data-look="expressive"` no cambia nada. No hay animación de salida.
