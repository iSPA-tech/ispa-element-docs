---
summary: "Form kiểm tra các i-form-item theo quy tắc. Có nhiều kiểu bố cục và các phương thức gọi qua template ref."
keyboard:
  - "Enter trong ô nhập văn bản sẽ gửi form (submit gốc của form)."
  - "Khi gửi thất bại, focus chuyển đến trường lỗi đầu tiên, hoặc đến tiêu đề của tóm tắt lỗi khi bật errorSummary."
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

- `validate(names?)` và `validateFields(names?)` chạy quy tắc của các trường được chỉ định, hoặc của mọi trường nếu không truyền tên. Khi kiểm tra đạt, promise được resolve với giá trị của các trường đó, ví dụ `{ title, address: { city } }`. Khi không đạt, promise bị reject với `{ values, errorFields: [{ name, errors, warnings }], outOfDate }`. `outOfDate` có giá trị true khi một lần kiểm tra mới hơn đã bắt đầu trước khi lần này kết thúc. Trong Vue, giá trị này cũng là true khi một trong các trường bị reset, hoặc form bị gỡ, trước khi các quy tắc trả lời xong, và khi form đã dừng một vòng lặp (xem mục Gửi form); khi đó lời gọi được trả lời ngay. Đoạn mã đứng sau `await validate()` sẽ không chạy, vì vậy hãy bắt lỗi reject, và không hiện thông báo kiểu "vui lòng kiểm tra lại form" khi `outOfDate: true`.
  Hạn chế đã biết trong Vue: lời gọi resolve với các giá trị mà model đang giữ tại thời điểm resolve. Giá trị được gõ hoặc được ghi trong lúc kiểm tra cũng nằm trong đó dù chưa được kiểm tra. `finish` không chứa giá trị như vậy, vì thế hãy lưu các giá trị của `finish`.
- `resetFields(names?)` đưa giá trị của mỗi trường về giá trị lúc trường đó được mount, đồng thời xóa thông báo của trường.
- `clearValidate(names?)` xóa các thông báo.
- `scrollToField(name)` cuộn trường đó vào vùng nhìn thấy.
- `getFieldsValue(names?)` lấy giá trị hiện tại của các trường.

Tên trường là một chuỗi hoặc một đường dẫn, ví dụ `['address', 'city']`. Muốn truyền nhiều tên, hãy đưa chúng vào một mảng.

## Gửi form

Form xử lý sự kiện `submit` gốc của trình duyệt: form phát `submit(event)`, kiểm tra mọi trường, rồi phát `finish(values)` hoặc `finishFailed(info)` và chuyển focus đến trường lỗi đầu tiên. Focus đến control mang id của trường. Nếu không có, focus đến ô văn bản, checkbox hoặc slider đầu tiên của item, rồi mới đến button đầu tiên: switch và button của upload nhận focus giống như một input.

Trong Vue, mỗi lần gửi được trả lời đúng một lần, khi lần kiểm tra mới nhất của mọi trường đã trả lời. Lần gửi không phát gì nếu trước đó nó đã bị kết thúc bởi một lần gửi mới hơn, bởi `resetFields()` hoặc do form bị gỡ.

Những việc chen vào khi một lần gửi đang chờ:

- Một lời gọi `validate()` cho mọi trường thay thế các lần kiểm tra của lần gửi. Một lời gọi `validate(names)` thay thế các lần kiểm tra của những trường được nêu; khi một trong các trường đó có giá trị mới, lần gửi kiểm tra lại mọi trường. Bên gọi chỉ nhận kết quả của những trường nó đã nêu. Thao tác blur hoặc change không thay thế gì cả.
- Lần gửi mới hơn thay thế lần gửi đang chờ. `resetFields()`, kể cả khi chỉ reset một số trường hoặc được gọi trong handler của `submit`, và việc gỡ form đều kết thúc lần gửi đó. Lần gửi đã bị thay thế hoặc bị kết thúc không phát gì, và không trường nào bị kẹt ở trạng thái đang kiểm tra. Vì vậy, trang bật trạng thái loading trong `submit` rồi tắt trong `finish` và `finishFailed` phải tự tắt trạng thái này khi reset form. Một lời gọi `validate()` của trang vẫn đang chạy khi lần gửi mới hơn thay thế lần cũ sẽ trả lời bên gọi như thường, nhưng các trường có thể không hiển thị những gì nó tìm thấy.

