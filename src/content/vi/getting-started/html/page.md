---
title: Bắt đầu với HTML thuần
description: Dùng component trên bất kỳ trang nào chỉ với một file CSS và một file script, không cần framework hay bước build.
---

`@ispa-tech/element-html` gồm một file CSS và một file script, dành cho các trang không dùng framework như website tĩnh, theme PHP hoặc WordPress, trang dùng htmx hay trang báo cáo. Package có {% component-count platform="html" /%} component và không đòi hỏi bước build, Tailwind CSS hay CSS reset.

Nếu muốn làm cả một trang từ thư mục trống, hãy theo bài [CRUD đầu tiên với HTML thuần](/guides/first-crud-html).

## Dùng thử

Bạn lưu đoạn sau thành một file rồi mở bằng trình duyệt:

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>iSPA Element</title>
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@ispa-tech/element-html@2026.12.28/dist/element.css" />
    <script src="https://cdn.jsdelivr.net/npm/@ispa-tech/element-html@2026.12.28/dist/element.iife.js" defer></script>
  </head>
  <body>
    <span class="ispa-badge ispa-badge--success ispa-badge--md">Paid</span>

    <ispa-copy-button value="ORDER-1042" label="Copy the order number"></ispa-copy-button>

    <ispa-popconfirm question="Delete this order?" ok-text="Delete" danger>
      <button type="button" class="ispa-button ispa-button--danger ispa-button--base" id="delete">Delete</button>
    </ispa-popconfirm>

    <script>
      // The click arrives only after the question was answered with OK.
      document.querySelector('#delete').addEventListener('click', (event) => {
        event.target.textContent = 'Deleted'
      })
    </script>
  </body>
</html>
```

Bạn nên giữ số phiên bản trong địa chỉ, để khi có bản phát hành mới, trang không tự thay đổi trước khi bạn kịp thử.

## Cài đặt

**Đặt trên server của bạn.** Bạn tải package npm về một lần rồi chép hai file của nó vào website, ở ví dụ này là vào thư mục `assets`:

```bash
npm install --save-exact @ispa-tech/element-html@2026.12.28
cp node_modules/@ispa-tech/element-html/dist/element.css node_modules/@ispa-tech/element-html/dist/element.iife.js assets/
```

Sau đó trang nạp hai file từ thư mục này:

```html
<link rel="stylesheet" href="/assets/element.css" />
<script src="/assets/element.iife.js" defer></script>
```

**Dùng với bundler:**

```bash
npm install --save-exact @ispa-tech/element-html
```

```js
import '@ispa-tech/element-html'
import '@ispa-tech/element-html/element.css'
```

| File | Sau khi nén gzip | Nội dung |
| --- | --- | --- |
| `element.css` | 28 kB | Token cho chế độ sáng và tối, cùng kiểu dáng của mọi component |
| `element.iife.js`, hoặc `element.js` dạng module | 48 kB | Script xử lý thao tác. Chỉ nạp một trong hai file. |

## Cách component hoạt động

Markup do bạn tự viết, nên nội dung đã có trên trang trước khi script chạy. Component chia thành bốn loại:

| Loại | Component | Khi không có script |
| --- | --- | --- |
| Chỉ gồm class | Button, badge, tag, card, steps, timeline, tiến độ, số liệu, phân trang, checkbox, radio, switch, đánh giá sao và một số component khác | Vẫn như vậy, chỉ khác là nút đóng của tag và badge không có tác dụng, còn button đang xử lý vẫn bấm được |
| Phần tử có sẵn của trình duyệt, được bổ sung thêm | Modal và drawer (`<dialog>`), popover, collapse (`<details>`), ô nhập chữ, ô số | Vẫn mở và gửi giá trị được, nhưng thiếu lớp nền tối, phần khóa cuộn trang và các nút trong ô nhập. |
| Thẻ bao quanh phần tử có sẵn | Select có tìm kiếm, ô chọn ngày giờ, slider, tab, table, tree, lightbox, popconfirm | Các phần tử có sẵn vẫn hoạt động: select và lịch của trình duyệt, danh sách thường, liên kết tới ảnh |
| Thẻ tự tạo nội dung | Nút copy, tooltip, mã QR, số đếm, đồng hồ đếm ngược | Không hiển thị. Riêng mã QR, số đếm và đồng hồ đếm ngược hiện phần bạn viết bên trong thẻ. |

Khi không có script, popconfirm không hỏi lại mà nút được bấm sẽ thực hiện công việc ngay. Vì vậy, trước khi xóa dữ liệu không khôi phục được, bạn nên hỏi lại một lần nữa ở phía server.

Bạn có thể sao chép markup từ các [trang component](/components) bằng cách chọn nền tảng HTML rồi mở phần mã của ví dụ. Mỗi component có một class cho kiểu và một class cho cỡ. Nếu phần tử con thay đổi theo kiểu hoặc cỡ thì phần tử đó cũng có class riêng.

## Trạng thái đến từ thuộc tính

Component không có class nào cho trạng thái "bị khóa" hay "đang bật". Kiểu dáng được quyết định bởi chính những thuộc tính mà trình đọc màn hình sử dụng:

| Thuộc tính | Đặt trên | Hiển thị |
| --- | --- | --- |
| `disabled` | Button, ô nhập | Mờ đi |
| `aria-busy="true" aria-disabled="true"` | Button | Đang xử lý. Button vẫn giữ focus nhưng không nhận thao tác bấm. |
| `aria-invalid="true"` | Ô nhập | Viền đỏ |
| `checked` | Checkbox, radio, switch, chip, sao | Đang bật |
| `aria-pressed="true"` | Toggle button | Đang bật |
| `aria-current="page"` | Liên kết trong phần phân trang | Trang đang xem |
| `hidden` | Mọi component | Ẩn |

## Form

Giá trị của component luôn là giá trị của ô nhập gốc bên trong. Form gửi giá trị này theo `name`, và bạn vẫn nhận các event `input`, `change` quen thuộc từ ô đó.

Khi script của bạn đặt lại giá trị hoặc đổi markup bên trong một thẻ, hãy gọi `refresh()` trên thẻ đó. Nếu không, thẻ vẫn hiển thị nội dung cũ:

```js
const city = document.querySelector('#city')
city.value = 'hue'
city.closest('ispa-select').refresh()
```

Nếu đặt `<ispa-form>` bao quanh `<form>`, các ô nhập sẽ được kiểm tra theo quy tắc của trình duyệt và thông báo lỗi hiện ngay bên dưới ô:

```html
<ispa-form>
  <form method="post" action="/subscribe">
    <div class="ispa-form-item ispa-form-item--vertical ispa-form-item--default">
      <label class="ispa-form-item__label ispa-form-item__label--vertical" for="mail">Email</label>
      <div class="ispa-form-item__body">
        <span class="ispa-input ispa-input--base ispa-input--default ispa-input--full">
          <span class="ispa-input__field ispa-input__field--base ispa-input__field--default">
            <input class="ispa-input__input" type="email" id="mail" name="email" required data-value-missing="Enter your email" />
          </span>
        </span>
        <div class="ispa-form-item__help ispa-form-item__help--default"></div>
      </div>
    </div>
    <button type="submit" class="ispa-button ispa-button--primary ispa-button--base">Send</button>
  </form>
