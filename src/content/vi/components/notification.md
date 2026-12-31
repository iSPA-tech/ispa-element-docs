---
summary: "Nơi hiển thị thông báo có tiêu đề, mô tả và hành động tùy chọn. Thông báo được gọi từ code và xếp chồng ở một góc màn hình."
keyboard:
  - "chuyển đến nút hành động và nút bỏ qua của một thông báo"
  - "bỏ qua thông báo đang có focus"
  - "bỏ qua bằng nút bỏ qua đang có focus"
reduced:
  - "xuất hiện ngay lập tức"
---
# Notification

Notification dài hơn toast, gồm tiêu đề và có thể thêm phần mô tả, một hành động. Nếu chỉ cần một dòng phản hồi thì bạn dùng `message` (toast).

## Thiết lập

Đặt một `<i-notification />` gần gốc của ứng dụng, cạnh `<i-toast />`.

## Gọi một notification

```ts
import { notification } from '@ispa-tech/element-vue'

notification.success({ message: 'Backup finished', description: 'Saved 214 files.' })
notification.open({ message: 'New version', description: 'Reload to update.', key: 'update', duration: 0 })
notification.close('update')
notification.destroy()
```

`open`, `success`, `error`, `warning` và `info` đều nhận một object:

| Trường | Ý nghĩa |
|---|---|
| `message` | Tiêu đề: một chuỗi hoặc một VNode |
| `description` | Văn bản dưới tiêu đề: một chuỗi hoặc một VNode (tùy chọn) |
| `duration` | Số giây hiển thị trên màn hình, mặc định là 4.5 (thông báo lỗi thì ở lại). Đặt `0` hoặc `null` để giữ thông báo cho đến khi bị đóng |
| `key` | Gọi lần thứ hai với cùng `key` sẽ thay thế thông báo tại chỗ |
| `placement` | `topRight` (mặc định), `topLeft`, `top`, `bottomRight`, `bottomLeft`, `bottom` |
| `btn` | Một hành động nằm dưới phần mô tả: một VNode, hoặc một hàm trả về VNode |
| `onClose` | Được gọi khi thông báo biến mất |
| `merge` | `false` giữ một thông báo lặp lại thành một thông báo riêng |

`close(key)` đóng một thông báo, còn `destroy()` đóng tất cả. Thông báo được gọi trước khi host được mount sẽ chờ đến khi host sẵn sàng.

## Hành vi

- Tối đa năm thông báo được hiển thị cùng lúc, hoặc ba khi màn hình hẹp hơn 640px; giới hạn thay đổi theo khi cửa sổ vượt qua chiều rộng đó. Các thông báo còn lại không bị mất mà xếp hàng chờ, khi có chỗ trống thì cái cũ nhất hiện ra trước, và bộ đếm thời gian của một thông báo bắt đầu khi nó hiện ra. Một thông báo lỗi đang ở lại cũng được tính như mọi thông báo khác. Khi cửa sổ hẹp lại, các thông báo mới nhất quay lại hàng chờ với thời gian còn lại của chúng (thông báo đang nằm dưới con trỏ hoặc đang giữ focus thì ở lại).
- `close(key)` và việc thay thế theo key cũng có tác dụng với một thông báo đang chờ. Đóng nó sẽ gọi `onClose` của nó, dù nó chưa từng hiện ra.
- Một thông báo có cùng loại, tiêu đề và mô tả với một thông báo đang hiện hoặc đang chờ sẽ không được thêm lần nữa: thông báo đầu tiên hiện `×2` (được đọc là "2 times"), giữ nguyên vị trí và placement, và bộ đếm thời gian của nó chạy lại từ đầu; mọi `onClose` đều được gọi khi nó biến mất. Thông báo có `key`, `btn`, có tiêu đề hoặc mô tả là VNode, hoặc có `merge: false` không bao giờ được gộp vào thông báo khác.
- Trên màn hình cảm ứng, vuốt sang phải sẽ bỏ qua thông báo.
- Bộ đếm thời gian dừng khi con trỏ chuột hoặc bút nằm trên thông báo, hoặc khi focus nằm bên trong thông báo; mỗi điều kiện có tác dụng độc lập. Một lần chạm không làm bộ đếm dừng.
- Khi một modal dialog đang mở, host nằm bên trong dialog trên cùng (dưới dạng popover thủ công, nên khung của dialog không làm nó bị lệch hay bị cắt), và quay về chỗ cũ khi dialog đóng. Mọi thứ bên ngoài modal dialog đang mở đều bị che và inert, nên nhờ cách này mà thông báo phát ra khi lưu thất bại vẫn đọc được và các nút của nó vẫn bấm được. Nhấn Escape trên một thông báo không đóng dialog.
- Escape bỏ qua thông báo đang có focus. Focus sẽ chuyển sang thông báo kế tiếp, hoặc quay về vị trí trước đó.
- Trên điện thoại, mọi vị trí đều rộng hết chiều ngang, ở phía trên hoặc phía dưới màn hình.

## Khả năng truy cập

Có hai vùng live ẩn, mỗi vùng đọc mỗi thông báo một lần. Thông báo `error` được đọc ngay (`assertive`). Các loại còn lại được đọc khi trình đọc màn hình rảnh (`polite`). Nội dung được đọc là tiêu đề, rồi đến phần mô tả. Nhiều thông báo phát ra cùng lúc được đọc lần lượt.

## Lớp expressive

Khi `data-motion="expressive"`, thông báo trượt vào trong 280ms. Khi `data-look="expressive"`, thẻ thông báo có nền mờ kiểu kính.