`finish`, và `finishFailed` có trường bị từ chối, mang theo những giá trị mà tất cả quy tắc đã cùng đánh giá. Mỗi lượt kiểm tra ghi nhận giá trị của mọi trường trong form rồi chạy các quy tắc. Khi tất cả đã trả lời, nếu có giá trị từng khác với giá trị đã ghi nhận ở bất kỳ thời điểm nào trong khoảng đó thì một quy tắc có thể đã đọc nó cùng với các giá trị cũ hơn, nên form chưa phát gì mà bắt đầu một lượt mới với các giá trị hiện tại. Điều này đúng cả khi giá trị đã trở lại như cũ, và bất kể ai là người ghi: người dùng đang gõ tiếp, trang, một handler `submit` bất đồng bộ, một quy tắc ghi vào trường khác, hoặc một quy tắc tự sửa trường của mình (`model.name = value.trim()`). Những điều bên sử dụng sẽ nhận thấy:

- Mọi quy tắc của form, kể cả quy tắc có hỏi máy chủ, có thể chạy từ hai lần trở lên trong một lần gửi, và sự kiện chỉ đến sau lượt cuối cùng.
- Lượt mới lấy các trường mà form có tại thời điểm đó. Một trường xuất hiện trong lúc gửi, đổi tên hoặc trở thành bắt buộc cũng khiến form chạy lượt mới. Trường đã bị gỡ thì được bỏ qua: lần gửi không chờ quy tắc của nó, và những gì quy tắc đó đã từ chối không được tính. `finish` có đủ mọi trường của form và không có trường nào khác.
- Hai lượt bổ sung đầu tiên bắt đầu ngay. Từ lượt thứ ba, form chờ cho các giá trị ngừng thay đổi: trong 300 ms, hoặc bằng khoảng thời gian các quy tắc đã chạy (tối đa 10 giây), và lâu hơn nếu như vậy vẫn chưa đủ. Vì thế, người dùng gõ tiếp sau khi gửi, kể cả có lúc ngừng tay, chỉ gây ra vài lượt chứ không phải mỗi phím một lượt. Giá trị thay đổi trong lúc form đang chờ không phải do quy tắc ghi, và những lượt phát sinh từ đó không được tính vào giới hạn.
- Lần gửi luôn kết thúc khi các quy tắc của nó trả lời. Form chạy lại các quy tắc thêm tối đa 10 lượt, không tính các lượt do việc gõ phím, và chờ các giá trị ổn định tổng cộng 60 giây; thời gian chạy quy tắc được cộng thêm ngoài khoảng này. Sau đó form bỏ cuộc và phát `finishFailed` với `outOfDate: true`. Vì vậy, một quy tắc được phép ghi một giá trị khi giá trị đó khác với giá trị đang có, nhưng không được ghi mỗi lần một giá trị mới (bộ đếm, thời gian), cũng không được đổi một trường trong lúc kiểm tra ở mọi lượt (`status = 'checking'`): hãy để trạng thái loại này bên ngoài các trường.
- **Trang bắt buộc phải xử lý `outOfDate: true` trong `finishFailed`.** Giá trị này cho biết form đã bỏ cuộc, không phải một quy tắc đã từ chối dữ liệu. `errorFields` là `[]`, hoặc chứa những gì các quy tắc đã từ chối tính đến lúc đó. Với `[]`, form không hiện thông báo nào, tóm tắt lỗi để trống và focus không di chuyển, nên nếu trang không xử lý thì người dùng không thấy gì. Hãy tắt trạng thái loading và thông báo, chẳng hạn: "Biểu mẫu đã thay đổi trong lúc đang được kiểm tra. Vui lòng lưu lại."
- Khi một giá trị không đọc hoặc không so sánh được, vì một getter hoặc `format()` bên trong nó ném lỗi, hoặc một getter tạo object mới không ngừng, lần gửi kết thúc theo cùng cách đó, và console nêu tên lỗi.
- Cũng nên để tiến trình tải tệp lên bên ngoài các trường: lần gửi chờ cho đến khi giá trị các trường của nó ngừng thay đổi. Những gì chỉ nằm trong model thì không được theo dõi.

