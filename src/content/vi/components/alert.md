---
summary: "Thông báo nằm ngay trong nội dung trang, có biểu tượng và màu theo trạng thái, có thể thêm tiêu đề và nút đóng."
keyboard:
  - "Nhấn Tab để chuyển focus đến nút đóng."
  - "Nhấn Enter hoặc Space để đóng thông báo."
---
# Alert

## Các biến thể

`default` là biến thể trung tính, nền tối hơn bề mặt xung quanh một chút. `info`, `success`, `warning` và `danger` có nền nhạt theo màu trạng thái và chữ màu tối. Nếu bạn truyền một variant không có trong danh sách, thông báo hiển thị như `default`. Prop `accent` thêm một viền bên trái cùng màu với variant.

`none` không có màu nào, dùng khi bạn muốn đặt màu nền và màu chữ bằng một class của trang. Biểu tượng khi đó giống với `default`.

## Vai trò

`danger` và `warning` dùng `role="alert"`, nên trình đọc màn hình đọc ngay khi thông báo xuất hiện, còn các variant khác dùng `role="status"`. Vì vậy, bạn chỉ nên dùng `danger` và `warning` cho những việc người dùng cần xử lý, đừng dùng để trang trí.

## Hiển thị

Bạn bật hoặc tắt thông báo bằng `modelValue` (dùng với `v-model`). Khi người dùng bấm nút đóng, thông báo ẩn đi và focus quay về nơi trước đó. Tiếp theo, component phát `update:modelValue` với giá trị `false` và `close` kèm event click. Nếu bạn không gắn `v-model`, thông báo vẫn tự ẩn.

## Nội dung

- `title` (hoặc slot `title`) là một tiêu đề ngắn. Prop này được hiển thị như văn bản thường, trong khi bản 0.x hiển thị như HTML.
- Tiêu đề này là heading cấp 3. `headingLevel` (từ 1 đến 6, giá trị khác được tính là 3) đặt nó vào đúng cấp trong dàn ý của trang, chẳng hạn cấp 2 cho một alert nằm ngay dưới tiêu đề trang. Cỡ chữ không đổi.
- Slot mặc định là nội dung thông báo.
- Biểu tượng đi theo variant và chỉ để trang trí. Nếu không cần, bạn đặt `showIcon` thành false.
- Slot `action` nằm ở cuối thông báo, trước nút đóng, và dùng cho một liên kết hoặc một nút nhỏ.

## Khoảng cách

Alert giữ lề dưới (`mb-2`) của bản 0.x, vì các trang hiện có đang phụ thuộc vào lề này.

## Thay thế bản 0.x

| Prop của 0.x | 2.x |
|---|---|
| `type` | `variant` (`type` vẫn dùng được) |
| `dismiss` | `dismissible` (`dismiss` vẫn dùng được) |
| `dismissText` | đã bỏ, tên của nút lấy từ `ispa.alert.dismiss` |
| `autoDismiss`, `href`, `hrefText`, `hrefTarget`, `icon`, `noIcon` | đã bỏ vì không trang nào dùng. Hãy đặt liên kết trong nội dung thông báo, và dùng toast cho các thông báo tự biến mất |

Nếu bạn truyền cả prop mới lẫn tên cũ của nó, prop mới được ưu tiên.
