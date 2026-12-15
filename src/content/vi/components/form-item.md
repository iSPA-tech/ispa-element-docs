---
summary: "Một trường của i-form, gồm nhãn, control, thông báo xác thực và một dòng bổ sung."
keyboard:
  - "nhấp vào nhãn sẽ đưa focus vào control"
---
# Form item

Nằm bên trong một `i-form`. Item đọc giá trị của nó tại `name` trong model của form, lấy các rule cho tên đó từ form
trừ khi nó có `rules` riêng, và gán cho control bên trong một id (`form_item_<name>`, hoặc
`<form name>_<name>`) để nhãn của nó trỏ tới.

```vue
<i-form-item label="Email" name="email" :rules="[{ required: true }, { type: 'email', message: 'Not an email' }]" extra="We never share it.">
  <i-input v-model="form.email" />
</i-form-item>
```

Các input của Element bên trong báo thay đổi và blur cho item, item sẽ chạy các rule `change` và `blur` của nó, đồng thời hiển thị
trạng thái của item (viền đỏ cho `error`, `aria-invalid`).

- `required` hiển thị dấu sao; nếu có `name` mà chưa có rule bắt buộc, nó sẽ thêm một rule.
- `help` thay thế các thông báo; `validateStatus` thay thế trạng thái do các rule đưa ra.
- `noStyle` chỉ render control: không nhãn, không thông báo, không margin. Các rule của nó vẫn chạy.
- `labelCol` và `wrapperCol` (`{ span, offset }` trên thang 24) áp dụng cho bố cục ngang; giá trị của form là
  mặc định.

## Bố cục

Khớp với ant-design-vue 4.2.6 trong trang quản trị: nhãn 14px với dấu `*` đỏ phía trước, dấu hai chấm phía sau trong
bố cục ngang và inline; hàng control cao tối thiểu 32px; thông báo cỡ 12px/16px trong một dòng 24px
thay thế margin dưới 24px của item, nên các trường bên dưới không bị dịch chuyển; dòng bổ sung cỡ 14px màu xám.