Những gì được tính là thay đổi:

- Văn bản, số, danh sách, object thuần, ngày, `Map`, `Set` và object không có prototype được so sánh theo nội dung, ở mọi độ sâu.
- Giá trị của một thư viện xử lý ngày (object có `isSame()` kèm theo thời điểm hoặc `format()`, như của `dayjs` và `moment`) được so sánh theo thời điểm và theo kết quả của `format()`. Object có `isSame()` mà `format()` ném lỗi khi gọi không tham số thì không so sánh được, nên không thể gửi một form có trường chứa object như vậy.
- Instance của một class khác được so sánh theo class và các trường riêng của nó, trừ các `#fields` private, khi model là reactive. Hai instance không có trường nào được coi là khác nhau.
- Instance mà Vue không biến thành reactive (một `File`, instance được đánh dấu bằng `markRaw`, mọi instance trong một model không reactive) được coi là không đổi chừng nào vẫn là cùng một object. Thay đổi bên trong nó không được nhận thấy, và nó được trao đi nguyên trạng.
- Giá trị bị đổi rồi được đặt lại trước khi đoạn mã khác kịp chạy thì không tính là thay đổi.
- Một phần của giá trị mà mỗi lần đọc lại khác (getter trả về `Math.random()`) không tính là thay đổi. Các phần bên cạnh vẫn được so sánh.

Những gì form không nhận thấy được:

- Giá trị mà quy tắc đọc nhưng không phải là trường của form, ví dụ `model.limit` không có form item. Khi nó thay đổi trong lúc gửi, quy tắc không chạy lại. Hãy đặt cho nó một form item, dùng `noStyle` nếu nó không có control, hoặc kiểm tra lại.
- Trong model không reactive, và với một ngày bị sửa tại chỗ (`date.setTime()`), giá trị đã trở lại như cũ vào lúc tất cả quy tắc trả lời xong.
- Giá trị mà một đoạn mã đổi đi và đoạn mã khác đặt lại, khi cả hai, cùng một quy tắc đọc nó ở khoảng giữa, đều chờ cùng một object promise (ví dụ một request được cache): chúng chạy tiếp liền nhau. Với form, trường hợp này giống như giá trị bị một đoạn mã đổi rồi đặt lại ngay. Các quy tắc có `await` riêng được phân biệt, tối đa mười `await` liên tiếp kể từ khi quy tắc bắt đầu.
- Quy tắc thay đổi trong lúc gửi. Chỉ khi một trường trở thành bắt buộc, không còn bắt buộc, có quy tắc đầu tiên hoặc mất hết quy tắc thì mới có lượt mới. Khi một `min` hoặc `validator` thay đổi, lần gửi trả lời bằng kết quả của quy tắc đã chạy.
- Kết quả của một getter khi mỗi lần đọc nó trả về một giá trị khác, kể cả khi quy tắc đọc nó.

Một quy tắc luôn phải trả lời, và trang không nên gọi `validate()` trong vòng lặp: lần gửi chờ cả hai, không giới hạn thời gian. Một quy tắc được phép kiểm tra trường khác, bao nhiêu trường cùng kiểm tra một trường cũng được, và một quy tắc có thể kiểm tra một trường cho từng dòng của danh sách. Chỉ khi một lần kiểm tra quay lại một trường vì chính trường đó, hết lần này đến lần khác, thì mới không có điểm dừng. Mọi thứ mà một lần gửi hoặc một lời gọi `validate()` gây ra, cho đến khi không còn lần kiểm tra nào đang chờ, được tính là một chu kỳ, và form dừng chu kỳ đó:

