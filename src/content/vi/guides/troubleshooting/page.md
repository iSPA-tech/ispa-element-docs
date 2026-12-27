---
title: Xử lý sự cố
description: Những lỗi dễ mắc khi dùng iSPA Element nhưng khó nhận ra, kèm nguyên nhân và cách sửa.
---

Mỗi mục dưới đây là một lỗi bạn có thể gặp với phiên bản đã phát hành. Nguyên nhân được nêu trước, cách sửa nêu sau.

## Component hiển thị nhưng không có style

**Vue.** Tailwind chỉ tạo những class mà nó tìm thấy. Hãy khai báo package là một nguồn trong file CSS đầu vào, với đường dẫn tương đối tính từ chính file đó:

```css
@source "../node_modules/@ispa-tech/element-vue/dist";
```

**Blade.** Các view và plugin Alpine là hai nguồn riêng. Nếu thiếu nguồn thứ hai, hộp thoại của `$ispaConfirm` sẽ mở ở góc trang, hẹp và có lớp nền rất mờ, vì các class của nó được gán từ JavaScript:

```css
@source "../../vendor/ispa-tech/element-blade/resources/views";
@source "../../node_modules/@ispa-tech/element-alpine/dist/classes.txt";
```

Đường dẫn được tính từ `resources/css/app.css`. Laravel lưu lại view đã biên dịch, nên trang có thể vẫn hiển thị đúng nhờ bản build cũ dù dòng `@source` đang sai. Hãy chạy `php artisan view:clear` trước khi build rồi kiểm tra lại.

**HTML thuần.** Component được dùng qua class, ví dụ `class="ispa-pagination"`, lấy style từ `@ispa-tech/element-css/<name>.css`. Script của `@ispa-tech/element-html` chỉ cần cho các custom element, ví dụ `<ispa-dialog>`.

## `<i-button>` hiện ra như văn bản thường, console báo "Failed to resolve component"

Thẻ này chưa được đăng ký. Có thể plugin chưa được cài, hoặc tên thẻ bị gõ sai (`<i-buton>`). Khi đó Vue render một phần tử không xác định và chỉ cảnh báo ở môi trường development.

Hãy import component theo tên ngay trong file dùng nó, hoặc cài plugin một lần:

```ts
import { IButton } from '@ispa-tech/element-vue'
```

Import theo tên còn giúp bundle nhỏ hơn. Ở ví dụ `vue-admin-list`, khi chuyển từ plugin sang import theo tên, JavaScript giảm từ 812 kB xuống 345 kB.

## Button hiển thị sai kiểu mà không có cảnh báo

`variant`, `size` và `shape` có kiểu là chuỗi, nên một giá trị sai vẫn qua được bước kiểm tra kiểu và bước build. Từ bản phát hành tiếp theo, trên development server, Vue và React ghi cảnh báo ra console khi gặp `variant` hoặc `size` không được hỗ trợ.

| Bạn viết | Kết quả hiển thị | Nên viết |
|---|---|---|
| `variant="nonsense"` | Kiểu màu xám | Một variant có trên [trang button](/components/button) |
| `size="small"`, `size="large"` | Kích thước base (32px) | `xs`, `sm`, `base`, `md` hoặc `lg` |
| `type="primary"` | Kiểu mặc định; `type` không phải là prop | `variant="primary"` |
| `html-type="submit"` | Không có tác dụng; thuộc tính bị bỏ qua | `native-type="submit"` |

Hai dòng cuối là cách viết của Ant Design Vue. Package `@ispa-tech/element-codemod` có thể chuyển đổi các chỗ này.

## Thông báo của trình duyệt hiện ra thay cho thông báo của form

Khi form có control gốc mang `type="email"` hoặc `required`, trình duyệt sẽ kiểm tra trước. Trình duyệt hiện thông báo riêng theo ngôn ngữ của trình duyệt, form không được gửi và `finishFailed` không được phát, nên thông báo trong các rule của bạn không xuất hiện.

Hãy thêm `novalidate` vào form. Khi đó thư viện kiểm tra các rule, hiện thông báo của bạn bên dưới trường và gắn thông báo với trường đó cho trình đọc màn hình:

```html
<i-form :model="model" :rules="rules" novalidate @finish="save">
```

Trong cả hai trường hợp, dữ liệu sai đều không được gửi đi.

## Trường số bắt buộc báo là đang trống, và form không được gửi

Lỗi này xảy ra với package Vue ở các phiên bản từ 2026.12.11 đến 2026.12.18. Form item có `label` hoặc `name` và có rule chỉ ghi `required` sẽ từ chối giá trị không phải văn bản: số, boolean, danh sách, ngày hoặc object. Rule ghi `required: false` cũng bị như vậy. Form item hiện thông báo của rule, hoặc "is not a string", dù trường đã có giá trị.

Trong lúc chưa thể nâng cấp lên bản phát hành sau 2026.12.18, hãy khai báo kiểu của giá trị trong rule:

```ts
discount: [{ required: true, type: 'number', message: 'Enter a discount' }]
```

Với các loại giá trị khác, hãy dùng `type: 'boolean'`, `'array'`, `'date'` hoặc `'object'`.

## Khoảng ngày hoặc khoảng giờ gõ tay bị đổi chỗ với giá trị cũ

Lỗi này xảy ra ở các phiên bản đến 2026.12.18, với picker chọn khoảng ngày và với picker chọn khoảng giờ có đổi chỗ hai giờ. Khi bạn gõ một khoảng mới đè lên khoảng cũ, giá trị bắt đầu nằm sau giá trị kết thúc cũ (hoặc giá trị kết thúc nằm trước giá trị bắt đầu cũ) bị đổi chỗ ngay khi bạn nhấn Enter, nên giá trị cũ chiếm chỗ của giá trị vừa gõ.

Hãy nâng cấp lên bản phát hành sau 2026.12.18. Ở bản đó, giá trị gõ trước sẽ chờ trong trường của nó cho đến khi bạn gõ giá trị còn lại.

## Rule của form lỗi trong Vitest với thông báo "Schema is not a constructor"

Lỗi này xảy ra ở các phiên bản đến 2026.12.17. Hãy nâng cấp lên 2026.12.18 trở lên. Nếu chưa thể nâng cấp, hãy khai báo inline cho các package trong cấu hình Vitest:

```ts
test: { server: { deps: { inline: [/@ispa-tech/] } } }
```
