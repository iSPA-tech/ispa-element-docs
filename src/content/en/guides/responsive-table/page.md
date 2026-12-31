---
title: A table on a phone and in a drawer
description: Show the records of a table as labels and values in a narrow box, or move single columns under their row, in Vue, React and Blade.
---

A table with six columns does not fit a phone. Without a setting it scrolls sideways inside its own box, and the buttons at the end of a row are off the screen. From 2026.12.28 the table of Vue, React and Blade has two settings for this. Both are off until you turn them on:

| Setting | In a narrow box | Take it when |
| --- | --- | --- |
| `stack` on the table | Every record becomes a block of labels and values | The table is on a phone, and a person reads one record at a time |
| `fold` on a column | The value of this column moves under its row. The rest stays a table | One or two columns are too many, and a person compares rows |

You can use both on one table. HTML, Svelte, Astro, React Native and Flutter do not have them.

"Narrow" is the width of the box that the table stands in, not of the window. The same table is therefore right in a page, in a drawer and in half of a split view.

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

`$members` can be a paginator of Laravel, see [A page of records from Eloquent](/getting-started/blade#a-page-of-records-from-eloquent).

## What each width shows

In the three examples, the box of the table decides:

| Width of the box | What a person sees |
| --- | --- |
| 992 px and more | A table with five columns |
| From 768 px | The email stands under its row |
| From 576 px | The date of joining stands there too |
| Less than 576 px | Each member is a block. The name is its first line, then the email, the group and the date with their labels, then the button |

So `fold` also sets which column goes first: `lg` before `md`. A column without `fold` stays until the table stacks.

`stack` alone means `stack="sm"`, which is 576 px. `md` is 768 px and `lg` is 992 px. Choose the width at which your columns become too tight.

## Labels and names

- **The label of a value** is the `title` of its column. Give the column a `label` when the title is no text, for example an icon or a cell of your own in the head, or when a shorter word is better on a phone.
- **`label: false`** gives the cell the whole line. Use it for buttons.
- **The first column** names the block, so it has no label unless you set one. Put the column that identifies a record first.
- **`caption`** gives the table a name for a screen reader. It is not drawn.
- **The buttons in a row** need a name that says which record they change, as `aria-label` does above. "Edit" ten times in a list helps nobody who hears it.
- Labels are 7.5rem wide. For longer words, set `--ispa-table-label: 10rem` on the table or on a parent.

## What stays the same

Each value is on the page once, at every width. The table changes its CSS and not its content, so a checked row, an open row, a field in a cell and the focus survive when a person turns the phone. A server can draw the table without knowing the width.

When the table is stacked, its head shows only the buttons for sorting and the box that selects all rows. If it has neither, the head is hidden.

## In a drawer or a dialog

Nothing changes: the box of the table is narrow there, so the table folds or stacks although the window is wide. If the table stands in a flex row, give it a width with `flex-1` or `w-full`, because its content no longer gives it one.

## When to write a layout of your own

These cases are better with markup of your own:

- A phone shows other facts than the desktop, or a picture.
- The record is a card that opens a page when it is pressed anywhere.
- The table is a calendar, a matrix or a comparison, where a value means nothing without its row and column. Let it scroll.

Do not draw a table and a list of cards and hide one with CSS. Every button and every field is then on the page twice.

## Limits

- `fold` needs CSS subgrid: Chrome 117, Firefox 71 and Safari 16, or later. An older browser keeps the columns and scrolls. `stack` does not need it.
- A table with grouped heads does not fold. It can stack.
- Fixed columns and `scroll.x` count only while it is drawn as a table.
- In Blade, `fold` writes a `style` attribute. A Content Security Policy without `style-src-attr 'unsafe-inline'` stops it. `stack` works there.
- In Vue, the older `responsive` of a column hides the column by the width of the window, and its values are then nowhere on the page. Prefer `fold`.
- With React, update `@ispa-tech/element-css` together with the package: the styles of both settings are in it.

The [table](/components/table) has the whole reference, and the pattern [Responsive table](/patterns#responsive-table) has a preview.
