---
summary: "Thông báo nằm trong dòng nội dung, mang màu trạng thái, có biểu tượng, tiêu đề tùy chọn và nút đóng tùy chọn."
keyboard:
  - "chuyển focus đến nút đóng"
  - "đóng thông báo"
---
# Alert

## Các biến thể

`default` là biến thể trung tính (nền chìm). `info`, `success`, `warning` và `danger` dùng nền trạng thái dịu với chữ màu mực. Nếu variant không hợp lệ, component hiển thị như `default`. `accent` thêm viền trái theo màu của variant.

## Vai trò

`danger` và `warning` dùng `role="alert"` để công nghệ hỗ trợ đọc ngay lập tức. Các variant còn lại dùng `role="status"`. Chỉ dùng `danger` và `warning` cho những nội dung người dùng cần xử lý, không dùng để trang trí.

## Hiển thị

`modelValue` bật hoặc tắt hiển thị của thông báo (`v-model`). Nút đóng sẽ ẩn thông báo, sau đó phát `update:modelValue` với giá trị `false` và phát `close` kèm event click. Thông báo cũng tự ẩn khi không có `v-model` nào được gắn.

## Nội dung

- `title` (hoặc slot `title`) là tiêu đề ngắn. Nội dung này được hiển thị dưới dạng văn bản; bản 0.x hiển thị nó dưới dạng HTML.
- Slot mặc định là phần nội dung thông báo.
- Biểu tượng đi theo variant và chỉ mang tính trang trí. Đặt `showIcon` thành false để bỏ biểu tượng.
- Slot `action` nằm ở cuối thông báo, trước nút đóng: có thể là một liên kết hoặc một nút nhỏ.

## Chuyển từ ant-design

Các trang dùng `a-alert` giữ nguyên props. `type="error"` tương ứng với variant `danger`. `message` và `description` là các văn bản theo kiểu ant-design: khi có description (hoặc có nội dung trong slot mặc định), `message` là tiêu đề; khi đứng một mình, `message` là chính nội dung thông báo, với độ đậm bình thường như ant-design hiển thị. `closable` tương ứng với `dismissible`.

## Khoảng cách

Alert giữ lề dưới (`mb-2`) của bản 0.x, vì các trang hiện có đang phụ thuộc vào đó.

## Thay thế bản 0.x

| Prop của 0.x | 2.x |
|---|---|
| `type` | `variant` (`type` vẫn dùng được) |
| `dismiss` | `dismissible` (`dismiss` vẫn dùng được) |
| `dismissText` | đã bỏ; tên của nút là chuỗi `ispa.alert.dismiss` |
| `autoDismiss`, `href`, `hrefText`, `hrefTarget`, `icon`, `noIcon` | đã bỏ; không có trang nào dùng. Hãy đặt liên kết trong nội dung thông báo, và dùng toast cho các thông báo tự biến mất |

Khi truyền cả prop mới lẫn alias của nó, prop mới được ưu tiên.