- sau khi một trường được kiểm tra 1000 lần trong khi không giá trị nào đổi, hoặc 100 lần khi các lời gọi nối tiếp nhau hoặc nêu tên nhiều trường (tối thiểu 20 lần). Với mỗi trường mà một lời gọi không nêu, được phép thêm tối đa mười lần, vì những trường đó có thể đạt tới con số này mà không hề quay vòng;
- sau 100 lời gọi mà các quy tắc thực hiện lồng bên trong nhau ngay lập tức và có quay lại;
- sau tổng cộng 1000 lời gọi `validate()`, hoặc nhiều hơn theo cùng cách đó khi chúng chỉ nêu ít trường của một form lớn; ít hơn khi một lời gọi nêu hơn 50 trường (100 lời gọi từ 500 trường trở lên), đây cũng là giới hạn cho các lời gọi mang giá trị mới đến một lần gửi đang chờ; và sau 1000 lần gửi hoặc reset trong khi các lần kiểm tra cũ còn đang chờ.

Khi đó lần gửi phát `finishFailed` với `outOfDate: true`, điều một lần gửi chỉ gặp khi một chu kỳ bị dừng, khi chạm giới hạn số lượt và khi có giá trị không đọc được (xem ở trên); mọi lời gọi `validate()` đang chờ đều bị reject với `outOfDate: true`, và không trường nào bị kẹt ở trạng thái đang kiểm tra. Cho đến khi các lần kiểm tra của chu kỳ đó trả lời xong, hoặc form được gửi lại, hoặc các trường đang chờ được reset, những lời gọi tiếp theo bị từ chối theo cùng cách. Vì vậy, một lần kiểm tra không bao giờ trả lời có thể, sau khoảng 1000 lời gọi khác (ít hơn khi chúng nêu nhiều trường), khiến các lời gọi sau đó bị từ chối. Bản build dành cho phát triển ghi tên các trường ra console.

### Những việc form không làm

Form quản lý việc kiểm tra và lần gửi cho đến khi có câu trả lời. Request sau `finish` thuộc về trang: trang gửi request, hiển thị trạng thái đang tải, chặn lần gửi khác cho đến khi biết kết quả và thử lại. Form không biết gì về request đó và nhận lần gửi tiếp theo vào bất kỳ lúc nào. Việc một request đến hai lần chỉ được thực hiện một lần là do máy chủ bảo đảm (idempotency).

## Tóm tắt lỗi

Với `errorSummary`, khi gửi form thất bại, một khung tóm tắt lỗi sẽ hiện ở đầu form. Tiêu đề của khung (`ispa.form.error-summary`, `tabindex="-1"`) nhận focus, nên trình đọc màn hình đọc tiêu đề trước. Bên dưới, mỗi trường lỗi là một liên kết gồm nhãn của item, rồi đến thông báo lỗi đầu tiên. Bấm vào liên kết sẽ đưa focus tới control của trường đó.

Khung cũng mở trường đó trước. Control phát một sự kiện `ispa:reveal` lan lên trên. Một `collapse` đang đóng hoặc một tab chưa được chọn (`tabs`, ở cả Vue và Alpine) sẽ giữ panel hoặc tab đó mở, hoặc tự chọn khi nghe thấy sự kiện này. Bất kỳ container nào khác cũng có thể lắng nghe sự kiện này. Một trường phải có sẵn trong trang thì mới được liệt kê. Vì vậy, panel chứa form item cần `forceRender`, còn tab thì phải đã được hiển thị ít nhất một lần.

Control không có id sẽ nhận id theo mẫu `<form name, or ispa-form>-<path of the field>` khi liên kết của nó được dùng.

Khung cập nhật theo các trường khi bạn sửa lỗi. Khi không còn lỗi nào, hoặc form được gửi thành công, khung sẽ biến mất. Nếu không bật `errorSummary`, focus vẫn chuyển đến trường lỗi đầu tiên như trước.

