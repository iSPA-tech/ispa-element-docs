---
summary: "Panel con un título y contenido que se abre junto a un elemento al pasar el puntero, hacer clic o recibir el foco."
keyboard:
  - "Cierra el panel y devuelve el foco al elemento activador, salvo que el foco esté en otro campo"
  - "Cuando trigger es focus, enfocar el elemento activador abre el panel y alejarse lo cierra; cuando trigger es click, avanzar con Tab más allá de cualquiera de los extremos del panel lo cierra y vuelve al elemento activador"
reduced:
  - "Aparece al instante"
---
# Popover

Envuelve un solo elemento. `title` (o el slot `title`) es el encabezado; el slot `content` es el cuerpo.

```vue
<i-popover v-model="open" trigger="click" placement="bottomRight" title="Columns">
  <i-button>Columns</i-button>
  <template #content>...</template>
</i-popover>
```

El relleno es de 12px, el radio de 8px, el título de 14px en seminegrita con 8px debajo, y el panel no tiene flecha.
`v-model` (`v-model:open`) contiene el estado de apertura.

## Comportamiento

- `click` es el valor predeterminado: alterna la apertura y se cierra con un clic fuera o con Escape, y el foco pasa al primer control del
  panel. `hover` abre 0.15 s después de que el puntero entre y cierra 0.1 s después de que salga; el puntero puede
  quedarse sobre el panel. `focus` abre al recibir el foco.
- `overlayClassName` se añade al panel. `overlayStyle` y `overlayInnerStyle` son objetos de propiedades CSS que se aplican al
  panel con `important`; las capas exterior e interior son un mismo panel, y el estilo interior prevalece.
  `zIndex` no se admite: el panel vive en la capa superior (top layer) o en el diálogo.
- Con `focus`, mover el foco desde el panel a otra cosa lo cierra, igual que salir del elemento activador.
- Escape devuelve el foco al elemento activador solo cuando el foco estaba en el elemento activador, en el panel o en ningún sitio: un panel abierto con
  el puntero no le quita el foco al campo en el que la persona está escribiendo. Lo mismo vale para un dropdown.
- Dentro de un diálogo abierto, el panel se coloca dentro de ese diálogo.

## Capa expresiva

Bajo `data-motion="expressive"`, el panel aparece con un fundido y escala desde su punto de anclaje (`animate-pop-in`, 160ms), y el origen de la escala sigue a `data-placement`, así que un panel que se volteó por encima de su anclaje crece desde abajo. Bajo `data-look="expressive"` es una superficie esmerilada (`bg-glass`, `backdrop-blur-md`, `inset-ring-glass-line`, `shadow-lift`). No tiene animación de salida: al cerrarse se elimina al instante, así que no queda ningún panel a medio desvanecer.
