---
title: Bảng trên điện thoại và trong drawer
description: Hiển thị mỗi bản ghi của bảng thành các cặp nhãn và giá trị khi khung hẹp, hoặc chuyển một vài cột xuống dưới dòng của chúng, trong Vue, React và Blade.
---

Một bảng sáu cột không vừa màn hình điện thoại. Nếu không cài đặt gì, bảng cuộn ngang bên trong khung của nó, và các nút ở cuối dòng nằm khuất ngoài màn hình. Từ bản 2026.12.28, bảng của Vue, React và Blade có hai tùy chọn để giải quyết việc này. Cả hai đều tắt cho tới khi bạn bật:

| Tùy chọn | Khi khung hẹp | Nên dùng khi |
| --- | --- | --- |
| `stack` trên bảng | Mỗi bản ghi thành một khối gồm các cặp nhãn và giá trị | Bảng được xem trên điện thoại và người dùng đọc từng bản ghi một |
| `fold` trên cột | Giá trị của cột này chuyển xuống dưới dòng của nó, phần còn lại vẫn là bảng | Chỉ thừa một, hai cột và người dùng cần so sánh các dòng |

Bạn có thể dùng cả hai trên cùng một bảng. HTML, Svelte, Astro, React Native và Flutter không có hai tùy chọn này.

"Hẹp" ở đây tính theo chiều rộng của khung chứa bảng chứ không phải của cửa sổ. Nhờ vậy, cùng một bảng hiển thị đúng khi nằm trong trang, trong drawer hay trong một nửa màn hình chia đôi.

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

`$members` có thể là một paginator của Laravel, xem [Hiển thị một trang bản ghi từ Eloquent](/getting-started/blade#hien-thi-mot-trang-ban-ghi-tu-eloquent).

## Mỗi chiều rộng hiển thị gì

Trong cả ba ví dụ, chiều rộng của khung chứa bảng quyết định cách hiển thị:

| Chiều rộng của khung | Người dùng thấy gì |
| --- | --- |
| Từ 992 px | Bảng năm cột |
| Từ 768 px | Email nằm dưới dòng của nó |
| Từ 576 px | Ngày tham gia cũng nằm ở đó |
| Dưới 576 px | Mỗi thành viên là một khối. Dòng đầu là tên, tiếp theo là email, nhóm và ngày kèm nhãn, cuối cùng là nút |

Như vậy, `fold` cũng quyết định cột nào chuyển xuống trước, `lg` trước `md`. Cột không có `fold` giữ nguyên cho tới khi bảng chuyển sang dạng xếp dọc.

Chỉ ghi `stack` thì tương đương `stack="sm"`, tức là 576 px. `md` là 768 px và `lg` là 992 px. Bạn chọn mốc mà tại đó các cột của mình bắt đầu quá chật.

## Nhãn và tên

- **Nhãn của một giá trị** là `title` của cột. Bạn đặt thêm `label` cho cột khi title không phải là chữ, chẳng hạn một icon hay một ô tiêu đề tự viết, hoặc khi trên điện thoại cần một từ ngắn hơn.
- **`label: false`** cho ô chiếm cả dòng, phù hợp với ô chứa nút.
- **Cột đầu tiên** là tên của khối nên không có nhãn, trừ khi bạn đặt. Hãy đặt cột dùng để nhận ra bản ghi lên đầu.
- **`caption`** đặt tên cho bảng để trình đọc màn hình đọc, và không được vẽ ra.
- **Các nút trên từng dòng** cần một cái tên cho biết chúng tác động lên bản ghi nào, như `aria-label` trong các ví dụ trên. Mười nút cùng đọc là "Edit" thì người nghe không phân biệt được.
- Nhãn rộng 7.5rem. Nếu chữ dài hơn, bạn đặt `--ispa-table-label: 10rem` trên bảng hoặc trên phần tử cha.

## Những gì không thay đổi

Ở mọi chiều rộng, mỗi giá trị chỉ xuất hiện một lần trên trang. Bảng chỉ đổi CSS chứ không đổi nội dung, nên khi người dùng xoay điện thoại, dòng đã chọn, dòng đang mở, ô nhập trong bảng và focus vẫn còn nguyên. Server render được bảng mà không cần biết chiều rộng.

Khi bảng xếp dọc, phần tiêu đề chỉ còn các nút sắp xếp và ô chọn tất cả các dòng. Nếu bảng không có hai thứ này thì phần tiêu đề được ẩn.

## Trong drawer hoặc hộp thoại

Bạn không phải làm gì thêm. Khung chứa bảng ở đó hẹp, nên bảng tự chuyển cột xuống hoặc xếp dọc dù cửa sổ vẫn rộng. Nếu bảng nằm trong một hàng flex, bạn đặt chiều rộng cho nó bằng `flex-1` hoặc `w-full`, vì lúc này nội dung không còn quyết định chiều rộng của bảng.

## Khi nào nên tự viết layout

Những trường hợp sau nên dùng markup của riêng bạn:

- Điện thoại cần hiển thị thông tin khác với máy tính, hoặc cần một bức ảnh.
- Mỗi bản ghi là một card, bấm vào chỗ nào cũng mở ra một trang.
- Bảng là lịch, ma trận hay bảng so sánh, nơi một giá trị tách khỏi dòng và cột của nó thì không còn ý nghĩa. Hãy để bảng cuộn.

Đừng vẽ cả một bảng lẫn một danh sách card rồi dùng CSS ẩn một trong hai, vì khi đó mỗi nút và mỗi ô nhập đều xuất hiện hai lần trên trang.

## Giới hạn

- `fold` cần CSS subgrid, tức là Chrome 117, Firefox 71, Safari 16 trở lên. Trình duyệt cũ hơn vẫn giữ nguyên các cột và cuộn. `stack` không cần subgrid.
- Bảng có tiêu đề gộp nhóm không dùng được `fold`, nhưng vẫn xếp dọc được.
- Cột cố định và `scroll.x` chỉ có tác dụng khi bảng đang hiển thị dạng bảng.
- Trong Blade, `fold` ghi một thuộc tính `style`, nên Content Security Policy không có `style-src-attr 'unsafe-inline'` sẽ chặn nó. `stack` vẫn hoạt động.
- Trong Vue, tùy chọn cũ `responsive` của cột ẩn cột theo chiều rộng cửa sổ, và khi đó giá trị của cột không còn ở đâu trên trang. Bạn nên dùng `fold`.
- Với React, hãy cập nhật `@ispa-tech/element-css` cùng lúc với package, vì style của hai tùy chọn này nằm trong đó.

Toàn bộ tài liệu tham chiếu nằm ở trang [table](/components/table), còn mẫu [Bảng responsive](/patterns#responsive-table) có bản xem trước.
