---
title: Una tabla en un teléfono y en un drawer
description: Muestra los registros de una tabla como etiquetas y valores en un cuadro estrecho, o mueve columnas sueltas debajo de su fila, en Vue, React y Blade.
---

Una tabla con seis columnas no cabe en un teléfono. Sin ningún ajuste, se desplaza en horizontal dentro de su propio cuadro, y los botones del final de cada fila quedan fuera de la pantalla. A partir de la versión 2026.12.28, la tabla de Vue, React y Blade tiene dos ajustes para esto. Los dos están desactivados hasta que los actives:

| Ajuste | En un cuadro estrecho | Úsalo cuando |
| --- | --- | --- |
| `stack` en la tabla | Cada registro se convierte en un bloque de etiquetas y valores | La tabla está en un teléfono y la persona lee un registro a la vez |
| `fold` en una columna | El valor de esta columna pasa debajo de su fila. El resto sigue siendo una tabla | Sobran una o dos columnas y la persona compara filas |

Puedes usar los dos en una misma tabla. HTML, Svelte, Astro, React Native y Flutter no los tienen.

"Estrecho" se refiere al ancho del cuadro en el que está la tabla, no al de la ventana. Por eso la misma tabla se ve bien en una página, en un drawer y en la mitad de una vista dividida.

## Vue

```vue
<script setup lang="ts">
import { IButton, ITable, type TableColumn } from '@ispa-tech/element-vue'

defineProps<{ members: { id: number; name: string; email: string; group: string; joined: string }[] }>()
defineEmits<{ edit: [id: number] }>()

const columns: TableColumn[] = [
  { title: 'Name', dataIndex: 'name', key: 'name' },
  { title: 'Email', dataIndex: 'email', key: 'email', fold: 'lg' },
  { title: 'Group', dataIndex: 'group', key: 'group' },
  { title: 'Joined', dataIndex: 'joined', key: 'joined', fold: 'md' },
  { title: 'Actions', key: 'actions', label: false, width: 100 },
]
</script>

<template>
  <ITable stack caption="Members" :columns="columns" :data-source="members" row-key="id" :pagination="false">
    <template #bodyCell="{ column, record }">
      <IButton v-if="column.key === 'actions'" size="sm" :aria-label="`Edit ${record.name}`" @click="$emit('edit', record.id)">Edit</IButton>
    </template>
  </ITable>
</template>
```

## React

```tsx
import { IButton, ITable, type ITableColumn } from '@ispa-tech/element-react'

type Member = { id: number; name: string; email: string; group: string; joined: string }

export function Members({ members, onEdit }: { members: Member[]; onEdit: (id: number) => void }) {
  const columns: ITableColumn<Member>[] = [
    { title: 'Name', dataIndex: 'name' },
    { title: 'Email', dataIndex: 'email', fold: 'lg' },
    { title: 'Group', dataIndex: 'group' },
    { title: 'Joined', dataIndex: 'joined', fold: 'md' },
    {
      title: 'Actions',
      key: 'actions',
      label: false,
      width: 100,
      render: (_, member) => (
        <IButton size="sm" aria-label={`Edit ${member.name}`} onClick={() => onEdit(member.id)}>Edit</IButton>
      ),
    },
  ]
  return <ITable stack caption="Members" columns={columns} dataSource={members} rowKey="id" pagination={false} />
}
```

## Blade

```blade
<x-ispa::table
    stack
    caption="Members"
    row-key="id"
    :data-source="$members"
    :columns="[
        ['title' => 'Name', 'dataIndex' => 'name', 'key' => 'name'],
        ['title' => 'Email', 'dataIndex' => 'email', 'key' => 'email', 'fold' => 'lg'],
        ['title' => 'Group', 'dataIndex' => 'group', 'key' => 'group'],
        ['title' => 'Joined', 'dataIndex' => 'joined', 'key' => 'joined', 'fold' => 'md'],
        ['title' => 'Actions', 'key' => 'actions', 'label' => false, 'width' => 100],
    ]"
>
    @ispaCell('actions')
        <x-ispa::button size="sm" :href="route('members.edit', $record)" aria-label="Edit {{ $record['name'] }}">Edit</x-ispa::button>
    @endIspaCell
</x-ispa::table>
```

