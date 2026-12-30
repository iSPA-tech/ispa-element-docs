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

**HTML thuần.** Component được dùng qua class, ví dụ `class="ispa-pagination"`, lấy style từ `@ispa-tech/element-css/<name>.css`. Script của `@ispa-tech/element-html` cần cho các custom element, ví dụ `<ispa-dialog>`, và cho một số component được dùng qua class: nút đóng của alert, tag hoặc badge, các nút trong ô nhập, toggle button, và trạng thái đang xử lý để chặn lần bấm thứ hai.

## `<i-button>` hiện ra như văn bản thường, console báo "Failed to resolve component"

Thẻ này chưa được đăng ký. Có thể plugin chưa được cài, hoặc tên thẻ bị gõ sai (`<i-buton>`). Khi đó Vue render một phần tử không xác định và chỉ cảnh báo ở môi trường development.

Hãy import component theo tên ngay trong file dùng nó, hoặc cài plugin một lần:

```ts
import { IButton } from '@ispa-tech/element-vue'
```

Import theo tên còn giúp bundle nhỏ hơn. Ở ví dụ `vue-admin-list`, JavaScript nặng 814 kB khi dùng plugin và 345 kB khi import theo tên, tính trước khi nén (250 kB và 110 kB với gzip).

## Button hiển thị sai kiểu mà không có cảnh báo

`variant`, `size` và `shape` có kiểu là chuỗi, nên một giá trị sai vẫn qua được bước kiểm tra kiểu và bước build. Từ bản 2026.12.21, trên development server, Vue và React ghi cảnh báo ra console khi gặp `variant` hoặc `size` không được hỗ trợ.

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

Trong lúc chưa thể nâng cấp lên 2026.12.19 trở lên, hãy khai báo kiểu của giá trị trong rule:

```ts
discount: [{ required: true, type: 'number', message: 'Enter a discount' }]
```

Với các loại giá trị khác, hãy dùng `type: 'boolean'`, `'array'`, `'date'` hoặc `'object'`.

## Gửi form mà không có gì xảy ra

Từ bản 2026.12.21, form trong Vue có thể bỏ cuộc giữa một lần gửi. Khi đó form phát `finishFailed` với `outOfDate: true`, và nếu chưa quy tắc nào từ chối gì thì `errorFields` là `[]` và form không hiển thị gì. Nguyên nhân thường gặp là một quy tắc làm một trường thay đổi ở mọi lượt kiểm tra, ví dụ ghi vào model một bộ đếm, thời gian hoặc `status = 'checking'`. Giá trị không đọc hoặc không so sánh được, vì một getter hoặc `format()` bên trong nó ném lỗi, cũng kết thúc lần gửi theo cùng cách đó, và console nêu tên lỗi.

Hãy để loại trạng thái này bên ngoài các trường của form, và xử lý sự kiện:

```vue
<script setup lang="ts">
import { reactive } from 'vue'
import { IButton, IForm, IFormItem, IInput, IToast, message, type ValidateErrorInfo } from '@ispa-tech/element-vue'

const model = reactive({ title: '' })
const rules = { title: [{ required: true }] }

function save(values: Record<string, unknown>) {
  // Send `values`, not `model`.
}

function onFinishFailed({ outOfDate }: ValidateErrorInfo) {
  // Refused fields show their messages in the form. With `outOfDate` the form may show nothing.
  if (outOfDate) message.warning('The form changed while it was being checked. Please submit again.')
}
</script>

<template>
  <i-toast />
  <i-form :model="model" :rules="rules" @finish="save" @finish-failed="onFinishFailed">
    <i-form-item label="Title" name="title"><i-input v-model="model.title" /></i-form-item>
    <i-button native-type="submit" variant="primary">Save</i-button>
  </i-form>
</template>
```

## Khoảng ngày hoặc khoảng giờ gõ tay bị đổi chỗ với giá trị cũ

Lỗi này xảy ra ở các phiên bản đến 2026.12.19, với picker chọn khoảng ngày và với picker chọn khoảng giờ có đổi chỗ hai giờ. Khi bạn gõ một khoảng mới đè lên khoảng cũ, giá trị bắt đầu nằm sau giá trị kết thúc cũ (hoặc giá trị kết thúc nằm trước giá trị bắt đầu cũ) bị đổi chỗ ngay khi bạn nhấn Enter, nên giá trị cũ chiếm chỗ của giá trị vừa gõ.

Hãy nâng cấp lên 2026.12.21 trở lên. Ở các bản này, giá trị gõ trước sẽ chờ trong trường của nó cho đến khi bạn gõ giá trị còn lại.

## Rule của form lỗi trong Vitest với thông báo "Schema is not a constructor"

Lỗi này xảy ra ở các phiên bản đến 2026.12.17. Hãy nâng cấp lên 2026.12.18 trở lên. Nếu chưa thể nâng cấp, hãy khai báo inline cho các package trong cấu hình Vitest:

```ts
test: { server: { deps: { inline: [/@ispa-tech/] } } }
```
