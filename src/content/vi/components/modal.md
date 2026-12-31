---
summary: "Hộp thoại hiện đè lên trang với tiêu đề, phần nội dung và hai nút OK, Cancel, dựa trên thẻ dialog của trình duyệt."
keyboard:
  - "Phát cancel và yêu cầu đóng, trừ khi keyboard là false hoặc confirmLoading là true."
  - "Chuyển giữa các ô nhập và nút trong hộp thoại. Trang phía sau bị vô hiệu hóa (inert)."
  - "Bấm nút đang có focus, kể cả nút đóng."
reduced:
  - "Xuất hiện ngay lập tức."
---
# Modal

Modal là hộp thoại hiện đè lên trang và chặn mọi thao tác với trang cho đến khi người dùng trả lời. Component dùng thẻ `<dialog>` của trình duyệt và mở bằng `showModal()`, nên hộp thoại nằm trong top layer, bạn không phải đặt z-index để quyết định lớp nào nằm trên, và trang phía sau bị vô hiệu hóa. Khi người dùng nhấn Escape, trình duyệt phát event `cancel` và component tự xử lý event này.

```vue
<i-modal v-model="open" title="Rename the tag" :confirm-loading="saving" @ok="save" @cancel="reset">
  <i-input v-model="name" />
</i-modal>
```

Hộp thoại không bao giờ tự đóng mà chỉ báo cho trang biết. Component phát `ok` khi người dùng bấm OK, và phát `cancel` khi họ hủy bằng một trong bốn cách: bấm Cancel, bấm nút đóng, bấm vào vùng tối hoặc nhấn Escape. Khi hủy, component còn phát `update:modelValue` với giá trị `false`. Hộp thoại đóng hay không là do trang đặt `modelValue`.

## Hành vi

- Phần nội dung được render khi modal mở lần đầu và được giữ lại cho các lần sau. Với `destroyOnClose` (Vue, React), nội dung được gỡ sau khi hộp thoại đã đóng xong, nên form bên trong bắt đầu lại từ đầu.
- Khi `confirmLoading` là true, tức là chưa biết kết quả, mọi yêu cầu đóng đều bị bỏ qua, nút Cancel và nút đóng bị vô hiệu hóa. Trang vẫn có thể tự đóng hộp thoại.
- Trong React và Svelte, `onOk` / `onok` có thể trả về một promise, và hộp thoại cũng bị khóa như trên cho đến khi promise kết thúc (trong Svelte còn bị khóa khi `confirmLoading` là true). Sau đó, dù promise thành công hay bị reject, người dùng lại đóng được hộp thoại. Trong Svelte, hộp thoại tự đóng khi promise thành công, trừ khi promise trả về `false`. Trong React thì trang phải tự đóng.
- Trong Blade, listener của `ispa-ok` có thể gọi `event.detail.wait(promise)`. Hộp thoại cũng bị khóa như trên cho đến khi promise kết thúc, và nút OK không phát `ispa-ok` lần thứ hai. Khi promise thành công, hộp thoại đóng, hoặc form của `okForm` được gửi. Khi promise bị reject, hộp thoại vẫn mở, không có gì được gửi và người dùng có thể bấm OK lại. Nếu trong lúc chờ trang đã đóng hộp thoại thì kết quả của promise không còn tác động đến hộp thoại, kể cả khi hộp thoại đã được mở lại. Còn nếu không gọi `wait`, hộp thoại đóng ngay, và nút OK dạng submit gửi form ngay.
- HTML và Astro không có trạng thái chờ nên hộp thoại đóng ngay khi người dùng bấm OK.
- Khi request thất bại: modal không lưu gì về request, nên trang đặt `confirmLoading` thành false và tự hiện thông báo lỗi. Hộp thoại vẫn đang mở, và người dùng lại dùng được ngay OK, Cancel, nút đóng, phím Escape cùng vùng tối.
- Phím Escape và cú bấm vào vùng tối được hiểu là hủy, trừ khi `keyboard` hoặc `maskClosable` là false. Nếu người dùng nhấn chuột bên trong hộp thoại rồi thả ra ở vùng tối, ví dụ khi bôi đen một đoạn văn bản, thì không tính là hủy.
- Trang quyết định khi nào hộp thoại đóng, chứ không phải trình duyệt. Với mỗi thao tác của người dùng, trình duyệt chỉ cho trang chặn event `cancel` của dialog một lần, sau đó tự đóng dialog. Vì vậy, component chặn phím Escape ngay ở key down, kể cả khi `keyboard` là false. Nếu trình duyệt vẫn đóng dialog (cử chỉ back lần thứ hai, một form có `method="dialog"`), component phát yêu cầu đóng, và hiện lại dialog nếu trang vẫn giữ nó mở. Khi hộp thoại cuối cùng đóng, trang luôn cuộn lại được.
- Mỗi lần nhấn Escape chỉ đóng một lớp. Nếu bên trong hộp thoại đang mở một panel, popconfirm hoặc tooltip thì lớp đó đóng trước.
- Khi hộp thoại mở, trình duyệt đưa focus đến ô nhập hoặc nút đầu tiên bên trong. Trong Blade, nếu server trả về hộp thoại đang mở kèm các trường bị lỗi thì focus nằm ở trường lỗi đầu tiên (`aria-invalid`), trừ khi bên trong có phần tử mang `autofocus`.
- Khi hộp thoại đóng, focus quay lại phần tử đã mở nó, kể cả khi đó là một nút được bấm bằng chuột trong trình duyệt không đưa focus vào nút được bấm (Safari). Component lấy phần tử đang giữ focus lúc hộp thoại mở. Nếu không có phần tử nào giữ focus, hoặc focus chỉ nằm ở một phần tử bao quanh nút, component lấy nút được bấm gần nhất. Nếu trang tự mở hộp thoại khi chưa có gì được bấm, focus không chuyển đến nơi nào cụ thể. Nút nhận lại focus sau một cú bấm bằng con trỏ thì không hiện viền focus, còn sau một lần nhấn phím thì hiện theo cách của trình duyệt.
- Khi phần tử đã mở hộp thoại không còn hoặc không thể nhận focus:
  - nếu phần tử nằm trong một menu hoặc panel đã đóng, nút của menu hoặc panel đó nhận focus;
  - nếu phần tử nằm trong một hộp thoại cũng đã đóng, phần tử đã mở hộp thoại đó nhận focus, và cứ tiếp tục như vậy. Do đó, khi nhiều hộp thoại mở chồng lên nhau, focus cuối cùng về phần tử trên trang đã mở hộp thoại đầu tiên, dù chúng đóng theo thứ tự nào, kể cả khi một hộp thoại đang mở bị gỡ khỏi trang;
  - nếu phần tử đã bị gỡ hoặc không thể nhận focus mà hộp thoại chứa nó vẫn mở, hộp thoại đó nhận focus;
  - trong các trường hợp còn lại (đang loading, bị disabled, bị ẩn hoặc đã bị gỡ), focus chờ ở phần tử gần nhất bao quanh nó rồi chuyển vào ngay khi có thể, trừ khi người dùng đã chuyển sang chỗ khác.
