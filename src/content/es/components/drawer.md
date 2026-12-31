---
summary: "Panel que entra deslizándose desde un borde de la pantalla sobre la página, con un título, un cuerpo y un pie opcional, construido sobre un elemento nativo de diálogo modal."
keyboard:
  - "Emite close y solicita cerrar, salvo que keyboard sea false"
  - "Se desplaza entre los controles del drawer; la página que queda detrás está inerte"
  - "Pulsa el botón que tiene el foco, incluido el botón de cerrar"
reduced:
  - "Aparece al instante"
  - "Aparece al instante"
---
# Drawer

Un panel que entra por defecto desde el borde derecho, para un formulario o una vista de detalle que no debe sacar a la persona de la página.
Es un `<dialog>` nativo que se abre con `showModal()`, así que se sitúa en la capa superior (top layer), la página que queda detrás está inerte y
Escape llega como un evento `cancel` que controla el componente.

```vue
<i-drawer v-model="open" title="Edit post" :width="480" @close="reset">
  <post-form />
  <template #footer><i-button variant="primary" @click="save">Save</i-button></template>
</i-drawer>
```

El componente nunca se cierra solo: el botón de cerrar, un clic en la zona oscura y Escape emiten `close` y
`update:modelValue` con `false`; la página establece `modelValue`.

## Comportamiento

- Las ubicaciones `right` (valor predeterminado) y `left` usan `width` (378px) y toda la altura; `top` y `bottom` usan `height`
  (378px) y todo el ancho. Un número son píxeles; una cadena es cualquier longitud CSS. Nunca es más ancho que el viewport.
- La cabecera tiene un padding de 16px y 24px con un borde inferior: el título, después el
  slot `extra` y, al final, el botón de cerrar. El botón de cerrar es el último en el DOM, así que el primer foco va al
  primer control del drawer. El cuerpo tiene un padding de 24px y se desplaza. El pie tiene un padding de 8px y 16px y
  un borde superior. Con `closable` en false, el botón de cerrar no se dibuja; si no hay título ni extra, la cabecera no se dibuja,
  a menos que sí se dibuje el botón de cerrar.
- El cuerpo se renderiza la primera vez que se abre el drawer y se conserva después; con `destroyOnClose` se elimina al cerrar.
- `afterOpenChange` se emite con `true` una vez que se ha abierto y con `false` una vez que se ha cerrado.
- Decide la página, no el navegador. Escape se consume al pulsar la tecla, también con `keyboard` en false: un navegador solo permite que una página
  impida el evento `cancel` del diálogo una vez por cada acción del usuario, y después cierra el diálogo por su cuenta. Cuando aun así el diálogo se
  cierra de forma nativa (un segundo gesto de retroceso, un formulario con `method="dialog"`), el componente solicita cerrar y
  vuelve a mostrar el diálogo si la página lo mantiene abierto. El bloqueo del desplazamiento siempre se libera con el último cierre.
- Escape cierra una capa cada vez: un panel, un popconfirm o un tooltip que esté dentro se cierra primero.
- Cuando se cierra, el foco vuelve al control que lo abrió, y un drawer que quede debajo de otro diálogo está `inert`,
  en ambos casos según las reglas del [modal](modal.md). La página no se desplaza detrás de él; los drawers y modales anidados bloquean la página
  una sola vez.
- `bodyStyle` es un objeto de propiedades CSS que se aplican al elemento del cuerpo. `headerStyle`, `maskStyle` (la zona oscura) y
  `contentWrapperStyle` (el panel) funcionan igual en sus partes, todos con `important`; un `headerStyle` con el valor
  `{ display: 'none' }` oculta la cabecera. `rootClassName` se añade al `<dialog>` raíz.

## Movimiento

El panel entra deslizándose desde el borde en el que está: desde el borde derecho hacia la izquierda con `right`, desde el borde izquierdo hacia la derecha con
`left`, y del mismo modo desde arriba y desde abajo (`animate-drawer-in`, 280ms, `ease-smooth`; una curva de rebote lo haría sobrepasar
el borde de la pantalla). Es opaco desde el primer momento, y solo la zona oscura que hay detrás aparece con un fundido. Ocurre lo mismo con y sin
`data-motion="expressive"`. Con movimiento reducido, el drawer aparece al instante. No hay animación de salida.

## Blade: un diálogo abierto después de una recarga

`open` renderiza el diálogo abierto, por ejemplo después de un formulario rechazado. Ninguna pulsación lo abrió, así que no hay ningún control al que pueda volver el foco. `opener` es el id de
ese control: recibe el foco cuando el diálogo se cierra, también cuando otra cosa de la página había tomado el foco al cargar. Un diálogo que se abre con una pulsación sigue
devolviendo el foco a lo que se pulsó; `opener` es solo para cuando no se pulsó nada.
