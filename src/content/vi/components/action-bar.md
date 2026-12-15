---
summary: "Thanh ghim ở cuối cửa sổ, đưa ra bước tiếp theo cho các thay đổi chưa lưu hoặc cho những hàng đang được chọn."
keyboard:
  - "Di chuyển qua các nút mà trang đặt vào thanh."
  - "Nhấn nút đang được focus."
reduced:
  - "Hiện ra ngay lập tức."
---
# Action bar

Thanh này xuất hiện khi có việc cần xử lý: biểu mẫu có thay đổi chưa lưu (`unsaved`) hoặc một số hàng đang được chọn (`bulk`). Trang quyết định khi nào thanh mở và cung cấp các nút trong slot `actions`.

- `modelValue` (Vue `v-model`, Blade `open`) cho biết thanh có đang hiển thị hay không. Khi đóng, thanh có `hidden` và `inert`, nên không thể truy cập bằng bàn phím.
- Thông báo là một vùng live ở chế độ polite. Với `unsaved`, thanh hiển thị "You have unsaved changes"; với `bulk`, thanh hiển thị "{n} selected" theo `count` (`0` được đọc là "0 selected"). `message` hoặc slot mặc định sẽ thay thế đoạn văn bản này.
- Thanh không bao giờ nhận focus và không phản hồi phím Escape: trang tự quyết định cách thoát khỏi trạng thái này, bằng các nút của riêng nó.
- Thanh được cố định ở cuối cửa sổ nên không bao giờ làm trang dịch chuyển. Hãy thêm padding dưới cho trang trong lúc thanh mở, để thanh không che những dòng cuối hoặc nút hành động chính.
- Trong Blade, hãy gửi `ispa-action-bar` cùng `{ open, count }` (ví dụ `$dispatch('ispa-action-bar', { open: true })`) để mở, đóng hoặc cập nhật thanh.

## Expressive

Khi có `data-motion="expressive"`, thanh trượt lên 8px và mờ dần hiện ra trong 200ms.