Trong Blade, `errorSummary` tạo khung ngay trên máy chủ, từ bag `$errors` của Laravel. Mỗi trường của một form item bên trong form có thông báo lỗi sẽ thành một liên kết tới `#<field name>`, theo thứ tự của các item. `ispaFormSummary` gắn id của control vào từng liên kết, focus tiêu đề khi trang tải xong, và xử lý việc mở panel hoặc tab khi người dùng bấm. Control được chọn là trường đang hiển thị mang tên đó. Nếu không có, đó là phần nhận được focus của phần tử có `data-field="<field name>"`: form item ghi thuộc tính này lên phần tử gốc của nó (switch, upload), còn select có ô tìm kiếm thì ghi lên input của select.

## Quy tắc

Quy tắc theo async-validator. Các khóa dùng được gồm `required`, `message`, `type`, `min`, `max`, `len`, `pattern`, `whitespace`, `enum`, `transform`, `validator(rule, value, callback)`, `warningOnly` và `trigger` (`change` hoặc `blur`). Quy tắc không khai báo `trigger` sẽ chạy theo `validateTrigger` của form; mặc định là khi blur, và cả khi thay đổi một khi item đã hiện thông báo. Trong thông báo, `${label}` được thay bằng nhãn của item. Quy tắc `required` không có thông báo sẽ dùng `ispa.form.required` ("Please enter ${label}").

Một `validator` trả lời theo một trong ba cách: gọi callback (không truyền gì, hoặc truyền một chuỗi hay một Error), trả về một promise (lý do reject là thông báo lỗi), hoặc trả về ngay: `true` là đạt; `false`, một Error hoặc một danh sách lỗi là không đạt. `false` mà không có `message` sẽ hiện `ispa.form.invalid`. Validator không trả về gì thì phải gọi callback, nếu không việc kiểm tra sẽ không bao giờ kết thúc.

Trong Vue, validator nhận giá trị đang có trong model. Với một lần gửi, và với một lời gọi `validate()` trong lúc có lần gửi đang chờ, mỗi validator, kể cả validator nằm trong `fields` hoặc `defaultField`, nhận bản sao riêng của danh sách, object thuần hoặc ngày. Những gì nó thay đổi trong bản sao sẽ mất: thay đổi đó không đến được model, quy tắc tiếp theo hay `finish`; `finish` mang giá trị trong model mà tất cả quy tắc đã đánh giá. Muốn sửa một giá trị, hãy ghi vào model (`model.name = value.trim()`). `transform` cũng nhận một bản sao và chỉ thay đổi những gì quy tắc của chính nó đánh giá; bên trong `fields` và `defaultField` thì thay đổi cả những gì các quy tắc đứng sau nó trong cùng danh sách đánh giá. `Map`, `Set` và instance của class không được sao chép: validator nào thay đổi chúng là thay đổi model, việc này gây ra một lượt mới, nên validator lại chạy trên chính thay đổi của mình.

Các quy tắc có sẵn khác cũng gọi trường bằng nhãn của item ("Phone must be at least 3 characters"), hoặc bằng `name` nếu item không có nhãn. Nội dung thông báo là các chuỗi `ispa.form.*`, mỗi quy tắc một chuỗi (`string-min`, `number-range`, `email`), nên trang dịch chúng như mọi chuỗi khác. Các chỗ `${label}`, `${min}`, `${max}`, `${len}`, `${values}`, `${value}` và `${pattern}` được điền giá trị. Ngoài form item, `validateValue` của core lấy nội dung thông báo từ `messages`, và gọi trường là "field" khi không được truyền nhãn.

`labelSpacing` đặt khoảng cách dưới nhãn ở bố cục dọc: `default` là 8px, `tight` là 4px (class `.cms-form` của trang quản trị), `none` là không cách. Nếu item có `labelSpacing` riêng thì giá trị của item được dùng.

`disabled` vô hiệu hóa mọi control gốc bên trong, qua một `<fieldset>` có `display: contents`; trường có khung riêng cũng mang giao diện disabled. Slider, rate và vùng thả tệp của upload không phải control gốc: chúng đọc trạng thái này từ form.

`Form.useForm(model, rules)` dành cho các trang giữ một object trạng thái nằm ngoài form. Gọi `resetFields()` sẽ đưa các giá trị của object về giá trị lúc hàm được gọi.
