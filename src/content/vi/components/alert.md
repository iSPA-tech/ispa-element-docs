---
summary: "Thông báo nằm trong nội dung trang, có màu theo trạng thái, biểu tượng, tiêu đề (tùy chọn) và nút đóng (tùy chọn)."
keyboard:
  - "Nhấn Tab để chuyển focus đến nút đóng."
  - "Nhấn Enter hoặc Space để đóng thông báo."
---
# Alert

## Các biến thể

`default` là biến thể trung tính, dùng nền chìm. `info`, `success`, `warning` và `danger` dùng nền màu nhạt theo trạng thái, với chữ màu tối. Nếu bạn truyền một variant không có trong danh sách, thông báo sẽ hiển thị như `default`. `accent` thêm một viền bên trái, có màu theo variant.

`none` không có màu nào, dành cho một class của trang: class đó đặt màu nền và màu chữ. Biểu tượng là biểu tượng của `default`.

## Vai trò

`danger` và `warning` dùng `role="alert"`, nên trình đọc màn hình sẽ đọc ngay. Các variant còn lại dùng `role="status"`. Chỉ dùng `danger` và `warning` cho những việc người dùng cần xử lý. Đừng dùng chúng để trang trí.

## Hiển thị

`modelValue` bật hoặc tắt thông báo (dùng với `v-model`). Khi bấm nút đóng, thông báo sẽ ẩn đi (focus quay về nơi nó đã đến từ đó). Sau đó nó phát `update:modelValue` với giá trị `false`, và phát `close` kèm sự kiện click. Thông báo cũng tự ẩn nếu bạn không gắn `v-model`.

## Nội dung

- `title` (hoặc slot `title`) là tiêu đề ngắn. Nội dung này được hiển thị như chữ thường. Bản 0.x từng hiển thị nó như HTML.
- Slot mặc định là nội dung thông báo.
- Biểu tượng theo variant và chỉ dùng để trang trí. Đặt `showIcon` thành false để ẩn biểu tượng.
- Slot `action` nằm ở cuối thông báo, trước nút đóng. Đây có thể là một liên kết hoặc một nút nhỏ.

## Khoảng cách

Alert giữ lề dưới (`mb-2`) của bản 0.x, vì các trang hiện có đang phụ thuộc vào lề này.

## Thay thế bản 0.x

| Prop của 0.x | 2.x |
|---|---|
| `type` | `variant` (`type` vẫn dùng được) |
| `dismiss` | `dismissible` (`dismiss` vẫn dùng được) |
| `dismissText` | đã bỏ; tên của nút là chuỗi `ispa.alert.dismiss` |
| `autoDismiss`, `href`, `hrefText`, `hrefTarget`, `icon`, `noIcon` | đã bỏ; không trang nào dùng. Hãy đặt liên kết trong nội dung thông báo, và dùng toast cho các thông báo tự biến mất |

Khi bạn truyền cả prop mới lẫn alias của nó, prop mới sẽ được ưu tiên.
