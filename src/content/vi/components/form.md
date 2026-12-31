---
summary: "Form kiểm tra các i-form-item theo quy tắc, có nhiều kiểu bố cục và các phương thức gọi qua template ref."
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

- `validate(names?)` và `validateFields(names?)` chạy quy tắc của các trường được chỉ định, hoặc của mọi trường nếu không truyền tên. Khi dữ liệu đạt, promise resolve với giá trị của các trường đó, ví dụ `{ title, address: { city } }`. Khi không đạt, promise reject với `{ values, errorFields: [{ name, errors, warnings }], outOfDate }`. `outOfDate` là true khi một lần kiểm tra mới hơn đã bắt đầu trước khi lần này kết thúc. Trong Vue, giá trị này cũng là true khi một trong các trường bị reset hoặc form bị gỡ trước khi các quy tắc trả kết quả, và khi form đã dừng một vòng lặp (xem mục Gửi form). Trong những trường hợp đó, lời gọi kết thúc ngay. Vì đoạn mã đứng sau `await validate()` sẽ không chạy, bạn hãy bắt lỗi reject, và đừng hiện thông báo kiểu "vui lòng kiểm tra lại form" khi `outOfDate: true`.
  Vue có một hạn chế đã biết. Lời gọi resolve với các giá trị mà model đang giữ tại thời điểm resolve, nên giá trị được gõ hoặc được ghi trong lúc kiểm tra cũng nằm trong đó dù chưa được kiểm tra. `finish` không chứa giá trị như vậy, vì thế bạn nên lưu các giá trị của `finish`.
  Trong Vue, nếu date picker hoặc time picker đang giữ [văn bản không được chấp nhận](date-picker.md#van-ban-khong-duoc-chap-nhan), lời gọi sẽ reject, vì model vẫn giữ giá trị cũ. Picker nằm trong item không có tên, hoặc không nằm trong item nào, chỉ được hỏi khi lời gọi không truyền `names`, và mục của nó trong `errorFields` có tên `[]`. Picker đã bị `v-if` gỡ đi thì không được hỏi, vì vậy bạn hãy gọi `validate()` trước khi wizard chuyển bước.
  Cũng trong Vue, lời gọi đọc nội dung của ô ngày và ô giờ trước, kể cả ô đang có focus. Riêng ô số hoặc ô màu đang có focus, cũng như tag đang được gõ trong select, thì lời gọi để nguyên nội dung, vì người dùng còn gõ tiếp. Nếu nội dung đó ứng với một giá trị khác với giá trị trong model (số nằm ngoài giới hạn, nội dung không phải là số, tag chưa nhập xong), lời gọi reject với một mục cho trường đó trong `errorFields` và `outOfDate: false`. Nhờ vậy, trang lưu sau `await validate()` không thể lưu nhầm giá trị trước đó. Bản thân trường không hiện lỗi, vì trang có thể gọi hàm này sau mỗi phím. Bạn hãy hiện thông báo của mục đó, hoặc để nút lưu gửi form, vì khi gửi, form đọc nội dung trước.
- `resetFields(names?)` đưa mỗi trường về giá trị lúc trường đó được mount, đồng thời xóa thông báo của trường.
- `clearValidate(names?)` xóa các thông báo, trong Vue thì xóa cả thông báo của `setFieldErrors`.
- `scrollToField(name)` cuộn trường đó vào vùng nhìn thấy.
- `getFieldsValue(names?)` lấy giá trị hiện tại của các trường.
- `setFieldErrors(errors, values?)` và `getFieldErrors(names?)`, chỉ có trong Vue: xem mục Lỗi từ máy chủ.

Tên trường là một chuỗi hoặc một đường dẫn, ví dụ `['address', 'city']`. Khi cần truyền nhiều tên, bạn đưa chúng vào một mảng.

## Gửi form

Form xử lý event `submit` gốc của trình duyệt. Đầu tiên form phát `submit(event)`, kiểm tra mọi trường, rồi phát `finish(values)` hoặc `finishFailed(info)` và chuyển focus đến trường lỗi đầu tiên. Trong Vue, đó là trường đầu tiên theo thứ tự trên trang có thể nhận focus. Nếu mọi trường lỗi đều nằm trong panel `collapse` đang đóng hoặc tab chưa được chọn, form làm hiện trường đầu tiên, theo cách của liên kết trong tóm tắt lỗi, rồi đưa focus vào đó. Panel hoặc tab phát event thay đổi của nó như khi người dùng tự mở. Khi trang không cho phép thay đổi đó, form chuyển sang trường lỗi tiếp theo, còn khi trang mở panel muộn hơn thì trang phải tự chuyển focus. Focus đến control mang id của trường. Nếu không có, focus đến ô văn bản, checkbox hoặc slider đầu tiên của item, rồi mới đến button đầu tiên. Switch và button của upload cũng nhận focus giống như một input.

Trong Vue, mỗi lần gửi chỉ có một kết quả, được đưa ra khi lần kiểm tra mới nhất của mọi trường đã xong. Nếu trước đó lần gửi bị kết thúc bởi một lần gửi mới hơn, bởi `resetFields()` hoặc do form bị gỡ, form không phát gì.

Trong lúc một lần gửi đang chờ, những việc sau có thể chen vào:

- Một lời gọi `validate()` cho mọi trường thay thế các lần kiểm tra của lần gửi, còn `validate(names)` chỉ thay thế lần kiểm tra của những trường được nêu. Nếu một trong các trường đó có giá trị mới, lần gửi kiểm tra lại mọi trường. Nơi gọi hàm chỉ nhận kết quả của những trường nó đã nêu. Thao tác blur hoặc change không thay thế gì cả.
- Lần gửi mới hơn thay thế lần gửi đang chờ. `resetFields()`, kể cả khi chỉ reset một số trường hoặc được gọi trong handler của `submit`, và việc gỡ form đều kết thúc lần gửi đó. Khi lần gửi bị thay thế hoặc bị kết thúc, form không phát gì, và không trường nào bị kẹt ở trạng thái đang kiểm tra. Vì vậy, nếu trang bật trạng thái loading trong `submit` rồi tắt trong `finish` và `finishFailed`, bạn phải tự tắt trạng thái này khi reset form. Nếu một lời gọi `validate()` của trang vẫn đang chạy khi lần gửi mới thay thế lần cũ, nơi gọi vẫn nhận được kết quả như thường, nhưng các trường có thể không hiển thị kết quả đó.

Các giá trị trong `finish`, và trong `finishFailed` có trường bị lỗi, luôn là những giá trị mà tất cả quy tắc đã cùng kiểm tra. Mỗi lượt kiểm tra ghi nhận giá trị của mọi trường trong form rồi chạy các quy tắc. Nếu trong khoảng thời gian đó có giá trị từng khác với giá trị đã ghi nhận, một quy tắc có thể đã đọc giá trị mới cùng với các giá trị cũ. Vì vậy form chưa phát gì mà bắt đầu một lượt mới với các giá trị hiện tại. Điều này đúng cả khi giá trị đã trở lại như cũ, và bất kể ai là người ghi: người dùng đang gõ tiếp, trang, một handler `submit` bất đồng bộ, một quy tắc ghi vào trường khác, hoặc một quy tắc tự sửa trường của mình (`model.name = value.trim()`). Khi dùng form, bạn sẽ nhận thấy:

- Mọi quy tắc của form, kể cả quy tắc có hỏi server, có thể chạy từ hai lần trở lên trong một lần gửi, và event chỉ được phát sau lượt cuối cùng.
- Lượt mới lấy các trường mà form có tại thời điểm đó. Nếu có trường xuất hiện trong lúc gửi, đổi tên hoặc trở thành bắt buộc, form cũng chạy lượt mới. Trường đã bị gỡ thì được bỏ qua, nghĩa là lần gửi không chờ quy tắc của nó và cũng không tính lỗi mà quy tắc đó đã báo. `finish` có đủ mọi trường của form và không có trường nào khác.
- Hai lượt bổ sung đầu tiên bắt đầu ngay. Từ lượt thứ ba, form chờ cho các giá trị ngừng thay đổi trong 300 ms, hoặc trong khoảng thời gian bằng thời gian các quy tắc đã chạy (tối đa 10 giây), và chờ lâu hơn nếu như vậy vẫn chưa đủ. Vì thế, khi người dùng gõ tiếp sau khi gửi, kể cả có lúc ngừng tay, form chỉ chạy thêm vài lượt thay vì mỗi phím một lượt. Giá trị thay đổi trong lúc form đang chờ không phải do quy tắc ghi, nên những lượt phát sinh từ đó không được tính vào giới hạn.
- Lần gửi luôn kết thúc khi các quy tắc của nó trả kết quả. Form chạy lại các quy tắc thêm tối đa 10 lượt, không tính các lượt do người dùng gõ phím, và chờ các giá trị ổn định trong tổng cộng 60 giây. Thời gian chạy quy tắc được cộng thêm ngoài khoảng này. Sau đó form dừng lại và phát `finishFailed` với `outOfDate: true`. Vì vậy, một quy tắc được phép ghi một giá trị khi giá trị đó khác với giá trị đang có, nhưng không được ghi mỗi lần một giá trị mới (bộ đếm, thời gian), cũng không được đổi một trường trong lúc kiểm tra ở mọi lượt (`status = 'checking'`). Bạn nên để những trạng thái như vậy bên ngoài các trường.
- **Trang bắt buộc phải xử lý `outOfDate: true` trong `finishFailed`.** Giá trị này cho biết form đã dừng giữa chừng, chứ không phải có quy tắc báo dữ liệu sai. `errorFields` là `[]`, hoặc chứa những lỗi mà các quy tắc đã báo tính đến lúc đó. Với `[]`, form không hiện thông báo nào, tóm tắt lỗi để trống và focus không di chuyển, nên nếu trang không xử lý thì người dùng không thấy gì. Bạn hãy tắt trạng thái loading và hiện thông báo, chẳng hạn: "Biểu mẫu đã thay đổi trong lúc đang được kiểm tra. Vui lòng lưu lại."
- Có trường hợp một giá trị không đọc hoặc không so sánh được, vì một getter hoặc `format()` bên trong nó ném lỗi, hoặc một getter tạo object mới không ngừng. Lần gửi khi đó cũng kết thúc như trên, và console cho biết đó là lỗi gì.
- Bạn cũng nên để tiến trình tải tệp lên bên ngoài các trường, vì lần gửi chờ cho đến khi giá trị các trường ngừng thay đổi. Những gì chỉ nằm trong model thì không được theo dõi.

Form xác định một giá trị có thay đổi hay không như sau:

- Văn bản, số, danh sách, object thuần, ngày, `Map`, `Set` và object không có prototype được so sánh theo nội dung, ở mọi độ sâu.
- Giá trị của một thư viện xử lý ngày (object có `isSame()` kèm theo thời điểm hoặc `format()`, như của `dayjs` và `moment`) được so sánh theo thời điểm và theo kết quả của `format()`. Nếu object có `isSame()` nhưng `format()` ném lỗi khi gọi không tham số, form không so sánh được, nên không thể gửi một form có trường chứa object như vậy.
- Instance của một class khác được so sánh theo class và các trường riêng của nó, trừ các `#fields` private, khi model là reactive. Hai instance không có trường nào được coi là khác nhau.
- Instance mà Vue không biến thành reactive (một `File`, instance được đánh dấu bằng `markRaw`, mọi instance trong một model không reactive) được coi là không đổi chừng nào vẫn là cùng một object. Form không nhận thấy những thay đổi bên trong và trao object đi nguyên trạng.
- Nếu giá trị bị đổi rồi được đặt lại trước khi đoạn mã khác kịp chạy, form không tính là thay đổi.
- Nếu một phần của giá trị trả về kết quả khác ở mỗi lần đọc (getter trả về `Math.random()`), phần đó không tính là thay đổi. Các phần bên cạnh vẫn được so sánh.

Có những thay đổi mà form không nhận thấy được:

- Giá trị mà quy tắc đọc nhưng không phải là trường của form, ví dụ `model.limit` không có form item. Khi giá trị này thay đổi trong lúc gửi, quy tắc không chạy lại. Bạn hãy đặt cho nó một form item, dùng `noStyle` nếu nó không có control, hoặc gọi kiểm tra lại.
- Giá trị đã trở lại như cũ vào lúc tất cả quy tắc chạy xong, nếu model không reactive hoặc nếu đó là một ngày bị sửa tại chỗ (`date.setTime()`).
- Giá trị mà một đoạn mã đổi đi rồi đoạn mã khác đặt lại, trong khi cả hai, cùng một quy tắc đọc giá trị ở khoảng giữa, đều chờ cùng một object promise (ví dụ một request được cache). Vì chúng chạy tiếp liền nhau, form coi trường hợp này như một đoạn mã đổi giá trị rồi đặt lại ngay. Các quy tắc có `await` riêng thì được phân biệt, tối đa mười `await` liên tiếp kể từ khi quy tắc bắt đầu.
- Quy tắc thay đổi trong lúc gửi. Form chỉ chạy lượt mới khi một trường trở thành bắt buộc, không còn bắt buộc, có quy tắc đầu tiên hoặc mất hết quy tắc. Còn khi một `min` hoặc `validator` thay đổi, lần gửi dùng kết quả của quy tắc đã chạy.
- Kết quả của một getter trả về giá trị khác ở mỗi lần đọc, kể cả khi quy tắc đọc nó.

Quy tắc nào cũng phải trả kết quả, và trang không nên gọi `validate()` trong vòng lặp, vì lần gửi chờ cả hai mà không giới hạn thời gian. Một quy tắc được phép kiểm tra trường khác, nhiều trường có thể cùng kiểm tra một trường, và một quy tắc có thể kiểm tra một trường cho từng dòng của danh sách. Chỉ khi một lần kiểm tra cứ quay lại một trường vì chính trường đó thì mới không có điểm dừng. Mọi thứ mà một lần gửi hoặc một lời gọi `validate()` gây ra, cho đến khi không còn lần kiểm tra nào đang chờ, được tính là một chu kỳ. Form dừng chu kỳ đó:

- sau khi một trường được kiểm tra 1000 lần mà không giá trị nào đổi, hoặc 100 lần khi các lời gọi nối tiếp nhau hoặc nêu tên nhiều trường (tối thiểu 20 lần). Với mỗi trường mà một lời gọi không nêu, form cho phép thêm tối đa mười lần, vì những trường đó có thể đạt tới con số này mà không hề quay vòng;
- sau 100 lời gọi mà các quy tắc thực hiện lồng bên trong nhau ngay lập tức và có quay lại;
- sau tổng cộng 1000 lời gọi `validate()`, hoặc nhiều hơn theo cùng cách đó khi chúng chỉ nêu ít trường của một form lớn. Con số này ít hơn khi một lời gọi nêu hơn 50 trường (100 lời gọi từ 500 trường trở lên), và cũng là giới hạn cho các lời gọi mang giá trị mới đến một lần gửi đang chờ. Form cũng dừng sau 1000 lần gửi hoặc reset trong khi các lần kiểm tra cũ còn đang chờ.

Khi đó, lần gửi phát `finishFailed` với `outOfDate: true`. Một lần gửi chỉ gặp kết quả này trong ba trường hợp: một chu kỳ bị dừng, số lượt chạm giới hạn, hoặc có giá trị không đọc được (xem ở trên). Mọi lời gọi `validate()` đang chờ đều reject với `outOfDate: true`, và không trường nào bị kẹt ở trạng thái đang kiểm tra. Những lời gọi tiếp theo cũng bị từ chối như vậy, cho đến khi các lần kiểm tra của chu kỳ đó chạy xong, hoặc form được gửi lại, hoặc các trường đang chờ được reset. Vì vậy, nếu có một lần kiểm tra không bao giờ trả kết quả thì sau khoảng 1000 lời gọi khác (ít hơn khi chúng nêu nhiều trường), các lời gọi sau đó có thể bị từ chối. Bản build dành cho phát triển ghi tên các trường ra console.

### Những việc form không làm

Form quản lý việc kiểm tra và lần gửi cho đến khi có kết quả. Từ `finish` trở đi, request thuộc về trang: trang gửi request, hiển thị trạng thái đang tải, chặn lần gửi khác cho đến khi biết kết quả và thử lại khi cần. Form không biết gì về request đó và nhận lần gửi tiếp theo vào bất kỳ lúc nào. Nếu một request đến hai lần, server phải bảo đảm rằng nó chỉ được thực hiện một lần (idempotency).

## Lỗi từ máy chủ

Trong Vue, `setFieldErrors(errors, values?)` đưa những lỗi mà không quy tắc nào phát hiện được về đúng trường. Form không biết gì về request, nên trang tự gửi các giá trị đi rồi chuyển lại cho form những lỗi mà server trả về. Ví dụ với phản hồi 422 của Laravel:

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

- `errors` chứa một thông báo hoặc một danh sách thông báo cho mỗi tên. Tên lồng nhau được viết bằng dấu chấm, giống key của `rules`. Lời gọi sau thay thế những gì lời gọi trước đã đặt cho cùng trường và giữ nguyên các trường khác. Danh sách rỗng xóa lỗi của trường. `clearValidate(names?)` cũng vậy, và khi không truyền tên thì xóa tất cả. Với `null` hoặc `undefined` (phản hồi không có `errors`), form không hiện gì, còn bản build dành cho phát triển thì cảnh báo.
- **Bạn phải truyền làm `values` chính object mà `finish` đã đưa**, không truyền bản sao (`{ ...values }`). Nhờ đó form biết phản hồi này thuộc về lần gửi nào. Khi không có `values`, form coi mọi lỗi là lỗi của các giá trị hiện tại, nên bạn chỉ làm vậy khi không gì có thể thay đổi trong lúc request đang chạy.
- Object mà `validate()` đưa ra không phải object của `finish`. Nếu bạn dùng object này, hoặc dùng bản sao, **mọi lỗi đều quay về trong `stale`**, ở mọi lần thử. Vì vậy, nút OK nằm ngoài form nên gửi form (`formRef.value.$el.requestSubmit()`), còn trang thì lưu trong `finish`. Nếu trang vẫn lưu sau `await validate()`, hãy gọi `clearValidate()` trước khi gửi request, truyền lỗi mà không kèm `values`, và khóa form cho đến khi có phản hồi.
- Kết quả trả về chứa những lỗi không được hiển thị, kèm thông báo, chia thành hai phần. **Trang cần hiển thị cả hai.** Phần `unknown` gồm các lỗi có tên không khớp với trường nào của form, hoặc, khi có `values`, không khớp với trường nào tại thời điểm gửi. Bản build dành cho phát triển cũng ghi tên chúng ra console. Phần `stale` gồm các lỗi về quá muộn (xem bên dưới).
  Lỗi của một phần tử trong một trường (`tags.1` với select chọn nhiều giá trị có tên `tags`) cũng nằm trong `unknown`, vì vậy bạn hãy đặt lỗi đó cho cả trường: `{ tags: … }`.
- Lỗi được hiển thị và được trình đọc màn hình đọc giống lỗi của quy tắc, có `aria-invalid` và `aria-describedby`, và có trong tóm tắt lỗi. Các giá trị được giữ nguyên. Cũng giống như với lỗi của quy tắc, item có `help` thì hiện nội dung của `help`, còn item có `noStyle` không có chỗ cho thông báo. Tóm tắt lỗi và `getFieldErrors` vẫn có lỗi đó.
- Focus chuyển đến trường đầu tiên trong số này có thể nhận focus, theo thứ tự trên trang, hoặc đến tiêu đề của tóm tắt lỗi. Khi form đang `disabled`, focus đợi đến khi trang bật form lại. Focus giữ nguyên vị trí khi người dùng đã chuyển sang thứ gì đó ngoài form, đã sửa một trường sau khi gửi, hoặc đang ở một trường mới xuất hiện sau lần gửi.
- Các quy tắc và lần gửi không xét đến lỗi này. `validate()` vẫn resolve dù lỗi còn đó, và lần gửi tiếp theo vẫn được thực hiện dù giá trị không đổi.
- Khi picker của trường đang chứa nội dung không được chấp nhận, thông báo này không hiện, vì nó nói về giá trị trước đó.
- Khi một quy tắc báo lỗi ở chính trường đó, thông báo của quy tắc được hiện thay, vì server thường lặp lại điều mà quy tắc đã nói. Thông báo của server hiện lại khi quy tắc đạt mà giá trị vẫn như cũ.

Mỗi lỗi gắn với một giá trị của một trường. Lỗi mất đi trong các trường hợp sau:

- khi giá trị đó thay đổi, bất kể ai thay đổi, và khi trường bị reset, xóa lỗi hoặc gỡ đi. Đặt lại giá trị cũ không làm lỗi quay lại;
- khi một lần gửi sau đó đạt các quy tắc, trước `finish`. Nếu lần gửi bị một quy tắc chặn, server không được hỏi, nên lỗi của các trường khác vẫn còn;
- khi item của nó nhận một `name` khác, chẳng hạn một ngôn ngữ khác của cùng một đoạn văn bản. Chỉ có chỉ số của dòng là được phép đổi;
- trong danh sách, lỗi đi cùng dòng của nó. Khi các dòng có `:key` riêng, như một id, lỗi đi theo dòng được di chuyển. Khi dùng chỉ số làm `:key` và các dòng là object, lỗi mất lúc dòng khác đến vị trí đó, kể cả dòng có cùng giá trị;
- khi trường hiển thị một bản ghi khác. Form nhận biết điều này khi `id` của model, hoặc của một dòng hay object khác trên đường dẫn tới trường, đổi thành một id khác, hoặc khi trang đưa cho form một object `model` khác có các giá trị khác. Nếu model có `id` không đổi, object mới vẫn là cùng một bản ghi. Nếu không có `id` mà trang tạo object model mới ở mỗi lần sửa, toàn bộ các lỗi này sẽ mất khi người dùng sửa bất kỳ trường nào.

Khi có `values`, form nhận biết được những lỗi về quá muộn. Các lỗi sau quay về trong `stale` và không được hiển thị:

- lỗi của những trường đã bị sửa, gỡ đi hoặc đổi tên từ lúc gửi, hoặc có dòng hay bản ghi đã được thay bằng dòng hay bản ghi khác theo cách xác định ở trên. Các lỗi còn lại vẫn được hiện, kể cả ở dòng đã đổi chỗ;
- toàn bộ lỗi khi form đã được gửi lại, kể cả khi một quy tắc chặn lần gửi đó, hoặc đã được reset toàn bộ, hoặc khi `values` thuộc về một form khác, chẳng hạn form trong một hộp thoại đã đóng rồi mở lại. `clearValidate()` chỉ xóa những gì đang hiển thị, không ngăn phản hồi còn đang trên đường về.

**Nếu hộp thoại chỉnh sửa giữ lại form của nó** (`i-modal` làm vậy khi không có `destroyOnClose`), các bản ghi lần lượt được hiển thị trong cùng một model. Phản hồi cho bản ghi đầu có thể về khi bản ghi thứ hai đang mở. Vì vậy, bạn hãy reset form trước khi ghi bản ghi tiếp theo để form bỏ qua phản hồi đó, dù dữ liệu có `id` hay không:

```ts
function edit(book: Book) {
  formRef.value?.resetFields() // Not after the next line: it would put back the first values.
  Object.assign(model, book)
  open.value = true
}
```

Có những trường hợp form không nhận thấy được:

- Trang đã ghi một bản ghi khác vào cùng object `model`, khi dữ liệu không có `id` và trang không reset như trên. Trường có giá trị giống nhau ở cả hai bản ghi sẽ giữ lỗi của nó, và nhận cả lỗi về muộn.
- Một dòng đã được thay bằng dòng mới có cùng giá trị ở cùng vị trí, trong một danh sách có cùng độ dài, khi không có `id` và dùng chỉ số làm `:key`. Bạn hãy đặt cho các dòng `:key` riêng. `id` rỗng, bằng `0` hoặc trùng giữa hai dòng được coi như không có.
- Một giá trị bằng nhau đã đến vị trí của giá trị đầu, trong danh sách các giá trị thuần (`['a', 'a']`) dùng chỉ số làm `:key`.
- Trang ghi một giá trị vào model không reactive. Nếu người dùng sửa bằng control thì form vẫn nhận thấy.
- Một lỗi phụ thuộc vào hai trường ("ngày kết thúc đứng trước ngày bắt đầu"). Lỗi chỉ mất khi trường đang hiển thị nó được sửa.
- Trường chưa được render. Sau khi thêm một dòng, bạn hãy `await nextTick()` trước khi đặt lỗi cho dòng đó.

Khi chính `id` là một trường của form, sửa trường này được tính là chuyển sang bản ghi khác, nên lỗi của các trường còn lại, hoặc của các trường còn lại trong dòng đó, sẽ mất.

`getFieldErrors(names?)` trả về những lỗi mà các trường đang hiển thị, theo thứ tự trên trang: `[{ name, errors, source }]`. `source` là `rule`, hoặc `server` với lỗi của `setFieldErrors`. Khi dùng trong `computed`, kết quả cập nhật theo các trường, nên trang có thể tự làm phần tóm tắt của riêng mình. Nếu một trường đang chạy quy tắc ở thời điểm đó, trường này chưa có lỗi nào của quy tắc.

## Các cách gửi form

Bảng sau cho biết mỗi cách gửi phải qua những bước kiểm tra nào trước khi form được gửi đi. "Trình duyệt" là `required`, `type`, `min` và các thuộc tính tương tự. "Picker" là date picker hoặc time picker đang giữ nội dung không được chấp nhận. "Quy tắc" là quy tắc của `IForm` trong Vue.
"Đang bận" là nút submit đang `loading`, còn "gửi một lần" là `sendOnce` của Blade.

| Cách gửi | Event `submit` | Trình duyệt | Picker | Quy tắc | Đang bận | Gửi một lần | Nút trong dữ liệu |
|---|---|---|---|---|---|---|---|
| Bấm nút submit, kể cả nút nằm ngoài form có `form="<id>"` | có | kiểm tra | kiểm tra | kiểm tra | bị chặn | bị giữ | `name` và `value` của nút |
| Nhấn Enter trong một trường | có | kiểm tra | kiểm tra | kiểm tra | bị chặn, không có event | bị giữ | nút submit đầu tiên của form |
| `requestSubmit()` | có | kiểm tra | kiểm tra | kiểm tra | bị chặn | bị giữ | không có, hoặc nút được truyền vào |
| `novalidate` trên form | có | **bỏ qua** | kiểm tra | kiểm tra | bị chặn | bị giữ | như trên |
| Nút có `formnovalidate` | có | **bỏ qua** | **bỏ qua** | kiểm tra | bị chặn | bị giữ | `name` và `value` của nút |
| `form.submit()` trong script | **không** | **bỏ qua** | **bỏ qua** | **bỏ qua** | **không bị chặn** | **không bị giữ, không được đếm** | không có |

- `formnovalidate` và `form.submit()` không giống nhau. Với `formnovalidate`, form vẫn được submit thật nhưng bỏ qua các bước kiểm tra của trình duyệt. Cách này dành cho nút "Save as draft": các handler vẫn chạy, và form không thể bị gửi hai lần.
  Còn `form.submit()` đi vòng qua mọi listener, nên cả thư viện lẫn trang đều không biết form đã được gửi. Trong script, bạn hãy dùng `requestSubmit()`.
- Upload chưa xong được xử lý như picker đang có lỗi. Ở những cách gửi bỏ qua bước kiểm tra đó, form được gửi mà không kèm tệp.
- Khi một bước kiểm tra của trình duyệt báo lỗi, trình duyệt không phát event `submit`. Với picker trong form không có `novalidate` cũng vậy. Còn khi form có `novalidate`, và với picker trong một item có tên của `IForm` (Vue), event vẫn được phát và lần gửi bị chặn sau đó. Quy tắc của `IForm` chạy sau event và cho ra `finishFailed`.
- **Server phải kiểm tra lại mọi thứ**, dù trang làm gì, từ từng trường, kể cả những trường mà bản nháp được phép để trống, cho đến quyền thực hiện thao tác. Ở những nơi mà dữ liệu trùng gây hại, server phải tự từ chối request thứ hai
  (bằng unique index, hoặc một khóa được lưu cùng request đầu tiên), vì script, tab thứ hai và trang không có JavaScript đều đi qua được tất cả các bước trên.

## Giá trị do trình duyệt điền vào

Trình duyệt có thể điền vào các trường mà người dùng không gõ phím nào, chẳng hạn qua trình quản lý mật khẩu, nút Back, và ở Firefox là khi tải lại trang. Khi tự điền, trình duyệt gửi `input` và `change` nên mọi trường đều nhận được giá trị. Nhưng khi mở lại một trang, trình duyệt **không** gửi event nào, vì vậy
các component tự kiểm tra lại để giá trị được hiển thị, được gửi và được giữ là một:

- **Khi ô nhập gốc giữ giá trị** (HTML, Astro, Svelte, Blade không có `x-model`, React và Vue chỉ dùng `defaultValue`), giá trị được khôi phục giữ nguyên, và bộ đếm, rãnh trượt hoặc hàng được chọn được vẽ theo giá trị đó.
- **Khi trang giữ giá trị** (`v-model`, `x-model`, `value` trong React), giá trị của trang được ghi lại vào trường. Nếu muốn giữ những gì người dùng đã gõ, trang phải tự lưu bản nháp.
- Những component gửi dữ liệu qua input ẩn (switch, select, các picker và tree trong Blade) lại bắt đầu với giá trị của server. Ô mật khẩu cũng vậy, vì không trình duyệt nào điền lại mật khẩu.
- Component chỉ xử lý những ô bị trình duyệt thay đổi, và chỉ trên trang được mở lại. Trang được mở theo cách thông thường giữ nguyên như cũ: nếu option, node hoặc giới hạn của một giá trị đến sau, hoặc đã mất, giá trị đó vẫn nằm trong model,
  và nếu người dùng đang gõ vào một trường trong lúc script khởi động, nội dung không bị ghi đè cũng không bị chốt. Sau khi nhấn Back, trường đang có focus ở thời điểm đó giữ nội dung của trình duyệt cho đến phím tiếp theo.
- Component không phát `input`, `change` hay `submit` trong trường hợp này, nên bộ lọc tự gửi khi có thay đổi sẽ không gửi sau khi người dùng nhấn Back. Lỗi mà server ghi cạnh một trường vẫn còn cho đến lần gửi tiếp theo.
- Trang lấy lại từ back/forward cache trở về đúng như lúc người dùng rời đi, với cùng giá trị và thông báo.
- Vue và `value` của React không đọc những gì đang có trong trường trước khi script của chúng khởi động, nên nếu trình duyệt tự điền sớm vào HTML do server trả về, giá trị đó sẽ mất. Với form đăng nhập, trong React bạn hãy truyền `defaultValue`, còn trong Vue hãy để script tạo form trên trình duyệt.

## Tóm tắt lỗi

Khi bật `errorSummary` và gửi form thất bại, một khung tóm tắt lỗi hiện ra ở đầu form. Tiêu đề của khung (`ispa.form.error-summary`, `tabindex="-1"`) nhận focus, nên trình đọc màn hình đọc tiêu đề trước. Bên dưới, mỗi trường lỗi là một liên kết gồm nhãn của item, rồi đến thông báo lỗi đầu tiên. Khi người dùng bấm vào liên kết, focus chuyển tới control của trường đó.

Nếu trường đang bị ẩn, khung làm trường hiện ra trước. Control phát event `ispa:reveal` lan lên trên. Khi nhận được event này, panel `collapse` đang đóng hoặc tab chưa được chọn (`tabs`, ở cả Vue và Alpine) chứa control đó sẽ tự mở hoặc tự được chọn. Bất kỳ container nào khác cũng có thể lắng nghe event này. Tuy nhiên, một trường phải có sẵn trong trang thì mới được liệt kê, vì vậy panel chứa form item cần `forceRender`, còn tab thì phải đã được hiển thị ít nhất một lần.

Nếu control không có id, khi liên kết của nó được dùng, control nhận id theo mẫu `<form name, or ispa-form>-<path of the field>`.

Khung cập nhật khi người dùng sửa từng lỗi, và biến mất khi không còn lỗi nào hoặc khi form được gửi thành công. Nếu không bật `errorSummary`, focus vẫn chuyển đến trường lỗi đầu tiên như trước.

Trong Blade, `errorSummary` tạo khung ngay trên server, từ bag `$errors` của Laravel. Mỗi trường của một form item bên trong form có thông báo lỗi sẽ thành một liên kết tới `#<field name>`, theo thứ tự của các item. `ispaFormSummary` gắn id của control vào từng liên kết, đưa focus vào tiêu đề khi trang tải xong, và cũng làm hiện trường rồi chuyển focus khi người dùng bấm vào liên kết. Control được chọn là trường đang hiển thị mang tên đó. Nếu không có, đó là phần nhận được focus của phần tử có `data-field="<field name>"`. Form item ghi thuộc tính này lên phần tử gốc của nó (switch, upload), còn select có ô tìm kiếm thì ghi lên input của select.

## React

Với React, package có một hook thay cho component. Hook giữ các giá trị, chạy quy tắc, đặt thông báo vào đúng trường và chỉ gửi một lần. Nó không vẽ gì cả: trang tự viết thẻ `<form>` gốc cùng các item và control, và gửi request bằng thư viện nào tùy bạn. Những gì các mục ở trên viết về Vue không áp dụng cho hook, tất cả đều nằm trong mục này.

```tsx
import { IButton, IFormItem, IInput, ISelect, useIspaForm } from '@ispa-tech/element-react'

function BookForm({ onSaved }: { onSaved: () => void }) {
  const [notice, setNotice] = useState('')
  const form = useIspaForm({
    initial: { title: '', shelf: null as number | null },
    fields: { title: { label: 'Title', rules: [{ required: true }] }, shelf: { label: 'Shelf' } },
    async onSubmit(values, { signal, setErrors }) {
      setNotice('')
      const answer = await fetch('/books', { method: 'POST', body: JSON.stringify(values), signal, headers: { 'Content-Type': 'application/json', Accept: 'application/json' } })
      if (answer.ok) return onSaved()
      if (answer.status !== 422) return setNotice('The book was not saved. Please try again.')
      const { unknown } = setErrors((await answer.json()).errors)
      setNotice(Object.values(unknown).flat().join(' '))
    },
  })
  return (
    <form {...form.props}>
      {notice && <p role="alert">{notice}</p>}
      <IFormItem {...form.item('title')}><IInput {...form.control('title')} /></IFormItem>
      <IFormItem {...form.item('shelf')}><ISelect {...form.control('shelf')} allowClear options={shelves} /></IFormItem>
      <IButton type="submit" variant="primary" loading={form.pending}>Save</IButton>
    </form>
  )
}
```

- `initial`: các giá trị đầu tiên. Hook không đọc lại prop này về sau. `reset(values)` đặt bộ giá trị đầu tiên mới, chẳng hạn khi hộp thoại mở cho một bản ghi khác.
- `fields`: `label` và `rules` theo tên trường. Tên có kiểm tra kiểu: `'address.city'`, `'rows.0.price'`. Nếu bạn khai báo bằng một hàm, hàm nhận các giá trị đang được kiểm tra, dùng cho các dòng lặp và cho quy tắc so sánh hai trường. `trigger` của quy tắc không có ý nghĩa ở đây, và quy tắc `warningOnly` không hiển thị gì.
- `check(values)`: trả về các thông báo theo tên trường, dành cho trang có hàm hoặc schema riêng. Hàm này chạy cùng với các quy tắc và có thể là hàm bất đồng bộ.
- `item(name)` đặt trên `IFormItem`, còn `control(name)` đặt trên control bên trong. `checked(name)` dành cho một `ICheckbox` đứng riêng. Select đã xóa lựa chọn cho giá trị `null`. Control có `disabled` vẫn được kiểm tra như các control khác.
- `set(name, value)` ghi một giá trị, hoặc nhận một hàm tính từ giá trị trước đó. Bạn thêm, xóa và đổi chỗ các dòng bằng cách ghi lại mảng. Thông báo đi theo dòng của nó chừng nào object của dòng vẫn là object cũ. Hãy dùng một key của dòng làm `key`, đừng dùng vị trí.
- `values`, `pending`, `validate(names?)` (hiển thị thông báo, không chuyển focus, và resolve với `true` khi các giá trị hiện tại đạt), `reset(values?)`.

Hook làm những việc sau:

- Lần gửi đầu tiên hiển thị các thông báo và chuyển focus đến trường lỗi đầu tiên. Từ đó trở đi, trường nào đang có thông báo thì được kiểm tra lại mỗi khi thay đổi. Nếu muốn kiểm tra khi người dùng rời khỏi trường, bạn gọi `validate([name])` trong `onBlur`.
- `onSubmit` luôn nhận đúng những giá trị đã được kiểm tra. Nếu có gì thay đổi trong lúc một quy tắc bất đồng bộ đang chạy, hook kiểm tra lại, tối đa mười lần. Sau đó `onFailed` nhận `outOfDate: true` mà không kèm lỗi nào, và trang phải thông báo cho người dùng.
- Trong lúc `onSubmit` chạy, `pending` là true và lần gửi khác không có tác dụng. Trang phải tự bắt lỗi của request. Dù kết quả thế nào, form sau đó cũng sẵn sàng trở lại. Người dùng vẫn sửa được các trường trong lúc chờ. Nếu hộp thoại đóng khi có phản hồi thì phần vừa sửa bị mất, vì vậy hãy vô hiệu hóa các trường nếu điều đó quan trọng.
- `setErrors` của lần gửi hiển thị những gì server từ chối. Thông báo về một giá trị đã thay đổi trong lúc chờ nằm trong `stale`. Thông báo không có `item` nào trên trang nằm trong `unknown`, và bạn hãy hiển thị nó phía trên form. Thông báo biến mất khi giá trị của nó thay đổi.
- Khi gọi `reset()` hoặc khi form bị gỡ, lần gửi đang chạy kết thúc: `signal` được abort, `onSubmit` không được gọi nữa và phản hồi đến muộn không được hiển thị. Nút reset của form không làm gì trong lúc form đang `pending`.
- Trường nằm trong một panel đang đóng của `ICollapse` được mở ra để nhận focus nếu panel có `forceRender`. Nếu không có, panel chưa từng được mở sẽ không chứa trường nào.

Hook không giữ bản nháp, không cảnh báo về thay đổi chưa lưu, và không giữ trạng thái nào bên ngoài component. Để có kiểu dữ liệu, bạn cần TypeScript 5.4 trở lên.

## Blade

Có ba prop chỉ form Blade mới có. Hướng dẫn `packages/blade/docs/forms.md` có sẵn controller và view.

- `sendOnce` (mặc định `false`): lần gửi đầu được thực hiện, các lần sau bị chặn cho đến khi trang được thay, dù người dùng gửi bằng cách nào (bấm chuột, Enter, `requestSubmit()`, nút có `formnovalidate`). Riêng `form.submit()` không phát event nên không bị chặn và cũng không được đếm. Không có gì bị vô hiệu hóa, nên nút đã bấm giữ nguyên name và value. Form không bị giữ lại khi trình duyệt báo dữ liệu sai, khi một listener chặn lần gửi, hoặc khi nút có `formmethod="dialog"`. Trang lấy lại từ back/forward cache gửi lại được, và trang mà người dùng chọn ở lại khi được hỏi (`beforeunload`) cũng vậy. Giá trị `1` và `0` là bật và tắt. Số lớn hơn sẽ mở lại form sau số mili giây đó, dành cho trường hợp phản hồi giữ nguyên trang. Nếu phản hồi vào một frame của trang, form mở lại khi frame đã tải xong, còn nếu ở tab khác thì sau một giây. Trang tự gửi form thì dispatch `ispa-send-wait` với promise của nó trong `detail`, và form được giữ cho đến khi promise kết thúc. `ispa-send-again` mở lại form ngay. Trong lúc bị giữ, form có `data-sending`. Tính năng này cần plugin Alpine và không thay thế việc kiểm tra trên server.
- `formKey` phân biệt các form có trùng tên trường. Form không dùng GET gửi khóa này dưới tên `_ispa_form`. Sau một request bị lỗi và được trả về kèm input, chỉ form có đúng khóa đó hiện lỗi, tóm tắt lỗi và dữ liệu cũ (old input), còn form không có khóa thì không hiện gì trong số này. Nếu trang không dùng khóa nào, mọi thứ vẫn như trước. Form GET bỏ qua khóa. Các trường phải được render bên trong thẻ của form, vì trường nằm trong slot của một component khác rồi mới được chuyển vào form sẽ không biết khóa.
- `errorBag` là tên error bag mà các item và phần tóm tắt đọc (mặc định `default`). Nếu dùng riêng, prop này chỉ tách lỗi, không tách dữ liệu cũ.

Nếu trang gửi form bằng script, `$ispaErrors(errors, { sent })` của plugin Alpine đưa các lỗi của phản hồi 422 về đúng form item. Hàm này hiểu tên có dấu chấm, ghi cho mỗi trường một dòng thông báo có `role="alert"` và chuyển focus đến trường lỗi đầu tiên. Thông báo được gỡ khi trường của nó thay đổi, ở lần gọi kế tiếp và khi form được reset. Hàm trả về `{ unknown, stale }`: `unknown` là các lỗi không có form item, còn `stale` là các lỗi về một giá trị đã khác với giá trị trong `sent`, tức `FormData` của request. Ngoài Alpine, bạn dùng `showFormErrors(form, errors, sent)`.

## Quy tắc

Các quy tắc viết theo async-validator. Những khóa dùng được gồm `required`, `message`, `type`, `min`, `max`, `len`, `pattern`, `whitespace`, `enum`, `transform`, `validator(rule, value, callback)`, `warningOnly` và `trigger` (`change` hoặc `blur`). Quy tắc không khai báo `trigger` sẽ chạy theo `validateTrigger` của form. Mặc định, quy tắc chạy khi blur, và chạy cả khi giá trị thay đổi một khi item đã hiện thông báo. Trong thông báo, `${label}` được thay bằng nhãn của item. Quy tắc `required` không có thông báo sẽ dùng `ispa.form.required` ("Please enter ${label}").

Một `validator` trả kết quả theo một trong ba cách. Nó có thể gọi callback (không truyền gì, hoặc truyền một chuỗi hay một Error), trả về một promise (lý do reject là thông báo lỗi), hoặc trả về ngay: `true` là đạt, còn `false`, một Error hoặc một danh sách lỗi là không đạt. `false` mà không có `message` sẽ hiện `ispa.form.invalid`. Nếu validator không trả về gì thì phải gọi callback, nếu không việc kiểm tra sẽ không bao giờ kết thúc.

Trong Vue, validator nhận giá trị đang có trong model. Trong một lần gửi, và trong một lời gọi `validate()` khi có lần gửi đang chờ, mỗi validator, kể cả validator nằm trong `fields` hoặc `defaultField`, nhận bản sao riêng của danh sách, object thuần hoặc ngày. Những gì nó thay đổi trong bản sao sẽ mất, không đến được model, quy tắc tiếp theo hay `finish`, vì `finish` mang giá trị trong model mà tất cả quy tắc đã kiểm tra. Muốn sửa một giá trị, bạn hãy ghi vào model (`model.name = value.trim()`). `transform` cũng nhận một bản sao và chỉ thay đổi những gì quy tắc của chính nó kiểm tra. Riêng bên trong `fields` và `defaultField`, nó thay đổi cả những gì các quy tắc đứng sau trong cùng danh sách kiểm tra. `Map`, `Set` và instance của class không được sao chép. Nếu validator thay đổi chúng thì model cũng thay đổi và form chạy một lượt mới, nên validator lại chạy trên chính thay đổi của mình.

Các quy tắc có sẵn khác cũng gọi trường bằng nhãn của item ("Phone must be at least 3 characters"), hoặc bằng `name` nếu item không có nhãn. Nội dung thông báo nằm trong các khóa `ispa.form.*`, mỗi quy tắc một khóa (`string-min`, `number-range`, `email`), nên trang dịch chúng như mọi dòng chữ khác. Các chỗ `${label}`, `${min}`, `${max}`, `${len}`, `${values}`, `${value}` và `${pattern}` được điền giá trị. Khi dùng ngoài form item, `validateValue` của core lấy nội dung thông báo từ `messages`, và gọi trường là "field" nếu không được truyền nhãn.

`labelSpacing` đặt khoảng cách dưới nhãn ở bố cục dọc: `default` là 8px, `tight` là 4px (class `.cms-form` của trang quản trị), `none` là không có khoảng cách. Nếu item có `labelSpacing` riêng thì giá trị của item được dùng.

`disabled` vô hiệu hóa mọi ô nhập gốc bên trong, qua một `<fieldset>` có `display: contents`. Những trường có khung riêng cũng mang giao diện disabled. Slider, rate và vùng thả tệp của upload không phải ô nhập gốc nên đọc trạng thái này từ form.

`Form.useForm(model, rules)` dành cho các trang giữ một object trạng thái nằm ngoài form. Khi bạn gọi `resetFields()`, các giá trị của object trở về giá trị lúc `Form.useForm` được gọi.
