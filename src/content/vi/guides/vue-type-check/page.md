---
title: Kiểm tra tên prop trong template Vue
description: Dùng checkUnknownProps để vue-tsc báo các prop không tồn tại. Trang này nêu những lỗi tùy chọn phát hiện được, những lỗi bị bỏ qua và cách thử trước khi bật.
---

Theo mặc định, template Vue chấp nhận cả những thuộc tính mà component không khai báo. Vì vậy, một prop viết sai tên vẫn qua được bước kiểm tra kiểu, còn giá trị của prop đó trở thành một thuộc tính trong HTML. Tùy chọn `checkUnknownProps` của bộ công cụ biên dịch Vue giúp `vue-tsc` báo các tên như vậy. Tùy chọn này mặc định tắt và iSPA Element vẫn hoạt động bình thường khi không bật.

Các kết quả trong trang này được kiểm tra với Vue 3.5.47 và vue-tsc 3.4.1.

## Bật tùy chọn

Thêm tùy chọn vào file cấu hình TypeScript áp dụng cho các file `.vue`. Trong nhiều dự án Vite, đó là file `tsconfig.app.json`:

```json
{
  "vueCompilerOptions": {
    "checkUnknownProps": true
  }
}
```

Sau đó chạy bước kiểm tra kiểu với file cấu hình này:

```bash
npx vue-tsc --noEmit -p tsconfig.app.json
```

Tùy chọn áp dụng cho mọi component trong dự án, bao gồm cả các component không thuộc iSPA Element.

## Thử trên một dự án nháp trước

Một dự án có sẵn có thể nhận nhiều thông báo cùng lúc, trong đó có thông báo về mã viết đúng. Bạn nên thử tùy chọn trước khi đưa vào quy trình build:

1. Sao chép dự án, hoặc tạo một dự án nhỏ dùng cùng phiên bản `vue`, `vue-tsc` và `@ispa-tech/element-vue`, rồi chép một vài trang tiêu biểu sang.
2. Chạy `vue-tsc` khi chưa bật tùy chọn và sửa các lỗi được báo.
3. Bật tùy chọn, chạy lại và so sánh hai kết quả.
4. Phân loại các thông báo mới thành lỗi thật và thuộc tính HTML gốc, rồi điều chỉnh danh sách theo hướng dẫn bên dưới.
5. Thêm tùy chọn vào dự án thật khi các thông báo còn lại thực sự hữu ích.

## Những lỗi phát hiện được

```vue
<template>
  <IButton colour="danger">Xóa</IButton>
  <IButton :disable="saving">Lưu</IButton>
  <IInput v-model="name" max-lenght="20" />
  <IModal v-model:visible="open">…</IModal>
</template>
```

Khi chưa bật tùy chọn, `vue-tsc` chấp nhận cả bốn dòng. Khi bật, từng dòng đều bị báo:

| Mã | Lý do bị báo |
| --- | --- |
| `colour` | Button không có prop này. |
| `:disable` | Tên đúng là `disabled`. TypeScript có gợi ý tên đúng. |
| `max-lenght` | Tên thuộc tính bị viết sai. |
| `v-model:visible` | Modal dùng `v-model` và không có prop `visible`. |

Với mỗi phần tử, TypeScript chỉ báo tên không hợp lệ đầu tiên. Bạn cần chạy lại sau mỗi lần sửa.

## Những lỗi không phát hiện được

| Lỗi | Cách phát hiện |
| --- | --- |
| Tên event viết sai, ví dụ `@chnage` | `checkUnknownEvents`. Tùy chọn này cũng báo cả các event gốc của trình duyệt đặt trên component, ví dụ `@mouseenter` và `@keydown.enter`. |
| Component không tồn tại, ví dụ `<i-buton>` | `checkUnknownComponents` |
| Slot không tồn tại, ví dụ `#opton` | Không tùy chọn nào ở đây phát hiện được, kể cả `strictTemplates`. Bạn cần đối chiếu tên với trang tham chiếu của component. |
| Giá trị sai của một prop có kiểu `string` thông thường | Không tùy chọn nào ở đây phát hiện được. |

Giá trị sai kiểu, ví dụ truyền số cho một prop kiểu chữ, luôn được báo dù có bật tùy chọn hay không.

`strictTemplates` bật tất cả các bước kiểm tra nêu trên cùng một số bước khác. Bạn nên bắt đầu với riêng `checkUnknownProps`, vì tùy chọn này tạo ra ít thông báo về mã viết đúng nhất.

## Thông báo về mã viết đúng

Đặt thuộc tính HTML gốc trên component là cách viết đúng khi component chuyển thuộc tính đó xuống phần tử của mình. Tuy vậy, tùy chọn vẫn báo `id`, `name`, `type`, `role`, `tabindex`, `required`, `autocomplete` và `data-*` nếu component không khai báo các tên này. Các tên `class`, `style`, `key` và `aria-*` không bị báo.

Hãy liệt kê những thuộc tính gốc mà dự án sử dụng trong `htmlAttributes`:

```json
{
  "vueCompilerOptions": {
    "checkUnknownProps": true,
    "htmlAttributes": [
      "aria-*", "data-*", "id", "name", "role", "tabindex",
      "type", "required", "autocomplete", "maxlength"
    ]
  }
}
```

- Danh sách của bạn thay thế danh sách mặc định, vì vậy cần giữ lại `aria-*`.
- Tên đã có trong danh sách sẽ không còn bị báo trên bất kỳ component nào. Ví dụ, khi đã thêm `type`, việc đặt `type` lên một component không có prop này sẽ không bị báo. Bạn nên giữ danh sách ngắn.
- Object truyền qua `v-bind` mà chỉ chứa thuộc tính gốc vẫn bị báo. Trong trường hợp này, hãy viết riêng từng thuộc tính.

## Giới hạn

Khi không còn thông báo nào, bạn biết rằng các tên prop đều có trong khai báo kiểu của phiên bản đã cài. Kết quả này chưa cho biết trang có hoạt động đúng như mong muốn hay không, nên bạn vẫn cần mở trang để kiểm tra và duy trì các bài test.

Nếu bạn làm việc với AI Agent, lệnh `check` của [agent skill](/guides/ai-agents) còn kiểm tra tên event và slot, đồng thời đánh dấu những chỗ chưa xác nhận được.
