---
summary: "Form kiểm tra các i-form-item theo quy tắc. Có nhiều kiểu bố cục và các phương thức gọi qua template ref."
keyboard:
  - "Enter trong ô nhập văn bản sẽ gửi form (submit gốc của form)."
  - "Khi gửi thất bại, focus chuyển đến trường lỗi đầu tiên."
---
# Form

```vue
<i-form ref="formRef" :model="form" :rules="rules" layout="vertical" @finish="save">
  <i-form-item label="Title" name="title"><i-input v-model="form.title" /></i-form-item>
  <i-form-item label="City" :name="['address', 'city']" :rules="[{ required: true }]"><i-input v-model="form.address.city" /></i-form-item>
  <i-button native-type="submit" variant="primary">Save</i-button>
</i-form>
```

## Phương thức

Gọi qua template ref của form:

- `validate(names?)` và `validateFields(names?)` chạy quy tắc của các trường được chỉ định, hoặc của mọi trường nếu không truyền tên. Khi kiểm tra đạt, promise được resolve với giá trị của các trường đó, ví dụ `{ title, address: { city } }`. Khi không đạt, promise bị reject với `{ values, errorFields: [{ name, errors, warnings }], outOfDate }`. `outOfDate` có giá trị true khi một lần kiểm tra mới hơn đã bắt đầu trước khi lần này kết thúc.
- `resetFields(names?)` đưa giá trị của mỗi trường về giá trị lúc trường đó được mount, đồng thời xóa thông báo của trường.
- `clearValidate(names?)` xóa các thông báo.
- `scrollToField(name)` cuộn trường đó vào vùng nhìn thấy.
- `getFieldsValue(names?)` lấy giá trị hiện tại của các trường.

Tên trường là một chuỗi hoặc một đường dẫn, ví dụ `['address', 'city']`. Muốn truyền nhiều tên, hãy đưa chúng vào một mảng.

## Gửi form

Form xử lý sự kiện `submit` gốc của trình duyệt. Thứ tự là: phát event `submit(event)`, kiểm tra mọi trường, rồi phát `finish(values)` nếu hợp lệ hoặc `finishFailed(info)` nếu có lỗi. Khi có lỗi, focus chuyển đến trường lỗi đầu tiên.

## Quy tắc

Quy tắc theo async-validator. Các khóa dùng được gồm `required`, `message`, `type`, `min`, `max`, `len`, `pattern`, `whitespace`, `enum`, `transform`, `warningOnly` và `trigger` (`change` hoặc `blur`). Hàm `validator(rule, value, callback)` có thể trả về một promise. Quy tắc không khai báo `trigger` sẽ chạy theo `validateTrigger` của form, mặc định là `change`. Trong thông báo, `${label}` được thay bằng nhãn của item. Quy tắc `required` không có thông báo sẽ dùng `ispa.form.required` ("Please enter ${label}").

`labelSpacing` đặt khoảng cách dưới nhãn ở bố cục dọc: `default` là 8px, `tight` là 4px (class `.cms-form` của trang quản trị), `none` là không cách. Nếu item có `labelSpacing` riêng thì giá trị của item được dùng.

`disabled` vô hiệu hóa mọi control gốc bên trong, qua một `<fieldset>` có `display: contents`.

`Form.useForm(model, rules)` dành cho các trang giữ một object trạng thái nằm ngoài form. Gọi `resetFields()` sẽ đưa các giá trị của object về giá trị lúc hàm được gọi.
