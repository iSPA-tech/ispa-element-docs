---
summary: "Một trường của i-form, gồm nhãn, control, thông báo xác thực và một dòng bổ sung."
keyboard:
  - "nhấp vào nhãn để chuyển focus vào control"
---
# Form item

Đặt bên trong `i-form`. Item đọc giá trị của nó tại `name` trong model của form. Nó lấy các quy tắc kiểm tra của tên đó từ form, trừ khi chính item có `rules` riêng. Item cũng gán cho control bên trong một id (`form_item_<name>`, hoặc `<form name>_<name>`), để nhãn trỏ đúng vào control.

```vue
<i-form-item label="Email" name="email" :rules="[{ required: true }, { type: 'email', message: 'Not an email' }]" extra="We never share it.">
  <i-input v-model="form.email" />
</i-form-item>
```

Khi input của Element bên trong báo có thay đổi hoặc mất focus (blur), item chạy các quy tắc `change` và `blur` của nó. Sau đó item hiện trạng thái của mình. Với `error`, viền chuyển sang màu đỏ và control có thêm `aria-invalid`.

- `required` hiện dấu sao. Nếu có `name` nhưng chưa có quy tắc bắt buộc nào, item sẽ tự thêm một quy tắc.
- `help` thay thế các thông báo. `validateStatus` thay thế trạng thái mà các quy tắc tính ra.
- `noStyle` chỉ render control, không có nhãn, không có thông báo và không có margin. Các quy tắc của nó vẫn chạy bình thường.
- `labelCol` và `wrapperCol` (`{ span, offset }` trên thang 24) dùng cho bố cục ngang. Nếu không đặt, item dùng giá trị của form.

## Bố cục

Trong trang quản trị, nhãn có cỡ chữ 14px và dấu `*` màu đỏ đứng trước. Ở bố cục ngang và inline, nhãn có thêm dấu hai chấm phía sau. Hàng control cao ít nhất 32px. Thông báo dùng cỡ 12px, dòng cao 16px, nằm trong một dòng 24px thay cho khoảng margin dưới 24px của item. Nhờ vậy các trường bên dưới không bị đẩy xuống khi thông báo xuất hiện. Dòng bổ sung dùng cỡ 14px, màu xám.
