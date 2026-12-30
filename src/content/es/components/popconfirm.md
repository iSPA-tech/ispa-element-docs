---
summary: "Confirmación pequeña que se abre junto al elemento en el que se hizo clic, con OK y Cancel."
keyboard:
  - "En el elemento activador, abre la confirmación"
  - "Pulsa el botón que tiene el foco; el foco empieza en OK, o en Cancel cuando la acción es destructiva"
  - "Cierra y devuelve el foco al elemento activador"
  - "Se mueve entre Cancel y OK; el foco permanece dentro"
reduced:
  - "Aparece al instante"
---
# Popconfirm

Envuelve el elemento que inicia una acción pequeña, reversible o no. Un clic en él abre la confirmación a su lado.

```vue
<i-popconfirm title="Delete this tag?" ok-text="Delete" ok-type="danger" @confirm="remove(tag)">
  <i-button variant="danger">Delete</i-button>
</i-popconfirm>
```

`okButtonProps` admite `{ danger, disabled }`. Con `disabled`, un clic en
el elemento activador no abre nada. Usa `confirm()` (el diálogo modal) cuando la pregunta necesite más de una frase.

## Comportamiento

- El elemento activador conserva su lugar: no se añade ningún elemento a su alrededor.
- Cuando se abre, el foco pasa a OK, así que Enter confirma; una acción destructiva (`okType` u `okButtonProps.danger`)
  empieza en Cancel. Tab se mueve entre Cancel y OK.
- Escape, Cancel y un clic fuera lo cierran. Cancel emite `cancel`; Escape y un clic fuera solo cierran.
- OK emite `confirm`. Cuando el listener devuelve una promesa, OK muestra un indicador de carga hasta que se resuelve o se rechaza, y después el
  popconfirm se cierra; cuando la promesa se rechaza, el rechazo se controla, el indicador de carga se detiene y el popconfirm sigue abierto.
  El foco vuelve entonces al botón en el que empezó: OK, o Cancel en una acción destructiva, de modo que un segundo Enter
  después de una eliminación fallida no elimina otra vez.
- Cuando se cierra, el foco vuelve al elemento activador, salvo que se haya cerrado con una pulsación fuera mientras la promesa estaba pendiente:
  la persona ya ha pasado a otra cosa, y el foco se queda donde está.
- Dentro de un diálogo, Escape cierra solo el popconfirm, no el diálogo.
- Con OK deshabilitado, el propio panel recibe el foco, así que Escape y Tab siguen funcionando.

## Capa expresiva

Bajo `data-motion="expressive"`, el panel aparece con un fundido y escala desde su punto de anclaje (`animate-pop-in`, 160ms), y el origen de la escala sigue a `data-placement`, así que un panel que se volteó por encima de su anclaje crece desde abajo. Bajo `data-look="expressive"` es una superficie esmerilada (`bg-glass`, `backdrop-blur-md`, `inset-ring-glass-line`, `shadow-lift`). No tiene animación de salida: al cerrarse se elimina al instante, así que no queda ningún panel a medio desvanecer.
