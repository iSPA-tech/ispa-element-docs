---
summary: "Ô nhập văn bản có gợi ý. Gợi ý hiện ra khi người dùng gõ, nhưng người dùng vẫn có thể nhập bất kỳ nội dung nào."
keyboard:
  - "Mở danh sách gợi ý. Nhấn mũi tên xuống hoặc lên để chuyển sang gợi ý kế tiếp hoặc gợi ý trước đó."
  - "Đưa gợi ý đang được chọn vào ô nhập mà không gửi biểu mẫu. Nếu chưa chọn gợi ý nào hoặc danh sách đang đóng, Enter sẽ do biểu mẫu xử lý."
  - "Đóng danh sách gợi ý và giữ nguyên nội dung đã gõ."
  - "Đóng danh sách gợi ý và chuyển focus sang phần tử kế tiếp."
reduced:
  - "Danh sách hiện ngay lập tức."
---
# Auto-complete

Đây là một ô nhập văn bản có gợi ý. `v-model` giữ phần văn bản. Người dùng có thể chọn một gợi ý, hoặc gõ bất kỳ nội dung nào họ muốn.

- `options`: một danh sách chuỗi, hoặc các đối tượng `{ value, label }`. Khi người dùng chọn một gợi ý, `value` của gợi ý đó được đưa vào ô nhập và component phát ra `select`. Các giá trị phải là duy nhất.
- `filterOption`: `true` (mặc định) giữ lại các gợi ý có chứa chữ đã gõ. Bạn cũng có thể truyền một hàm `(input, option)` để tự quyết định gợi ý nào được giữ. Nếu đặt `false`, component hiển thị gợi ý đúng như bạn đưa vào. Cách này phù hợp khi gợi ý lấy từ máy chủ qua sự kiện `search`.
- `optionsFor`: khi `filterOption` là false, là chuỗi mà danh sách `options` hiện tại được tìm theo, giống như ở [select](select.md#tim-kiem-tren-server). Khi người dùng đã gõ sang nội dung khác, các gợi ý bị vô hiệu hóa. Dù có prop này hay không, sau khi gõ vẫn chưa có gợi ý nào được chọn, nên phím Enter sẽ gửi đúng nội dung đã gõ cho form.
- Trong khi bộ gõ đang soạn chữ (Telex tiếng Việt, pinyin), văn bản vẫn lọc các gợi ý, còn các phím của bộ gõ không chọn gợi ý nào. `search` mang văn bản khi việc soạn kết thúc hoặc đã tạm dừng 400 ms, mỗi văn bản một lần, như ở [select](select.md#van-ban-cua-bo-go). `update:modelValue` và `change` mang từng bước, nên giá trị luôn là văn bản đang hiển thị, và một lần submit giữa chừng một từ sẽ gửi đúng văn bản đó.
- Danh sách chỉ hiện khi có gợi ý để hiển thị.
- `allowClear` thêm một nút xóa nhanh nội dung ô nhập. Nút này không nằm trong thứ tự Tab.

Các phím Home, End và Page Up/Page Down di chuyển con trỏ trong ô nhập, như mọi ô nhập văn bản khác. Chỉ có phím mũi tên và Enter điều khiển danh sách gợi ý.

Component báo sự thay đổi và sự kiện blur cho form item thông qua tùy chọn plugin `formField`, giống như `i-input`. Thông báo mà form item hiển thị là phần mô tả của ô nhập gốc (`aria-describedby`).

## Lớp expressive

Với `data-motion="expressive"`, bảng gợi ý mờ dần và phóng to từ vị trí neo (`animate-pop-in`, 160ms). Gốc phóng to đi theo `data-placement`, nên khi bảng bị lật lên phía trên, nó sẽ phóng ra từ cạnh dưới. Với `data-look="expressive"`, bảng có nền kính mờ (`bg-glass`, `backdrop-blur-md`, `inset-ring-glass-line`, `shadow-lift`). Bảng không có hiệu ứng thoát. Khi đóng, bảng biến mất ngay, nên không để lại một bảng đang mờ dở. Tám gợi ý đầu tiên hiện dần, mỗi gợi ý cách nhau 15ms.
