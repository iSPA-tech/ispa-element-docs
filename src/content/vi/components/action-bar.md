---
summary: "Thanh cố định ở cuối cửa sổ. Thanh hiện ra khi có thay đổi chưa lưu hoặc có hàng đang được chọn, kèm các nút cho bước tiếp theo."
keyboard:
  - "Nhấn Tab để di chuyển qua các nút do trang đặt vào thanh."
  - "Nhấn Enter hoặc Space để bấm nút đang được focus."
reduced:
  - "Thanh hiện ra ngay lập tức."
---
# Action bar

Thanh này hiện ra khi có việc cần làm: biểu mẫu có thay đổi chưa lưu (`unsaved`), hoặc có một số hàng đang được chọn (`bulk`). Trang quyết định khi nào thanh mở, và đưa các nút vào slot `actions`.

- `modelValue` (dùng với Vue `v-model`, hoặc `open` trong Blade) cho biết thanh có đang hiện hay không. Khi thanh đóng, nó có `hidden` và `inert`, nên bàn phím không thể đi tới được. Thanh không bao giờ tự thay đổi `modelValue` và không phát sự kiện nào: các nút của chính trang sẽ đóng thanh.
- Nội dung thông báo nằm trong một vùng live ở chế độ polite. Với `unsaved`, thanh đọc "You have unsaved changes". Với `bulk`, thanh đọc "{n} selected", số lấy từ `count`. Khi `count` là `0`, thanh đọc "0 selected". Nếu bạn truyền `message` hoặc nội dung slot mặc định, nội dung đó sẽ thay cho dòng chữ trên.
- Khi đang hiện, thanh đặt `--ispa-action-bar-offset`, nhờ vậy thanh báo offline, các nút float và các thông báo xếp phía trên nó. Khi thanh đóng lúc focus đang nằm bên trong, focus quay về nơi nó đã đi tới từ đó.
- Thanh không bao giờ nhận focus, và không phản hồi phím Escape. Trang tự quyết định cách thoát khỏi trạng thái này, bằng các nút do chính trang cung cấp.
- Thanh được cố định ở cuối cửa sổ nên không làm trang bị đẩy đi. Khi thanh đang mở, hãy thêm padding dưới cho trang. Nhờ vậy thanh không che mất các dòng cuối hoặc nút hành động chính.
- Trong Blade, hãy gửi sự kiện `ispa-action-bar` kèm `{ open, count }`, ví dụ `$dispatch('ispa-action-bar', { open: true })`. Cách này dùng để mở, đóng hoặc cập nhật thanh. `count` chỉ viết lại dòng chữ mặc định của `bulk`, không bao giờ thay `message` hay nội dung slot.

## Lớp expressive

Khi có `data-motion="expressive"`, thanh trượt lên 8px và hiện dần trong 200ms.