`$members` puede ser un paginador de Laravel; consulta [Una página de registros de Eloquent](/getting-started/blade#una-pagina-de-registros-de-eloquent).

## Qué muestra cada ancho

En los tres ejemplos decide el cuadro de la tabla:

| Ancho del cuadro | Lo que ve una persona |
| --- | --- |
| 992 px o más | Una tabla con cinco columnas |
| Desde 768 px | El correo electrónico está debajo de su fila |
| Desde 576 px | La fecha de alta también está ahí |
| Menos de 576 px | Cada miembro es un bloque. El nombre es su primera línea, después van el correo electrónico, el grupo y la fecha con sus etiquetas, y después el botón |

Así que `fold` también define qué columna se pliega primero: `lg` antes que `md`. Una columna sin `fold` se queda hasta que la tabla se apila.

`stack` a solas significa `stack="sm"`, que son 576 px. `md` son 768 px y `lg` son 992 px. Elige el ancho en el que tus columnas quedan demasiado apretadas.

## Etiquetas y nombres

- **La etiqueta de un valor** es el `title` de su columna. Pon un `label` a la columna cuando el título no sea un texto, por ejemplo un icono o una celda propia en el encabezado, o cuando en un teléfono convenga una palabra más corta.
- **`label: false`** da a la celda la línea completa. Úsalo para los botones.
- **La primera columna** da nombre al bloque, así que no tiene etiqueta a menos que pongas una. Coloca primero la columna que identifica un registro.
- **`caption`** da a la tabla un nombre para un lector de pantalla. No se muestra.
- **Los botones de una fila** necesitan un nombre que diga qué registro cambian, como hace `aria-label` más arriba. "Edit" diez veces en una lista no ayuda a nadie que lo escuche.
- Las etiquetas miden 7.5rem de ancho. Para palabras más largas, define `--ispa-table-label: 10rem` en la tabla o en un elemento que la contenga.

## Qué no cambia

Cada valor está una sola vez en la página, en todos los anchos. La tabla cambia su CSS y no su contenido, así que una fila marcada, una fila abierta, un campo en una celda y el foco se conservan cuando la persona gira el teléfono. Un servidor puede generar la tabla sin conocer el ancho.

Cuando la tabla está apilada, su encabezado solo muestra los botones para ordenar y la casilla que selecciona todas las filas. Si no tiene ni unos ni otra, el encabezado queda oculto.

## En un drawer o en un diálogo

No hay que cambiar nada: allí el cuadro de la tabla es estrecho, así que la tabla pliega columnas o se apila aunque la ventana sea ancha. Si la tabla está en una fila flex, dale un ancho con `flex-1` o `w-full`, porque su contenido ya no se lo da.

## Cuándo escribir un diseño propio

En estos casos es mejor un marcado propio:

- Un teléfono muestra datos distintos de los del escritorio, o una imagen.
- El registro es una tarjeta que abre una página al presionarla en cualquier punto.
- La tabla es un calendario, una matriz o una comparación, donde un valor no significa nada sin su fila y su columna. Deja que se desplace.

No generes una tabla y además una lista de tarjetas para ocultar una de las dos con CSS. Cada botón y cada campo estarían entonces dos veces en la página.

## Límites

- `fold` necesita CSS subgrid: Chrome 117, Firefox 71 y Safari 16, o posteriores. Un navegador más antiguo conserva las columnas y desplaza la tabla. `stack` no lo necesita.
- Una tabla con encabezados agrupados no pliega columnas. Sí puede apilarse.
- Las columnas fijas y `scroll.x` solo cuentan mientras se muestra como tabla.
- En Blade, `fold` escribe un atributo `style`. Una Content Security Policy sin `style-src-attr 'unsafe-inline'` lo bloquea. `stack` sí funciona en ese caso.
- En Vue, la propiedad `responsive` de una columna, que ya existía, oculta la columna según el ancho de la ventana, y sus valores no quedan entonces en ninguna parte de la página. Prefiere `fold`.
- Con React, actualiza `@ispa-tech/element-css` junto con el paquete: los estilos de los dos ajustes están en él.

La [tabla](/components/table) tiene la referencia completa, y el patrón [Responsive table](/patterns#responsive-table) tiene una vista previa.
