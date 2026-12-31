---
title: Bắt đầu với Astro
description: Dùng component trong trang Astro. Component tạo HTML thuần trên server và chỉ kèm phần CSS mà trang cần.
---

Package Astro có {% component-count platform="astro" /%} component, chạy với Astro 5 trở lên. HTML thuần được tạo ra khi trang được build hoặc khi có người mở trang, nên trang có đủ nội dung mà không cần script. Dự án cũng không cần framework giao diện, Tailwind CSS hay CSS reset.

## Cài đặt

```bash
npm install --save-exact @ispa-tech/element-astro
```

Bạn không phải thiết lập gì thêm. Mỗi component mang theo file CSS của nó, và Astro chỉ đưa vào trang phần CSS của những component có mặt ở đó. File script nặng 48 kB sau khi nén gzip, được nạp một lần và chỉ trên những trang có component cần đến.

## Dùng component

```html
---
// src/pages/index.astro
import { IButton, IModal, ISelect } from '@ispa-tech/element-astro'

const cities = [
  { value: 'hue', label: 'Hue' },
  { value: 'hanoi', label: 'Hanoi' },
]
---

<html lang="en" data-theme="light">
  <head>
    <meta charset="utf-8" />
    <title>Orders</title>
  </head>
  <body>
    <ISelect name="city" aria-label="City" showSearch options={cities} />
    <IButton commandfor="terms" command="show-modal">Terms</IButton>
    <IModal id="terms" title="Terms">Orders are sent on weekdays.</IModal>
  </body>
</html>
```

Tên prop giống package React. Các thuộc tính như `name`, `required` và `aria-label` được đưa vào ô nhập gốc bên trong, còn `class` và `style` nằm trên phần tử bao ngoài.

## Giá trị và event

Component Astro không giữ trạng thái trên trình duyệt. Sau khi trang tải xong, component chỉ còn là markup của [package HTML thuần](/getting-started/html), nên script của bạn đọc giá trị như với mọi form khác:

```html
<script>
  const city = document.querySelector<HTMLSelectElement>('select[name="city"]')
  city?.addEventListener('change', () => console.log(city.value))
</script>
```

- **Không có `onChange`.** Hàm truyền qua prop không bao giờ xuống tới trình duyệt, vì vậy bạn cần lắng nghe event trong `<script>`.
- **Modal và drawer.** Button mở hộp thoại bằng `commandfor` và `command="show-modal"`, còn script thì gọi `showModal()`. Khi người dùng bấm OK, modal đóng lại với `returnValue` là `ok`.
- **Table.** Việc sắp xếp và chọn hàng diễn ra trên trình duyệt. Để phân trang, bạn dùng `paginate()` của Astro cùng với `IPagination`, component này tạo ra các liên kết. [Ứng dụng mẫu](https://github.com/iSPA-tech/ispa-element/tree/main/examples/astro) làm theo cách này.
- **View transitions** hoạt động ngay, không cần gọi hàm nào.

## Form

`IForm` kiểm tra các ô nhập theo quy tắc của trình duyệt và hiển thị thông báo lỗi ngay bên dưới ô. Dù vậy, server vẫn phải tự kiểm tra dữ liệu nhận được.

```html
<IForm method="post">
  <IFormItem for="mail" label="Email" required help="">
    <IInput id="mail" name="email" type="email" required data-value-missing="Enter your email" />
  </IFormItem>
  <IButton type="submit" variant="primary">Send</IButton>
</IForm>
```

Khi một nút gửi của form đang ở trạng thái `loading` (`aria-busy="true"`), form không thể gửi thêm lần nữa, dù người dùng bấm một nút gửi khác, nhấn Enter trong ô nhập hay mã của bạn gọi `requestSubmit()`.

Từ bản 2026.12.25, khi người dùng gõ ngày hoặc giờ không đọc được, nội dung đó vẫn nằm trong ô kèm lý do, và form không được gửi. Nếu trang gửi dữ liệu bằng script, bạn cần lắng nghe `ispa:text-error` và chỉ lưu khi lý do là chuỗi rỗng.

## Nội dung có markup

Những prop nhận nội dung React trong package React thì ở đây nhận một chuỗi, hoặc một slot cùng tên. Với danh sách, mỗi mục lấy nội dung từ slot có tên trùng với `key` của mục đó:

```html
<ICard>
  <h2 slot="title">Orders</h2>
  Three orders wait for you.
</ICard>

<ITabs items={[{ key: 'new', label: 'New' }, { key: 'all', label: 'All' }]}>
  <p slot="new">Two new orders.</p>
  <p slot="all">Forty orders.</p>
</ITabs>
```

## Chữ hiển thị và ngôn ngữ

Các dòng chữ có sẵn trong component là tiếng Anh. Bạn có thể thay chúng cho mọi trang bằng một middleware. Tên các key có trong bảng Chuỗi văn bản trên trang của từng component:

```ts
// src/middleware.ts
import { defineMiddleware } from 'astro:middleware'

export const onRequest = defineMiddleware(({ locals }, next) => {
  locals.ispaTexts = { 'ispa.modal.close': 'Đóng', 'ispa.datepicker.today': 'Hôm nay' }
  return next()
})
```

Những phần chỉ mở ra trên trình duyệt, như lịch chọn ngày, cũng đọc bộ chữ này, nhưng lấy từ `<html>`:

```html
<html lang="vi" data-ispa-texts={JSON.stringify(Astro.locals.ispaTexts)}>
```

Số và ngày hiển thị theo prop `locale` của component. Nếu không có prop này, chúng theo cấu hình định tuyến i18n của Astro.

## Chế độ tối và màu của bạn

Bạn đặt `data-theme="dark"` trên `<html>`. Trang [Theming](/guides/theming) hướng dẫn cách đổi theo hệ điều hành và cách đặt màu riêng.

## Khác với package React

- `IStatStrip` nhận các ô số liệu qua `items`.
- Khi `ITimeline` có `progress`, từng mục bên trong cũng cần `progress`.
- `ITable` không tự phân trang và không có trạng thái đang tải.
- `IDescriptions` chỉ nhận một số cột cố định, không đặt được số cột riêng cho từng chiều rộng màn hình.
