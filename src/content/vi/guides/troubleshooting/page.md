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

## Phím Enter chọn hoặc lưu ngay khi đang gõ tiếng Việt

**Nguyên nhân.** Với Telex, pinyin và các bộ gõ tương tự, Enter có thể là phím kết thúc một từ. Các bản đến 2026.12.25 có thể hiểu đó là phím Enter dành cho trang: chọn một mục, thêm tag, lưu hoặc tìm kiếm.

**Cách sửa.** Cập nhật lên bản NEXT_RELEASE trở lên. Trong hàm xử lý phím do bạn viết, hãy bỏ qua phím này. Safari gửi phím sau khi từ đã kết thúc, nên cần kiểm tra cả key code:

```ts
if (event.isComposing || event.keyCode === 229) return
```

## Tìm kiếm bắt đầu chậm, hoặc không bắt đầu, trên điện thoại

**Nguyên nhân.** Nhiều bàn phím điện thoại ghép chữ cho mọi từ, kể cả tiếng Anh, nên trong lúc gõ, đoạn chữ được coi là chưa hoàn chỉnh. Từ bản NEXT_RELEASE, select, auto-complete và cascader của Vue, React và Blade gọi `search` khi từ đã gõ xong, hoặc khi chữ giữ nguyên trong 400 ms. Vì vậy, độ trễ ngắn là bình thường.

`IInput` của Vue không phát giá trị, `input` hay `change` cho đến khi từ được gõ xong. Tìm kiếm gắn với ô này chỉ bắt đầu từ lúc đó.

**Cách sửa.** Với danh sách lựa chọn lấy từ server, hãy dùng event `search` của [select](/components/select) hoặc [auto-complete](/components/auto-complete) thay cho phần tìm kiếm tự viết. Nếu hàm tự viết chỉ đợi `compositionend`, người dùng dừng giữa chừng một từ sẽ không thấy kết quả nào: hãy tìm cả khi chữ không đổi trong một lúc.

## `await form.validate()` reject với thông báo "Vui lòng nhập xong ô này trước"

**Nguyên nhân.** Từ bản NEXT_RELEASE, hàm reject khi ô đang focus của form Vue chứa chữ chưa trở thành giá trị: số ngoài giới hạn, chuỗi không phải là số, màu chưa được nhận, hoặc tag chưa nhập xong. Nếu resolve, bạn sẽ nhận giá trị cũ. Chữ trong ô được giữ nguyên và ô không hiện lỗi. Thông báo tiếng Anh là "Finish typing in this field first".

**Cách sửa.** Coi lần reject này là "chưa xong" và chưa lưu gì. Mục tương ứng nằm trong `errorFields`:

```ts
try {
  const values = await form.value.validate()
  await save(values)
} catch {
  // Chưa có gì để lưu.
}
```

Nếu muốn lưu đúng nội dung người dùng đã gõ, hãy gửi form: khi gửi, nội dung này được đọc trước. Thông báo dùng khóa chuỗi `ispa.form.unfinished`.

## Hai package iSPA Element khác số phiên bản

**Nguyên nhân.** Một package đã được cập nhật riêng. Các package của một bản phát hành mang cùng số và được viết để đi cùng nhau: `@ispa-tech/element-react` yêu cầu đúng phiên bản `@ispa-tech/element-css` trùng với nó, nên npm dừng và báo `ERESOLVE`; còn view Blade của bản này chạy với script của bản khác có thể vẫn giữ các lỗi cũ.

**Cách sửa.** Đưa mọi package về cùng một số. Từ bản NEXT_RELEASE, công cụ chỉ ra chỗ lệch và ghim lại, xem [Nâng cấp](/guides/upgrading):

```bash
npx @ispa-tech/element-codemod check
```

Với package Composer `ispa-tech/element-blade`, công cụ chỉ báo cáo. Hãy đổi bằng lệnh `composer require ispa-tech/element-blade:<version>`.

