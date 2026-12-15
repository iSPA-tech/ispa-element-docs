---
summary: "Biểu mẫu kiểm tra hợp lệ các trường i-form-item theo các quy tắc, với các layout và phương thức của ant-design."
keyboard:
  - "Trong một trường văn bản, gửi biểu mẫu (submit gốc của form)."
  - "Khi gửi thất bại, chuyển focus đến trường lỗi đầu tiên."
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

Gọi qua template ref, giống ant-design-vue 4.2.6:

- `validate(names?)` và `validateFields(names?)` chạy các quy tắc của những trường được nêu tên, hoặc của mọi trường. Chúng resolve với giá trị của các trường đó (`{ title, address: { city } }`) và reject với `{ values, errorFields: [{ name, errors, warnings }], outOfDate }`. `outOfDate` là true khi một lần kiểm tra mới hơn đã bắt đầu trước khi lần này kết thúc.
- `resetFields(names?)` đặt lại giá trị mà mỗi trường có khi mount và xóa thông báo của nó.
- `clearValidate(names?)` xóa các thông báo.
- `scrollToField(name)` cuộn trường vào vùng nhìn thấy.
- `getFieldsValue(names?)`.

Một tên là chuỗi hoặc một đường dẫn (`['address', 'city']`); danh sách tên là một mảng gồm các tên đó.

## Gửi biểu mẫu

Biểu mẫu xử lý event `submit` gốc: phát `submit(event)`, kiểm tra mọi trường, rồi phát `finish(values)` hoặc `finishFailed(info)` và chuyển focus đến trường lỗi đầu tiên.

## Quy tắc

Các quy tắc là của ant-design (của async-validator): `required`, `message`, `type`, `min`, `max`, `len`, `pattern`, `whitespace`, `enum`, `transform`, `validator(rule, value, callback)` có thể trả về một promise, `warningOnly` và `trigger` (`change` hoặc `blur`). Quy tắc không có `trigger` sẽ chạy theo `validateTrigger` của biểu mẫu, mặc định là `change`. `${label}` trong thông báo là nhãn của item. Quy tắc required không có thông báo sẽ dùng `ispa.form.required` ("Please enter ${label}").

`labelSpacing` đặt khoảng cách dưới nhãn của layout dọc: `default` là 8px (ant-design), `tight` là 4px (`.cms-form` của trang quản trị), `none`. `labelSpacing` riêng của item được ưu tiên.

`disabled` vô hiệu hóa mọi control gốc bên trong thông qua một `<fieldset>` có `display: contents`.

`Form.useForm(model, rules)` được export cho các trang giữ đối tượng trạng thái bên ngoài biểu mẫu: `resetFields()` đặt lại các giá trị mà đối tượng có khi hàm được gọi.
