---
summary: "Menú u otro panel que se abre junto a un elemento al pasar el puntero, al hacer clic o con el botón derecho."
keyboard:
  - "En el elemento activador, abre el panel y mueve el foco al primer elemento de menú habilitado"
  - "En el elemento activador, mientras el panel está abierto, mueve el foco al menú"
  - "Cierra el panel y devuelve el foco al elemento activador"
  - "Cierra el panel y pasa al control siguiente"
reduced:
  - "Aparece al instante"
---
# Dropdown

Envuelve el elemento que abre el panel. El slot `overlay` contiene un `i-menu`; el menú adopta el aspecto de dropdown
(padding de 4px, radio de 8px, sombra y elementos de 5px 12px con una altura de línea de 22px).

```vue
<i-dropdown :trigger="['click']" placement="bottomRight">
  <i-button>Actions</i-button>
  <template #overlay>
    <i-menu @click="({ key }) => run(key)">
      <i-menu-item key="edit">Edit</i-menu-item>
      <i-menu-divider />
      <i-menu-item key="remove" danger>Delete</i-menu-item>
    </i-menu>
  </template>
</i-dropdown>
```

`trigger` admite un nombre o un array de nombres. `v-model` guarda el estado de apertura; está
controlado cuando se enlaza. Un dropdown no añade ningún elemento alrededor de su elemento activador.

## Comportamiento

- El paso del puntero abre el panel al cabo de 0.15 s y lo cierra 0.1 s después de que el puntero salga del elemento activador y del panel. El puntero puede
  permanecer sobre el panel.
- El clic alterna entre abrir y cerrar. Un clic derecho (`contextmenu`) abre el panel en la posición del puntero.
- Un clic fuera, Escape y Tab lo cierran. Un clic en un elemento de menú lo cierra, incluso cuando el manejador de clic de la propia
  página lanza un error.
- Un clic del ratón abre el menú y mantiene el foco en el elemento activador. Al abrirlo con el teclado, el foco pasa al
  primer elemento habilitado.
- Dentro de un diálogo abierto, el panel se coloca dentro de ese diálogo, así que no queda oculto detrás de él.
- No tiene flecha, igual que el tooltip y el popconfirm.

## Capa expresiva

Bajo `data-motion="expressive"`, el dropdown aparece con un fundido y un escalado desde su ancla (`animate-pop-in`, 160ms), y el origen del escalado sigue a `data-placement`, de modo que un panel que se ha volteado por encima de su ancla crece desde abajo. Bajo `data-look="expressive"`, su menú es una superficie esmerilada (`bg-glass`, `backdrop-blur-md`, `inset-ring-glass-line`, `shadow-lift`). No tiene animación de salida: al cerrarse se elimina al instante, así que no queda ningún panel a medio desvanecer.