</ispa-form>
```

Dù vậy, server vẫn phải tự kiểm tra dữ liệu nhận được.

Khi một nút gửi của form có `aria-busy="true"`, script không cho gửi form thêm lần nữa, dù người dùng bấm một nút gửi khác, nhấn Enter trong ô nhập hay mã của bạn gọi `requestSubmit()`. Bạn cần gỡ thuộc tính này khi xử lý xong. Riêng `form.submit()` không bị chặn.

Từ bản 2026.12.25, khi người dùng gõ ngày hoặc giờ không đọc được, nội dung đó vẫn nằm trong ô kèm lý do, và form không được gửi. Nếu trang gửi dữ liệu bằng script, bạn cần lắng nghe `ispa:text-error` và chỉ lưu khi lý do là chuỗi rỗng.

## Hộp thoại

Bạn không cần viết script để mở hộp thoại, chỉ cần thêm hai thuộc tính cho button. Trên trình duyệt chưa hỗ trợ hai thuộc tính này, script của package sẽ làm thay:

```html
<button type="button" class="ispa-button ispa-button--default ispa-button--base" commandfor="terms" command="show-modal">
  Terms
</button>
```

`command="close"` đóng hộp thoại và trả về `value` của button, còn `command="request-close"` là hủy hộp thoại. [Trang modal](/components/modal) có markup đầy đủ.

## Event

Event của các thẻ có bubble và có tên bắt đầu bằng `ispa:`. Với một số event, trang có thể trả lời sau bằng một promise, và button giữ trạng thái đang xử lý cho đến khi promise hoàn tất.

```js
document.querySelector('#publish').addEventListener('ispa:confirm', (event) => {
  event.detail.wait(fetch('/publish', { method: 'POST' }))
})
```

[README của package](https://github.com/iSPA-tech/ispa-element/tree/main/packages/html#readme) liệt kê mọi thẻ cùng thuộc tính và event của từng thẻ.

## Nội dung được thêm sau

Khi htmx, hiệu ứng chuyển trang hoặc script của bạn thêm nội dung vào trang, component trong đó hoạt động ngay mà không cần gọi hàm nào.

## Chữ hiển thị và ngôn ngữ

Các dòng chữ có sẵn trong thẻ là tiếng Anh. Muốn thay chúng, bạn dùng thuộc tính `data-ispa-texts`, đặt trên `<html>` để áp dụng cho cả trang hoặc đặt trên một thẻ riêng. Tên các key có trong bảng Chuỗi văn bản trên trang của từng component:

```html
<html lang="vi" data-ispa-texts='{"ispa.datepicker.today": "Hôm nay", "ispa.popconfirm.cancel": "Hủy"}'>
```

Ngày, số và tên tháng hiển thị theo ngôn ngữ trong `lang`.

## Chế độ tối và màu của bạn

Bạn đặt `data-theme="dark"` trên `<html>`. Component không tự đổi theo cài đặt của hệ điều hành, và file CSS cũng không tô màu phần trang bên ngoài component. Trang [Theming](/guides/theming) hướng dẫn cách làm cả hai.
