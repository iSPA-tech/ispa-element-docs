---
summary: "Nơi hiển thị thông báo có tiêu đề, mô tả và hành động tùy chọn. Thông báo được gọi từ code và xếp chồng ở một góc màn hình."
keyboard:
  - "Tab: chuyển đến nút hành động và nút bỏ qua của một thông báo."
  - "Escape: bỏ qua thông báo đang có focus."
  - "Enter hoặc Space: bỏ qua bằng nút bỏ qua đang có focus."
reduced:
  - "xuất hiện ngay lập tức"
---
# Notification

Notification dài hơn toast. Nó có tiêu đề, phần mô tả tùy chọn và một hành động tùy chọn. Nếu chỉ cần một dòng phản hồi, hãy dùng `message` (toast).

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
| `duration` | Số giây hiển thị trên màn hình, mặc định là 4.5. Đặt `0` hoặc `null` để giữ thông báo cho đến khi bị đóng |
| `key` | Gọi lần thứ hai với cùng `key` sẽ thay thế thông báo tại chỗ |
| `placement` | `topRight` (mặc định), `topLeft`, `top`, `bottomRight`, `bottomLeft`, `bottom` |
| `btn` | Một hành động nằm dưới phần mô tả: một VNode, hoặc một hàm trả về VNode |
| `onClose` | Được gọi khi thông báo biến mất |

`close(key)` đóng một thông báo. `destroy()` đóng tất cả. Thông báo được gọi trước khi host được mount sẽ chờ đến khi host sẵn sàng.

## Hành vi

- Tối đa tám thông báo được hiển thị cùng lúc. Thông báo thứ chín sẽ thay thế thông báo cũ nhất.
- Bộ đếm thời gian dừng khi con trỏ nằm trên thông báo, hoặc khi focus nằm bên trong thông báo; mỗi điều kiện có tác dụng độc lập.
- Khi một modal dialog đang mở, host nằm bên trong dialog trên cùng (dưới dạng popover thủ công, nên khung của dialog không làm nó bị lệch hay bị cắt), và quay về chỗ cũ khi dialog đóng. Mọi thứ bên ngoài modal dialog đang mở đều bị che và inert, nên nhờ cách này, thông báo phát ra khi lưu thất bại vẫn đọc được và các nút của nó vẫn bấm được. Nhấn Escape trên một thông báo không đóng dialog.
- Escape bỏ qua thông báo đang có focus. Focus sẽ chuyển sang thông báo kế tiếp, hoặc quay về vị trí trước đó.
- Trên điện thoại, mọi vị trí đều rộng hết chiều ngang, ở phía trên hoặc phía dưới màn hình.

## Khả năng truy cập

Có hai vùng live ẩn, mỗi vùng đọc mỗi thông báo một lần. Thông báo `error` được đọc ngay (`assertive`). Các loại còn lại được đọc khi trình đọc màn hình rảnh (`polite`). Nội dung được đọc là tiêu đề, rồi đến phần mô tả. Nhiều thông báo phát ra cùng lúc được đọc lần lượt.

## Lớp expressive

Khi `data-motion="expressive"`, thông báo trượt vào trong 280ms. Khi `data-look="expressive"`, thẻ thông báo có nền mờ kiểu kính.
