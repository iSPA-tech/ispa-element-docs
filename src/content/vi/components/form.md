---
summary: "Form kiểm tra các i-form-item theo quy tắc. Có nhiều kiểu bố cục và các phương thức gọi qua template ref."
keyboard:
  - "Enter trong ô nhập văn bản sẽ gửi form (submit gốc của form)."
  - "Khi gửi thất bại, focus chuyển đến trường lỗi đầu tiên."
  - "Enter trên một liên kết trong tóm tắt lỗi sẽ đưa focus tới trường tương ứng, sau khi mở panel hoặc tab đang chứa trường đó."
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

Form xử lý sự kiện `submit` gốc của trình duyệt. Thứ tự là: phát event `submit(event)`, kiểm tra mọi trường, rồi phát `finish(values)` nếu hợp lệ hoặc `finishFailed(info)` nếu có lỗi. Khi có lỗi, focus chuyển đến trường lỗi đầu tiên. Focus đến control mang id của trường. Nếu không có, focus đến ô văn bản, checkbox hoặc slider đầu tiên của item, rồi mới đến button đầu tiên: switch và button của upload nhận focus giống như một input.

## Tóm tắt lỗi

Lấy cảm hứng từ Lucian UX/UI Prompt #244 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#244

Với `errorSummary`, khi gửi form thất bại, một khung tóm tắt lỗi sẽ hiện ở đầu form. Tiêu đề của khung (`ispa.form.error-summary`, `tabindex="-1"`) nhận focus, nên trình đọc màn hình đọc tiêu đề trước. Bên dưới, mỗi trường lỗi là một liên kết gồm nhãn của item, rồi đến thông báo lỗi đầu tiên. Bấm vào liên kết sẽ đưa focus tới control của trường đó.

Khung cũng mở trường đó trước. Control phát một sự kiện `ispa:reveal` lan lên trên. Một `collapse` đang đóng hoặc một tab chưa được chọn (`tabs`, ở cả Vue và Alpine) sẽ giữ panel hoặc tab đó mở, hoặc tự chọn khi nghe thấy sự kiện này. Bất kỳ container nào khác cũng có thể lắng nghe sự kiện này. Một trường phải có sẵn trong trang thì mới được liệt kê. Vì vậy, panel chứa form item cần `forceRender`, còn tab thì phải đã được hiển thị ít nhất một lần.

Control không có id sẽ nhận id theo mẫu `<form name, or ispa-form>-<path of the field>` khi liên kết của nó được dùng.

Khung cập nhật theo các trường khi bạn sửa lỗi. Khi không còn lỗi nào, hoặc form được gửi thành công, khung sẽ biến mất. Nếu không bật `errorSummary`, focus vẫn chuyển đến trường lỗi đầu tiên như trước.

Trong Blade, `errorSummary` tạo khung ngay trên máy chủ, từ bag `$errors` của Laravel. Mỗi trường của một form item bên trong form có thông báo lỗi sẽ thành một liên kết tới `#<field name>`, theo thứ tự của các item. `ispaFormSummary` gắn id của control vào từng liên kết, focus tiêu đề khi trang tải xong, và xử lý việc mở panel hoặc tab khi người dùng bấm. Control được chọn là trường đang hiển thị mang tên đó. Nếu không có, đó là phần nhận được focus của phần tử có `data-field="<field name>"`: form item ghi thuộc tính này lên phần tử gốc của nó (switch, upload), còn select có ô tìm kiếm thì ghi lên input của select.

## Quy tắc

Quy tắc theo async-validator. Các khóa dùng được gồm `required`, `message`, `type`, `min`, `max`, `len`, `pattern`, `whitespace`, `enum`, `transform`, `validator(rule, value, callback)`, `warningOnly` và `trigger` (`change` hoặc `blur`). Quy tắc không khai báo `trigger` sẽ chạy theo `validateTrigger` của form, mặc định là `change`. Trong thông báo, `${label}` được thay bằng nhãn của item. Quy tắc `required` không có thông báo sẽ dùng `ispa.form.required` ("Please enter ${label}").

Một `validator` trả lời theo một trong ba cách: gọi callback (không truyền gì, hoặc truyền một chuỗi hay một Error), trả về một promise (lý do reject là thông báo lỗi), hoặc trả về ngay: `true` là đạt; `false`, một Error hoặc một danh sách lỗi là không đạt. `false` mà không có `message` sẽ hiện `ispa.form.invalid`. Validator không trả về gì thì phải gọi callback, nếu không việc kiểm tra sẽ không bao giờ kết thúc.

Các quy tắc có sẵn khác cũng gọi trường bằng nhãn của item ("Phone must be at least 3 characters"), hoặc bằng `name` nếu item không có nhãn. Nội dung thông báo là các chuỗi `ispa.form.*`, mỗi quy tắc một chuỗi (`string-min`, `number-range`, `email`), nên trang dịch chúng như mọi chuỗi khác. Các chỗ `${label}`, `${min}`, `${max}`, `${len}`, `${values}`, `${value}` và `${pattern}` được điền giá trị. Ngoài form item, `validateValue` của core lấy nội dung thông báo từ `messages`, và gọi trường là "field" khi không được truyền nhãn.

`labelSpacing` đặt khoảng cách dưới nhãn ở bố cục dọc: `default` là 8px, `tight` là 4px (class `.cms-form` của trang quản trị), `none` là không cách. Nếu item có `labelSpacing` riêng thì giá trị của item được dùng.

`disabled` vô hiệu hóa mọi control gốc bên trong, qua một `<fieldset>` có `display: contents`. Slider, rate và vùng thả tệp của upload không phải control gốc: chúng đọc trạng thái này từ form.

`Form.useForm(model, rules)` dành cho các trang giữ một object trạng thái nằm ngoài form. Gọi `resetFields()` sẽ đưa các giá trị của object về giá trị lúc hàm được gọi.
