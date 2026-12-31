---
title: Bắt đầu với Svelte và SvelteKit
description: Dùng component trong Svelte 5 với binding, snippet và form action.
---

Package Svelte có {% component-count platform="svelte" /%} component, chạy với Svelte 5.57 trở lên, dù bạn có dùng SvelteKit hay không. Component render được trên server, và dự án không cần Tailwind CSS hay CSS reset.

## Cài đặt

```bash
npm install --save-exact @ispa-tech/element-svelte
```

Bạn không phải thiết lập gì thêm. Mỗi component mang theo file CSS của nó, và Vite chỉ đưa vào trang phần CSS của những component có mặt ở đó. File script nặng 48 kB sau khi nén gzip, chỉ được tải khi trang có component cần đến, và tải sau khi trang đã hiện.

## Dùng component

```html
<script lang="ts">
  import { IButton, IModal, ISelect } from '@ispa-tech/element-svelte'

  let city = $state<string>()
  let open = $state(false)
  const cities = [
    { value: 'hue', label: 'Hue' },
    { value: 'hanoi', label: 'Hanoi' },
  ]
</script>

<ISelect bind:value={city} aria-label="City" showSearch options={cities} />
<IButton onclick={() => (open = true)}>Order</IButton>
<IModal bind:open title="Place this order?" onok={() => console.log(city)}>It goes to {city}.</IModal>
```

- **Binding.** Bạn bind được mọi thứ mà người dùng có thể thay đổi, gồm `value`, `checked`, `open`, tab `active`, trang `current` và các hàng `selected`. Nếu bạn không bind, component tự giữ giá trị.
- **Event** là các hàm đặt tên theo kiểu Svelte, như `onchange`, `onselect`, `onok`, `ondismiss`.
- **Thuộc tính** như `name`, `required` và `aria-label` được đưa vào ô nhập gốc, còn `class` và `style` nằm trên phần tử bao ngoài.
- **Modal biết chờ.** Khi `onok` trả về `false`, hoặc trả về một promise cho kết quả `false`, modal vẫn mở. Trong lúc chờ promise, button ở trạng thái đang xử lý.

## Form

Mỗi ô nhập gửi giá trị theo `name`, nên form action của SvelteKit đọc được từ `request.formData()`. `IForm` kiểm tra các ô nhập theo quy tắc của trình duyệt và hiển thị thông báo lỗi ngay bên dưới ô. Dù vậy, server vẫn phải tự kiểm tra dữ liệu nhận được.

```html
<IForm method="post">
  <IFormItem for="mail" label="Email" required help="">
    <IInput id="mail" name="email" type="email" required data-value-missing="Enter your email" />
  </IFormItem>
  <IButton type="submit" variant="primary">Send</IButton>
</IForm>
```

Khi một nút gửi của form đang ở trạng thái `loading`, form không thể gửi thêm lần nữa, dù người dùng bấm một nút gửi khác, nhấn Enter trong ô nhập hay mã của bạn gọi `requestSubmit()`. Lần bấm làm `loading` bật lên thì vẫn gửi form như bình thường.

`onok` của modal có thể trả về một promise. Trong lúc chờ promise, nút OK ở trạng thái đang xử lý và người dùng không đóng được hộp thoại. Khi promise thành công, hộp thoại đóng lại. Còn nếu promise bị reject hoặc cho kết quả `false`, hộp thoại vẫn mở và bạn cần tự hiển thị lỗi:

```html
<IModal bind:open title="Rename the tag" onok={saveTag}>
  <IInput bind:value={name} aria-label="Name" />
</IModal>
```

Từ bản 2026.12.25, khi người dùng gõ ngày hoặc giờ không đọc được, nội dung đó vẫn nằm trong ô kèm lý do, và form không được gửi. Nếu trang gửi dữ liệu bằng script, bạn cần lắng nghe `ontexterror` và chỉ lưu khi lý do là chuỗi rỗng.

## Nội dung có markup

Tên prop giống package React. Những prop nhận nội dung React trong package React thì ở đây nhận một chuỗi hoặc một snippet. Với table, bạn viết nội dung các ô bằng một snippet:

```html
<script lang="ts">
  import { ITable, ITag, type ITableColumn } from '@ispa-tech/element-svelte'

  const orders = [
    { id: 1041, paid: true },
    { id: 1042, paid: false },
  ]
  const columns = [
    { title: 'Order', dataIndex: 'id' },
    { title: 'State', dataIndex: 'paid' },
  ]
</script>

{#snippet cell(order: (typeof orders)[number], column: ITableColumn, value: unknown)}
  {#if column.dataIndex === 'paid'}
    <ITag color={order.paid ? 'success' : 'warning'}>{order.paid ? 'Paid' : 'Open'}</ITag>
  {:else}
    {value}
  {/if}
{/snippet}

<ITable rowKey="id" dataSource={orders} {columns} {cell} />
```

Snippet này áp dụng cho mọi ô trong table, nên bạn cần giữ nhánh `{value}`, nếu không các cột còn lại sẽ trống.

## Chữ hiển thị và ngôn ngữ

Các dòng chữ có sẵn trong component là tiếng Anh. Bạn thay chúng trong layout của website. Tên các key có trong bảng Chuỗi văn bản trên trang của từng component:

```html
<!-- src/routes/+layout.svelte -->
<script lang="ts">
  import { setTexts } from '@ispa-tech/element-svelte'

  let { children } = $props()
  setTexts({ 'ispa.modal.close': 'Đóng', 'ispa.datepicker.today': 'Hôm nay' })
</script>

{@render children()}
```

Những phần chỉ mở ra trên trình duyệt, như lịch chọn ngày, cũng đọc bộ chữ này, nhưng dưới dạng JSON trong `data-ispa-texts` trên `<html>`, ở file `src/app.html`:

```html
<html lang="vi" data-ispa-texts='{"ispa.modal.close": "Đóng", "ispa.datepicker.today": "Hôm nay"}'>
```

Số và ngày hiển thị theo prop `locale` của component, nếu không có thì theo `lang` của trang. Server không biết giá trị `lang` này, nên khi trang không dùng tiếng Anh, bạn hãy truyền `locale` cho các component có hiển thị số. Nếu không, cách viết số sẽ thay đổi lúc script khởi động.

## Chế độ tối và màu của bạn

Bạn đặt `data-theme="dark"` trên `<html>`. Trang [Theming](/guides/theming) hướng dẫn cách đổi theo hệ điều hành và cách đặt màu riêng.

## Khác với package React

- `IStatStrip` nhận các ô số liệu qua `items`.
- `rootId` là id của phần tử bao ngoài ô chọn ngày giờ, còn `id` là id của ô nhập bên trong.

Trong repository có [một ứng dụng SvelteKit nhỏ](https://github.com/iSPA-tech/ispa-element/tree/main/examples/sveltekit) với form, table và drawer để bạn tham khảo.
