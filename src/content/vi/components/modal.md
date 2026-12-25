---
summary: "Hộp thoại nằm trên trang, có tiêu đề, phần nội dung và các nút OK, Cancel. Component được xây dựng trên thẻ dialog modal gốc của trình duyệt."
keyboard:
  - "Escape: phát cancel và yêu cầu đóng, trừ khi keyboard là false."
  - "Tab và Shift+Tab: chuyển giữa các điều khiển trong hộp thoại. Trang phía sau bị vô hiệu hóa (inert)."
  - "Enter hoặc Space: nhấn nút đang có focus, kể cả nút đóng."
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
- Escape và bấm vào vùng tối sẽ hủy, trừ khi `keyboard` hoặc `maskClosable` là false. Nếu thao tác nhấn bắt đầu bên trong hộp thoại và kết thúc ở vùng tối (ví dụ kéo chuột qua một đoạn văn bản), thao tác đó không tính là hủy.
- Việc đóng dialog do trang quyết định. Escape được xử lý hết ngay ở key down, kể cả khi `keyboard` là false: trình duyệt chỉ cho trang chặn event `cancel` của dialog một lần cho mỗi thao tác của người dùng, sau đó tự đóng dialog. Nếu dialog vẫn bị đóng theo cách gốc của trình duyệt (cử chỉ back lần thứ hai, một form có `method="dialog"`), component phát yêu cầu đóng, và hiện lại dialog nếu trang vẫn giữ nó mở. Khóa cuộn luôn được mở khi modal cuối cùng đóng.
- Mỗi lần nhấn Escape chỉ đóng một lớp: panel, popconfirm hoặc tooltip bên trong hộp thoại đóng trước.
- Khi mở, trình duyệt đưa focus đến điều khiển đầu tiên bên trong. Khi đóng, focus quay lại phần tử đang giữ focus trước đó.
- Trang không cuộn khi hộp thoại đang mở. Các modal lồng nhau sẽ khóa trang một lần, và chỉ mở khóa khi modal cuối cùng đóng.
- `afterClose` được phát sau khi hộp thoại đã đóng xong.
- `footer`: nếu bỏ qua, phần chân gồm nút Cancel (kiểu mặc định) và nút OK (kiểu primary, hiện vòng quay khi `confirmLoading`). Hai nút cách nhau 8px và căn phải. Đặt `null` hoặc `false` để ẩn phần chân (trong Blade chỉ dùng được `false`: `null` được coi như không truyền). Slot `footer` sẽ thay thế hoàn toàn phần chân.
- `okType="danger"` làm nút OK có kiểu mặc định là màu đỏ. Nếu muốn nút OK tô đặc màu đỏ, hãy dùng `:ok-button-props="{ danger: true }"`.
- `width` là một số tính bằng pixel, hoặc một độ dài CSS bất kỳ, kể cả `100%`. Chiều rộng không bao giờ vượt quá chiều rộng viewport trừ đi 32px.
- `wrapClassName` được thêm vào thẻ `<dialog>` gốc. `class` và `style` đặt trên component sẽ được chuyển đến panel.
- `fullscreen` làm panel lấp đầy viewport. Panel không còn chiều rộng, khoảng cách phía trên, margin hay bo góc. Panel là một cột flex: phần nội dung chiếm phần chiều cao còn lại và cuộn được, còn phần đầu và phần chân luôn ở vị trí cố định.
- `bodyStyle` là một object các thuộc tính CSS, được đặt lên phần tử nội dung.

## Lớp expressive

Khi `data-motion="expressive"`, panel bật ra (`animate-pop-in`, 220ms, hiệu ứng lò xo). Vùng tối hiện dần trong 200ms. Khi `data-look="expressive"`, không có gì thay đổi. Không có hiệu ứng khi đóng.