- Focus không bao giờ đi vào một hộp thoại đã đóng và không bao giờ rời khỏi hộp thoại trên cùng. Nếu một hộp thoại khác đóng ở bên dưới, hoặc đóng đúng lúc hộp thoại trên cùng mở ra, focus vẫn ở nguyên chỗ.
- Khi có nhiều modal, drawer, confirm, lightbox hoặc command palette cùng mở, người dùng chỉ thao tác được với lớp trên cùng. Các lớp bên dưới có thuộc tính `inert` cho đến khi trở lại trên cùng, nên phím Tab, phím Enter, cú bấm và trình đọc màn hình đều không chạm tới được. Nếu trang đã đặt `inert` trước khi hộp thoại bị che, thuộc tính đó được giữ nguyên. Còn nếu trang đặt `inert` khi hộp thoại đang nằm dưới, thuộc tính bị gỡ khi hộp thoại trở lại trên cùng. Các panel của hộp thoại trên cùng (popover, select, picker chọn ngày hoặc giờ) được render bên trong hộp thoại đó nên vẫn dùng được. Cơ chế này không áp dụng cho một `<dialog>` mà trang tự mở, không qua các component trên.
- Trang phía sau không cuộn khi hộp thoại đang mở. Nếu có nhiều modal lồng nhau, trang chỉ bị khóa một lần và được mở khóa khi modal cuối cùng đóng.
- `afterClose` được phát sau khi hộp thoại đã đóng.
- `footer`: nếu bạn không truyền, phần chân gồm nút Cancel (kiểu mặc định) và nút OK (kiểu primary, hiện vòng xoay khi `confirmLoading`), căn phải và cách nhau 8px. Để ẩn phần chân, đặt `null` hoặc `false` (trong Blade chỉ dùng được `false`, vì `null` được coi như không truyền). Slot `footer` thay thế toàn bộ phần chân.
- `okType="danger"` cho nút nền đỏ, còn `okType="default"` cho nút kiểu thường.
- `width` là một số tính bằng pixel hoặc một độ dài CSS bất kỳ, kể cả `100%`. Hộp thoại không bao giờ rộng hơn chiều rộng viewport trừ đi 32px.
- `wrapClassName` được thêm vào thẻ `<dialog>` gốc, còn `class` và `style` đặt trên component được chuyển đến panel.
- `fullscreen` làm panel lấp đầy viewport, không còn chiều rộng riêng, khoảng cách phía trên, margin hay bo góc. Phần đầu và phần chân nằm yên tại chỗ, còn phần nội dung chiếm chiều cao còn lại và cuộn được.
- `bodyStyle` là một object chứa các thuộc tính CSS, được đặt lên phần tử nội dung.
- Trong React Native và Flutter, promise hoặc future của `onOk` cũng có tác dụng như trên. Nút Cancel, nút đóng, vùng tối phía sau và thao tác quay lại không làm gì cho đến khi nó kết thúc.

## Blade: hộp thoại đã mở sẵn sau khi tải lại trang

`open` render hộp thoại ở trạng thái mở, ví dụ sau khi form bị server trả lại vì lỗi. Lúc này không có cú bấm nào mở hộp thoại nên cũng không có chỗ để focus quay về. Khi đó bạn truyền vào `opener` id của phần tử cần nhận lại focus, phần tử này sẽ nhận focus khi hộp thoại đóng, kể cả khi phần tử khác trên trang đã giành focus lúc tải. Hộp thoại được mở bằng một cú bấm vẫn trả focus về nút đã bấm, còn `opener` chỉ dùng khi không có cú bấm nào.

## Lớp expressive

Khi có `data-motion="expressive"`, panel bật ra với hiệu ứng lò xo (`animate-pop-in`, 220ms), còn vùng tối hiện dần trong 200ms. `data-look="expressive"` không làm modal thay đổi. Hộp thoại không có hiệu ứng khi đóng.
