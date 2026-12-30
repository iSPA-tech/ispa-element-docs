---
summary: "Indicación breve que aparece junto a un elemento al pasar el puntero y al recibir el foco del teclado."
keyboard:
  - "Enfoca el elemento activador, lo que abre el tooltip"
  - "Cierra el tooltip"
reduced:
  - "Aparece al instante"
---
# Tooltip

Envuelve un solo elemento. El tooltip no añade ningún elemento propio a su alrededor, así que la disposición de la página no cambia.

```vue
<i-tooltip title="Copy the link">
  <i-button aria-label="Copy the link"><template #icon><i-icon icon="content-copy" /></template></i-button>
</i-tooltip>
```

`title` es el texto; el slot `title` admite marcado. Si no hay ninguno de los dos, no se abre nada. `placement` usa los
nombres habituales de los lados; el tooltip pasa al lado contrario cuando no cabe y se mantiene dentro del viewport.
`mouseEnterDelay` se expresa en segundos. `open` (`v-model:open`) lo controla desde fuera.

## Comportamiento

- Se abre tras el retardo cuando el puntero entra en el elemento activador, y al instante cuando este recibe el foco del teclado.
- Permanece abierto mientras el puntero está sobre el propio tooltip, para que se pueda seleccionar su texto.
- Se cierra cuando el puntero sale, al perder el foco y con Escape. En ese caso la tecla queda consumida: un diálogo que rodee al elemento activador sigue abierto.
- Un tooltip es una indicación, no un nombre: un botón que solo tiene un icono sigue necesitando `aria-label`.

## Elemento activador deshabilitado

Un botón deshabilitado no recibe eventos de puntero ni de foco. Cuando el elemento envuelto está deshabilitado,
el tooltip lo coloca dentro de un `span` que puede recibir el foco, para que el motivo por el que está deshabilitado se pueda leer al pasar el puntero y con el
teclado. Cuando el elemento pasa a estar dentro del span o deja de estarlo, se renderiza de nuevo; si tenía el foco, lo recibe el span, y el
elemento lo recupera cuando vuelve a estar habilitado. Un botón en estado de carga recibe ambos tipos de eventos por sí mismo, así que no lleva `span`.

## Accesibilidad

Mientras está abierto, el elemento activador apunta al tooltip con `aria-describedby`.

## Capa expresiva

Bajo `data-motion="expressive"`, el tooltip aparece con un fundido y escala desde su punto de anclaje (`animate-pop-in`, 160ms), y el origen de la escala sigue a `data-placement`. Conserva su superficie inversa: sin efecto de cristal. No tiene animación de salida.
