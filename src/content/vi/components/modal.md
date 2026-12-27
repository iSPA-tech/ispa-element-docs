---
summary: "Hộp thoại nằm trên trang, có tiêu đề, phần nội dung và các nút OK, Cancel. Component được xây dựng trên thẻ dialog modal gốc của trình duyệt."
keyboard:
  - "phát cancel và yêu cầu đóng, trừ khi keyboard là false hoặc confirmLoading là true"
  - "chuyển giữa các điều khiển trong hộp thoại. Trang phía sau bị vô hiệu hóa (inert)."
  - "nhấn nút đang có focus, kể cả nút đóng"
reduced:
  - "xuất hiện ngay lập tức"
---
# Modal

Hộp thoại nằm trên trang và chặn trang cho đến khi người dùng trả lời. Đây là thẻ `<dialog>` gốc, được mở bằng `showModal()`. Nhờ vậy hộp thoại nằm trong top layer của trình duyệt, nên không cần z-index để quyết định lớp nào nằm trên. Trang phía sau bị vô hiệu hóa. Phím Escape được gửi đến dưới dạng event `cancel`, và component là nơi xử lý event này.

```vue
<i-modal v-model="open" title="Rename the tag" :confirm-loading="saving" @ok="save" @cancel="reset">
  <i-input v-model="name" />
</i-modal>
```

Component không tự đóng. Khi bạn bấm OK, Cancel, nút đóng, bấm vào vùng tối, hoặc nhấn Escape, component phát `ok` hoặc `cancel`. Với bốn cách hủy, component cũng phát `update:modelValue` với giá trị `false`. Trang của bạn là nơi đặt `modelValue`. Đó là cách modal hoạt động.

## Hành vi

- Phần nội dung được render lần đầu khi modal mở, và được giữ lại cho các lần sau. Nếu đặt `destroyOnClose`, nội dung sẽ bị gỡ khi đóng.
- Khi `confirmLoading` là true, kết quả chưa được biết: các yêu cầu đóng bị bỏ qua, còn Cancel và nút đóng bị vô hiệu hóa. Trang vẫn có thể tự đóng hộp thoại.
- React và Svelte: `onOk` / `onok` có thể trả về một promise, và điều tương tự được áp dụng cho đến khi promise kết thúc (trong Svelte còn áp dụng khi `confirmLoading` là true). Sau khi promise kết thúc, dù thành công hay bị reject, người dùng có thể đóng hộp thoại trở lại. Trong Svelte, hộp thoại đóng khi promise thành công, trừ khi nó trả về `false`; trong React, việc đóng do trang đảm nhiệm.
- Blade: listener của `ispa-ok` có thể gọi `event.detail.wait(promise)`, và điều tương tự được áp dụng cho đến khi promise kết thúc; OK không phát `ispa-ok` lần thứ hai. Khi promise thành công, hộp thoại đóng, hoặc form của `okForm` được gửi; khi bị reject, hộp thoại vẫn mở, không có gì được gửi và có thể bấm OK lại. Nếu trong lúc đó trang đã đóng hộp thoại, hộp thoại được để yên, kể cả khi nó đã được mở lại. Nếu không có `wait`, hộp thoại đóng ngay, và một nút OK dạng submit gửi form của nó ngay.
- HTML và Astro không có trạng thái chờ: OK đóng hộp thoại ngay.
- Khôi phục: modal không giữ trạng thái nào về request. Khi request thất bại, trang đặt `confirmLoading` thành false và hiện thông báo lỗi của riêng nó; hộp thoại vẫn mở, và OK, Cancel, nút đóng, Escape cùng vùng tối hoạt động trở lại ngay.
- Escape và bấm vào vùng tối sẽ hủy, trừ khi `keyboard` hoặc `maskClosable` là false. Nếu thao tác nhấn bắt đầu bên trong hộp thoại và kết thúc ở vùng tối (ví dụ kéo chuột qua một đoạn văn bản), thao tác đó không tính là hủy.
- Việc đóng dialog do trang quyết định. Escape được xử lý hết ngay ở key down, kể cả khi `keyboard` là false: trình duyệt chỉ cho trang chặn event `cancel` của dialog một lần cho mỗi thao tác của người dùng, sau đó tự đóng dialog. Nếu dialog vẫn bị đóng theo cách gốc của trình duyệt (cử chỉ back lần thứ hai, một form có `method="dialog"`), component phát yêu cầu đóng, và hiện lại dialog nếu trang vẫn giữ nó mở. Khóa cuộn luôn được mở khi modal cuối cùng đóng.
- Mỗi lần nhấn Escape chỉ đóng một lớp: panel, popconfirm hoặc tooltip bên trong hộp thoại đóng trước.
- Khi mở, trình duyệt đưa focus đến điều khiển đầu tiên bên trong. Khi đóng, focus quay lại phần tử đang giữ focus trước đó. Khi nhiều hộp thoại mở chồng lên nhau, focus quay về điều khiển của trang đã mở hộp thoại đầu tiên, dù chúng đóng theo thứ tự nào, kể cả khi một hộp thoại đang mở bị gỡ khỏi trang. Khi điều khiển mở hộp thoại nằm trong một menu hoặc panel đã đóng, focus chuyển đến nút của menu hoặc panel đó. Khi điều khiển chưa thể nhận focus (đang loading, bị disabled hoặc bị ẩn), focus chờ ở phần tử gần nhất bao quanh nó và chuyển sang điều khiển ngay khi có thể, trừ khi người dùng đã chuyển sang việc khác.
- Trang không cuộn khi hộp thoại đang mở. Các modal lồng nhau sẽ khóa trang một lần, và chỉ mở khóa khi modal cuối cùng đóng.
- `afterClose` được phát sau khi hộp thoại đã đóng xong.
- `footer`: nếu bỏ qua, phần chân gồm nút Cancel (kiểu mặc định) và nút OK (kiểu primary, hiện vòng quay khi `confirmLoading`). Hai nút cách nhau 8px và căn phải. Đặt `null` hoặc `false` để ẩn phần chân (trong Blade chỉ dùng được `false`: `null` được coi như không truyền). Slot `footer` sẽ thay thế hoàn toàn phần chân.
- `okType="danger"` là nút tô đặc màu đỏ; `okType="default"` là nút kiểu thường.
- `width` là một số tính bằng pixel, hoặc một độ dài CSS bất kỳ, kể cả `100%`. Chiều rộng không bao giờ vượt quá chiều rộng viewport trừ đi 32px.
- `wrapClassName` được thêm vào thẻ `<dialog>` gốc. `class` và `style` đặt trên component sẽ được chuyển đến panel.
- `fullscreen` làm panel lấp đầy viewport. Panel không còn chiều rộng, khoảng cách phía trên, margin hay bo góc. Panel là một cột flex: phần nội dung chiếm phần chiều cao còn lại và cuộn được, còn phần đầu và phần chân luôn ở vị trí cố định.
- `bodyStyle` là một object các thuộc tính CSS, được đặt lên phần tử nội dung.

## Lớp expressive

Khi `data-motion="expressive"`, panel bật ra (`animate-pop-in`, 220ms, hiệu ứng lò xo). Vùng tối hiện dần trong 200ms. Khi `data-look="expressive"`, không có gì thay đổi. Không có hiệu ứng khi đóng.
