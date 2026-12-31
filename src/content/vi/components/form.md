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
  Trong Vue, date picker hoặc time picker đang giữ [văn bản không được chấp nhận](date-picker.md#van-ban-khong-duoc-chap-nhan) làm lời gọi reject, vì model vẫn giữ giá trị cũ. Picker nằm trong item không có tên, hoặc không nằm trong item nào, chỉ được hỏi khi lời gọi không truyền `names`, và mục của nó trong `errorFields` có tên `[]`. Picker đã bị `v-if` gỡ đi thì không được hỏi: hãy gọi `validate()` trước khi wizard chuyển bước.
  Trong Vue, lời gọi đọc trước văn bản của trường ngày hoặc trường giờ, kể cả trường đang có focus. Lời gọi để nguyên văn bản của trường số hoặc trường màu đang có focus, cũng như tag đang được gõ trong select, vì phím tiếp theo còn đến. Khi văn bản đó đại diện cho một giá trị khác với giá trị trong model (số nằm ngoài giới hạn, văn bản không phải là số, tag chưa được nhập), lời gọi bị reject với một mục cho trường đó trong `errorFields` và `outOfDate: false`, nên trang lưu sau `await validate()` không thể lưu giá trị trước đó. Bản thân trường không hiện lỗi, vì trang có thể gọi hàm này ở mỗi phím: hãy hiện thông báo của mục đó, hoặc để nút lưu gửi form, vì lần gửi đọc văn bản trước.
- `resetFields(names?)` đưa giá trị của mỗi trường về giá trị lúc trường đó được mount, đồng thời xóa thông báo của trường.
- `clearValidate(names?)` xóa các thông báo, trong Vue gồm cả thông báo của `setFieldErrors`.
- `scrollToField(name)` cuộn trường đó vào vùng nhìn thấy.
- `getFieldsValue(names?)` lấy giá trị hiện tại của các trường.
- `setFieldErrors(errors, values?)` và `getFieldErrors(names?)`, chỉ có trong Vue: xem mục Lỗi từ máy chủ.

Tên trường là một chuỗi hoặc một đường dẫn, ví dụ `['address', 'city']`. Muốn truyền nhiều tên, hãy đưa chúng vào một mảng.

## Gửi form

Form xử lý sự kiện `submit` gốc của trình duyệt: form phát `submit(event)`, kiểm tra mọi trường, rồi phát `finish(values)` hoặc `finishFailed(info)` và chuyển focus đến trường lỗi đầu tiên, trong Vue là trường đầu tiên theo thứ tự trên trang có thể nhận focus. Khi mọi trường lỗi đều nằm trong panel `collapse` đang đóng hoặc tab chưa được chọn, trường đầu tiên được hiện ra, theo cách của liên kết trong tóm tắt lỗi, rồi nhận focus. Panel hoặc tab phát event thay đổi của nó như khi người dùng tự mở. Khi trang từ chối thay đổi đó, form chuyển sang trường lỗi tiếp theo; khi trang mở panel muộn hơn, trang tự chuyển focus. Focus đến control mang id của trường. Nếu không có, focus đến ô văn bản, checkbox hoặc slider đầu tiên của item, rồi mới đến button đầu tiên: switch và button của upload nhận focus giống như một input.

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

## Lỗi từ máy chủ

Trong Vue, `setFieldErrors(errors, values?)` đặt vào đúng trường những lỗi mà không quy tắc nào phát hiện được. Form không biết gì về request: trang gửi các giá trị đi rồi chuyển lại cho form những gì máy chủ trả lời. Ví dụ với phản hồi 422 của Laravel:

```vue
<script setup lang="ts">
const formRef = ref<InstanceType<typeof IForm>>()
const notice = ref('')

async function save(values: Record<string, unknown>) {
  notice.value = ''
  const answer = await fetch('/books', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(values) })
  if (answer.ok) return
  if (answer.status !== 422) return void (notice.value = 'The book was not saved. Please try again.')
  // { message: '…', errors: { title: ['Already taken'], 'address.city': ['Unknown city'], 'rows.0.price': ['Too low'] } }
  const { errors } = await answer.json()
  // A form in a dialog that was closed can be gone.
  const result = formRef.value?.setFieldErrors(errors, values)
  // What no field shows must be told in another way, or the person sees nothing.
  const elsewhere = Object.values(result?.unknown ?? {}).flat()
  const late = !result || Object.keys(result.stale).length > 0
  notice.value = [...elsewhere, late ? 'The form changed while it was saved, and it was not saved. Please save again.' : ''].join(' ').trim()
}
</script>
```

- `errors` chứa một thông báo hoặc một danh sách thông báo cho mỗi tên. Tên lồng nhau được viết bằng dấu chấm, giống key của `rules`. Lời gọi sau thay thế những gì lời gọi trước đã đặt cho cùng trường và giữ nguyên các trường khác. Danh sách rỗng xóa lỗi của trường; `clearValidate(names?)` cũng vậy, và khi không truyền tên thì xóa tất cả. `null` hoặc `undefined` (phản hồi không có `errors`) không hiện gì; bản build dành cho phát triển đưa ra cảnh báo.
- **Truyền làm `values` chính object mà `finish` đã đưa**, không phải bản sao (`{ ...values }`). Nhờ đó form biết lần gửi nào đang được trả lời. Khi không có `values`, mọi lỗi được coi là nói về các giá trị hiện tại, nên chỉ làm vậy khi không gì có thể thay đổi trong lúc request đang chạy.
- Object mà `validate()` đưa ra không phải object của `finish`: với object này, cũng như với bản sao, **mọi lỗi đều quay về trong `stale`**, ở mọi lần thử. Nút OK nằm ngoài form nên gửi form (`formRef.value.$el.requestSubmit()`), còn trang thì lưu trong `finish`. Trang nào vẫn lưu sau `await validate()` thì gọi `clearValidate()` trước khi gửi request, truyền lỗi mà không kèm `values`, và khóa form cho đến khi có câu trả lời.
- Kết quả chứa những lỗi không được hiển thị, kèm thông báo. **Hãy hiển thị cả hai phần.** `unknown`: các lỗi có tên không khớp với trường nào của form, hoặc, khi có `values`, không khớp với trường nào tại thời điểm gửi; bản build dành cho phát triển cũng ghi tên chúng ra console. `stale`: các lỗi đến quá muộn (xem bên dưới).
  Lỗi của một phần tử trong một trường (`tags.1` với select chọn nhiều giá trị có tên `tags`) cũng nằm trong `unknown`, vì vậy hãy đặt lỗi đó cho cả trường: `{ tags: … }`.
- Lỗi được hiển thị và đọc lên giống lỗi của quy tắc, có `aria-invalid` và `aria-describedby`, và có trong tóm tắt lỗi. Các giá trị được giữ nguyên. Item có `help` thì hiện chữ của `help`, còn item có `noStyle` không có chỗ cho thông báo, giống như với lỗi của quy tắc; tóm tắt lỗi và `getFieldErrors` vẫn có lỗi đó.
- Focus chuyển đến trường đầu tiên trong số này, theo thứ tự trên trang, có thể nhận focus, hoặc đến tiêu đề của tóm tắt lỗi. Khi form đang `disabled`, việc này đợi đến khi trang bật form lại. Focus ở nguyên chỗ cũ khi người dùng đã chuyển sang thứ gì đó ngoài form, đã sửa một trường sau khi gửi, hoặc đang ở một trường mới xuất hiện sau lần gửi.
- Không quy tắc hay lần gửi nào xét đến lỗi này: `validate()` vẫn resolve dù lỗi còn đó, và lần gửi tiếp theo vẫn được thực hiện dù giá trị không đổi.
- Khi picker của trường đang chứa văn bản không được chấp nhận, thông báo này không hiện: nó nói về giá trị trước đó.
- Khi một quy tắc từ chối chính trường đó, thông báo của quy tắc được hiện thay, vì máy chủ thường lặp lại điều mà quy tắc đã nói. Thông báo của máy chủ hiện lại khi quy tắc đạt và giá trị vẫn như cũ.

Khi nào một lỗi mất đi. Mỗi lỗi nói về một giá trị của một trường:

- khi giá trị đó thay đổi, bất kể ai thay đổi (đặt lại giá trị cũ không làm lỗi quay lại), và khi trường bị reset, xóa lỗi hoặc gỡ đi;
- khi một lần gửi sau đó đạt các quy tắc, trước `finish`. Lần gửi bị một quy tắc từ chối thì không hỏi máy chủ, nên lỗi của các trường khác vẫn còn;
- khi item của nó nhận một `name` khác, chẳng hạn một ngôn ngữ khác của cùng một đoạn văn bản. Chỉ có chỉ số của dòng là được phép đổi;
- trong danh sách, lỗi đi cùng dòng của nó. Khi các dòng có `:key` riêng, như một id, lỗi đi theo dòng được di chuyển. Khi dùng chỉ số làm `:key`, lỗi mất lúc dòng khác đến vị trí đó, kể cả dòng có cùng giá trị, nếu các dòng là object;
- khi trường hiển thị một bản ghi khác: `id` của model, hoặc của một dòng hay object khác trên đường dẫn tới trường, là một id khác, hoặc trang đưa cho form một object `model` khác có các giá trị khác. Khi model có `id` không đổi, object mới vẫn là cùng một bản ghi. Khi không có `id`, trang nào tạo object model mới ở mỗi lần sửa sẽ mất toàn bộ các lỗi này khi sửa bất kỳ trường nào.

Khi nào câu trả lời đến quá muộn. Khi có `values`, các lỗi sau quay về trong `stale` và không được hiển thị:

- lỗi của những trường đã bị sửa, gỡ đi hoặc đổi tên từ lúc gửi, hoặc có dòng hay bản ghi đã là một dòng hay bản ghi khác theo các quy tắc ở trên. Các lỗi còn lại vẫn được hiện, kể cả ở dòng đã đổi chỗ;
- toàn bộ lỗi khi form đã được gửi lại, kể cả khi một quy tắc từ chối lần gửi đó, hoặc đã được reset toàn bộ, hoặc khi `values` thuộc về một form khác, chẳng hạn form trong một hộp thoại đã đóng rồi mở lại. `clearValidate()` xóa những gì đang hiển thị và không từ chối câu trả lời còn đang trên đường về.

**Hộp thoại chỉnh sửa giữ lại form của nó** (`i-modal` làm vậy khi không có `destroyOnClose`) lần lượt hiển thị hết bản ghi này đến bản ghi khác trong cùng một model. Câu trả lời cho bản ghi đầu có thể đến khi bản ghi thứ hai đang mở. Hãy reset form trước khi ghi bản ghi tiếp theo; cách này từ chối câu trả lời đó, dù dữ liệu có `id` hay không:

```ts
function edit(book: Book) {
  formRef.value?.resetFields() // Not after the next line: it would put back the first values.
  Object.assign(model, book)
  open.value = true
}
```

Những gì form không nhận thấy được:

- Khi dữ liệu không có `id` và không reset như trên: việc trang đã ghi một bản ghi khác vào cùng object `model`. Trường có giá trị giống nhau ở cả hai bản ghi sẽ giữ lỗi của nó, và nhận cả lỗi đến muộn.
- Khi không có `id` và dùng chỉ số làm `:key`: việc một dòng đã được thay bằng dòng mới có cùng giá trị ở cùng vị trí, trong một danh sách có cùng độ dài. Hãy đặt cho các dòng `:key` riêng. `id` rỗng, bằng `0` hoặc trùng giữa hai dòng được coi như không có.
- Khi dùng chỉ số làm `:key`, trong danh sách các giá trị thuần (`['a', 'a']`): việc một giá trị bằng nhau đã đến vị trí của giá trị đầu.
- Việc trang ghi một giá trị vào model không reactive. Thao tác sửa bằng control thì vẫn được nhận thấy.
- Việc một lỗi phụ thuộc vào hai trường ("ngày kết thúc đứng trước ngày bắt đầu"). Lỗi chỉ mất khi trường đang hiển thị nó được sửa.
- Trường chưa được render. Sau khi thêm một dòng, hãy `await nextTick()` trước khi đặt lỗi cho dòng đó.

Khi chính `id` là một trường của form, sửa trường này được tính là chuyển sang bản ghi khác: lỗi của các trường còn lại, hoặc của các trường còn lại trong dòng đó, sẽ mất.

`getFieldErrors(names?)` trả về những gì các trường đang hiển thị, theo thứ tự trên trang: `[{ name, errors, source }]`. `source` là `rule`, hoặc `server` với lỗi của `setFieldErrors`. Trong `computed`, kết quả cập nhật theo các trường, nên trang có thể tự dựng phần tóm tắt của riêng mình. Trường đang chạy quy tắc ở thời điểm đó không có lỗi nào của quy tắc.

## Các cách gửi form

Bảng sau cho biết mỗi cách gửi kiểm tra những gì trước khi form được gửi đi. "Trình duyệt" là `required`, `type`, `min` và các thuộc tính tương tự; "picker" là date picker hoặc time picker đã từ chối văn bản của nó; "quy tắc" là quy tắc của `IForm` trong Vue;
"đang bận" là nút submit đang `loading`; "gửi một lần" là `sendOnce` của Blade.

| Cách gửi | Event `submit` | Trình duyệt | Picker | Quy tắc | Đang bận | Gửi một lần | Nút trong dữ liệu |
|---|---|---|---|---|---|---|---|
| Bấm nút submit, kể cả nút nằm ngoài form có `form="<id>"` | có | kiểm tra | kiểm tra | kiểm tra | bị chặn | bị giữ | `name` và `value` của nút |
| Nhấn Enter trong một trường | có | kiểm tra | kiểm tra | kiểm tra | bị chặn, không có event | bị giữ | nút submit đầu tiên của form |
| `requestSubmit()` | có | kiểm tra | kiểm tra | kiểm tra | bị chặn | bị giữ | không có, hoặc nút được truyền vào |
| `novalidate` trên form | có | **bỏ qua** | kiểm tra | kiểm tra | bị chặn | bị giữ | như trên |
| Nút có `formnovalidate` | có | **bỏ qua** | **bỏ qua** | kiểm tra | bị chặn | bị giữ | `name` và `value` của nút |
| `form.submit()` trong script | **không** | **bỏ qua** | **bỏ qua** | **bỏ qua** | **không bị chặn** | **không bị giữ, không được đếm** | không có |

- `formnovalidate` và `form.submit()` không giống nhau. Cách đầu là một lần submit thật nhưng bỏ qua các bước kiểm tra của trình duyệt, dành cho "Save as draft": các handler vẫn chạy, và form không thể bị gửi hai lần bằng cách này.
  Cách thứ hai đi vòng qua mọi listener, nên thư viện này hay trang đều không thấy được. Trong script, hãy dùng `requestSubmit()`.
- Một upload chưa xong được xử lý như picker đã từ chối: ở chỗ bước đó bị bỏ qua, form được gửi mà không kèm tệp.
- Khi một bước kiểm tra của trình duyệt từ chối, trình duyệt không phát event `submit`, và với picker trong form không có `novalidate` cũng vậy. Với `novalidate`, và với picker trong một item có tên của `IForm` (Vue), event vẫn đến và lần submit bị chặn sau đó. Quy tắc của `IForm` chạy sau event và cho ra `finishFailed`.
- **Server kiểm tra lại mọi thứ**, dù trang làm gì: từng trường, kể cả những trường mà bản nháp được phép để trống, và quyền thực hiện việc đó. Ở chỗ trùng lặp gây hại, server tự từ chối request thứ hai
  (bằng unique index, hoặc một khóa được lưu cùng request đầu tiên). Script, tab thứ hai và trang không có JavaScript đều đi qua được tất cả những điều trên.

## Giá trị do trình duyệt điền vào

Trình duyệt điền các trường mà không cần gõ phím: trình quản lý mật khẩu, nút Back, và ở Firefox là tải lại trang. Khi tự điền, trình duyệt gửi `input` và `change`, và mọi trường đều nhận giá trị. Khi mở lại một trang, nó **không** gửi event nào, nên
các component tự xem lại, và thứ được hiển thị, được gửi và được giữ là cùng một giá trị:

- **Điều khiển gốc giữ giá trị** (HTML, Astro, Svelte, Blade không có `x-model`, React và Vue chỉ dùng `defaultValue`): giá trị được khôi phục giữ nguyên, và bộ đếm, rãnh trượt hoặc hàng được chọn được vẽ theo giá trị đó.
- **Trang giữ giá trị** (`v-model`, `x-model`, `value` trong React): giá trị của trang được ghi lại vào trường. Muốn giữ những gì đã gõ, trang tự lưu bản nháp.
- Điều khiển gửi dữ liệu qua input ẩn (switch, select, các picker và tree trong Blade) lại bắt đầu với giá trị của server. Mật khẩu cũng vậy: không trình duyệt nào điền lại.
- Chỉ điều khiển bị trình duyệt thay đổi mới được xử lý, và chỉ trên trang được mở lại. Trang được mở theo cách thông thường giữ nguyên: giá trị có tùy chọn, nút hoặc giới hạn đến sau, hoặc đã mất, vẫn nằm trong model,
  và trường mà người dùng đang gõ trong lúc script khởi động không bị ghi đè cũng không bị chốt. Trường đang có focus ở thời điểm đó sau khi nhấn Back giữ văn bản của trình duyệt cho đến phím tiếp theo.
- Không có `input`, `change` hay `submit` nào được phát cho việc này, nên bộ lọc tự submit khi thay đổi sẽ không submit sau khi nhấn Back. Lỗi mà server ghi cạnh một trường vẫn còn đến lần submit tiếp theo.
- Trang lấy lại từ back/forward cache trở về đúng như lúc rời đi, cùng giá trị và thông báo.
- Vue và `value` của React không đọc những gì đang có trong trường trước khi script của chúng khởi động: giá trị được tự điền sớm vào HTML do server trả về sẽ mất. Với form đăng nhập, trong React hãy truyền `defaultValue`, còn trong Vue hãy để script vẽ form.

## Tóm tắt lỗi

Với `errorSummary`, khi gửi form thất bại, một khung tóm tắt lỗi sẽ hiện ở đầu form. Tiêu đề của khung (`ispa.form.error-summary`, `tabindex="-1"`) nhận focus, nên trình đọc màn hình đọc tiêu đề trước. Bên dưới, mỗi trường lỗi là một liên kết gồm nhãn của item, rồi đến thông báo lỗi đầu tiên. Bấm vào liên kết sẽ đưa focus tới control của trường đó.

Khung cũng mở trường đó trước. Control phát một sự kiện `ispa:reveal` lan lên trên. Một `collapse` đang đóng hoặc một tab chưa được chọn (`tabs`, ở cả Vue và Alpine) sẽ giữ panel hoặc tab đó mở, hoặc tự chọn khi nghe thấy sự kiện này. Bất kỳ container nào khác cũng có thể lắng nghe sự kiện này. Một trường phải có sẵn trong trang thì mới được liệt kê. Vì vậy, panel chứa form item cần `forceRender`, còn tab thì phải đã được hiển thị ít nhất một lần.

Control không có id sẽ nhận id theo mẫu `<form name, or ispa-form>-<path of the field>` khi liên kết của nó được dùng.

Khung cập nhật theo các trường khi bạn sửa lỗi. Khi không còn lỗi nào, hoặc form được gửi thành công, khung sẽ biến mất. Nếu không bật `errorSummary`, focus vẫn chuyển đến trường lỗi đầu tiên như trước.

Trong Blade, `errorSummary` tạo khung ngay trên máy chủ, từ bag `$errors` của Laravel. Mỗi trường của một form item bên trong form có thông báo lỗi sẽ thành một liên kết tới `#<field name>`, theo thứ tự của các item. `ispaFormSummary` gắn id của control vào từng liên kết, focus tiêu đề khi trang tải xong, và xử lý việc mở panel hoặc tab khi người dùng bấm. Control được chọn là trường đang hiển thị mang tên đó. Nếu không có, đó là phần nhận được focus của phần tử có `data-field="<field name>"`: form item ghi thuộc tính này lên phần tử gốc của nó (switch, upload), còn select có ô tìm kiếm thì ghi lên input của select.

## Blade

Ba prop chỉ form Blade có. Hướng dẫn `packages/blade/docs/forms.md` có sẵn controller và view.

- `sendOnce` (mặc định `false`): lần gửi đầu được thực hiện, các lần sau bị chặn cho đến khi trang được thay, dù đến theo cách nào (cú bấm, Enter, `requestSubmit()`, nút có `formnovalidate`); `form.submit()` không phát event nên không bị chặn và cũng không được đếm. Không có gì bị vô hiệu hóa, nên nút đã bấm giữ nguyên name và value. Việc trình duyệt từ chối dữ liệu và lần gửi bị listener chặn không giữ form lại, nút có `formmethod="dialog"` cũng vậy. Trang lấy lại từ back/forward cache gửi lại được, trang mà người dùng chọn ở lại khi được hỏi (`beforeunload`) cũng vậy. `1` và `0` là bật và tắt. Số lớn hơn sẽ mở lại form sau số mili giây đó, dành cho câu trả lời giữ nguyên trang; câu trả lời vào một frame của trang mở lại form khi frame đã tải xong, câu trả lời ở tab khác thì sau một giây. Trang tự gửi form thì dispatch `ispa-send-wait` với promise của nó trong `detail`: form được giữ cho đến khi promise kết thúc. `ispa-send-again` mở lại form ngay. Trong lúc bị giữ, form có `data-sending`. Tính năng này cần plugin Alpine và không thay thế việc kiểm tra trên máy chủ.
- `formKey`: phân biệt các form có trùng tên trường. Form không dùng GET gửi khóa này dưới tên `_ispa_form`; sau một request bị từ chối và được trả về kèm input, chỉ form có đúng khóa đó hiện lỗi, tóm tắt lỗi và dữ liệu cũ (old input). Form không có khóa khi đó không hiện gì trong số này. Trang không dùng khóa nào thì mọi thứ như trước. Form GET bỏ qua khóa. Các trường phải được render bên trong thẻ của form: trường nằm trong slot của một component khác rồi mới được chuyển vào form sẽ không biết khóa.
- `errorBag`: tên error bag mà các item và phần tóm tắt đọc (mặc định `default`). Dùng riêng thì prop này chỉ tách lỗi, không tách dữ liệu cũ.

## Quy tắc

Quy tắc theo async-validator. Các khóa dùng được gồm `required`, `message`, `type`, `min`, `max`, `len`, `pattern`, `whitespace`, `enum`, `transform`, `validator(rule, value, callback)`, `warningOnly` và `trigger` (`change` hoặc `blur`). Quy tắc không khai báo `trigger` sẽ chạy theo `validateTrigger` của form; mặc định là khi blur, và cả khi thay đổi một khi item đã hiện thông báo. Trong thông báo, `${label}` được thay bằng nhãn của item. Quy tắc `required` không có thông báo sẽ dùng `ispa.form.required` ("Please enter ${label}").

Một `validator` trả lời theo một trong ba cách: gọi callback (không truyền gì, hoặc truyền một chuỗi hay một Error), trả về một promise (lý do reject là thông báo lỗi), hoặc trả về ngay: `true` là đạt; `false`, một Error hoặc một danh sách lỗi là không đạt. `false` mà không có `message` sẽ hiện `ispa.form.invalid`. Validator không trả về gì thì phải gọi callback, nếu không việc kiểm tra sẽ không bao giờ kết thúc.

Trong Vue, validator nhận giá trị đang có trong model. Với một lần gửi, và với một lời gọi `validate()` trong lúc có lần gửi đang chờ, mỗi validator, kể cả validator nằm trong `fields` hoặc `defaultField`, nhận bản sao riêng của danh sách, object thuần hoặc ngày. Những gì nó thay đổi trong bản sao sẽ mất: thay đổi đó không đến được model, quy tắc tiếp theo hay `finish`; `finish` mang giá trị trong model mà tất cả quy tắc đã đánh giá. Muốn sửa một giá trị, hãy ghi vào model (`model.name = value.trim()`). `transform` cũng nhận một bản sao và chỉ thay đổi những gì quy tắc của chính nó đánh giá; bên trong `fields` và `defaultField` thì thay đổi cả những gì các quy tắc đứng sau nó trong cùng danh sách đánh giá. `Map`, `Set` và instance của class không được sao chép: validator nào thay đổi chúng là thay đổi model, việc này gây ra một lượt mới, nên validator lại chạy trên chính thay đổi của mình.

Các quy tắc có sẵn khác cũng gọi trường bằng nhãn của item ("Phone must be at least 3 characters"), hoặc bằng `name` nếu item không có nhãn. Nội dung thông báo là các chuỗi `ispa.form.*`, mỗi quy tắc một chuỗi (`string-min`, `number-range`, `email`), nên trang dịch chúng như mọi chuỗi khác. Các chỗ `${label}`, `${min}`, `${max}`, `${len}`, `${values}`, `${value}` và `${pattern}` được điền giá trị. Ngoài form item, `validateValue` của core lấy nội dung thông báo từ `messages`, và gọi trường là "field" khi không được truyền nhãn.

`labelSpacing` đặt khoảng cách dưới nhãn ở bố cục dọc: `default` là 8px, `tight` là 4px (class `.cms-form` của trang quản trị), `none` là không cách. Nếu item có `labelSpacing` riêng thì giá trị của item được dùng.

`disabled` vô hiệu hóa mọi control gốc bên trong, qua một `<fieldset>` có `display: contents`; trường có khung riêng cũng mang giao diện disabled. Slider, rate và vùng thả tệp của upload không phải control gốc: chúng đọc trạng thái này từ form.

`Form.useForm(model, rules)` dành cho các trang giữ một object trạng thái nằm ngoài form. Gọi `resetFields()` sẽ đưa các giá trị của object về giá trị lúc hàm được gọi.
