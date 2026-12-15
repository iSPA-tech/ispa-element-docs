---
summary: "Nơi chứa các thông báo gồm tiêu đề, mô tả và hành động tùy chọn, được gọi từ code và xếp chồng ở một góc màn hình."
keyboard:
  - "chuyển đến nút hành động và nút bỏ qua của một thông báo"
  - "bỏ qua thông báo đang giữ focus"
  - "bỏ qua bằng nút bỏ qua đang được focus"
reduced:
  - "xuất hiện ngay lập tức"
---
# Notification

Notification dài hơn toast: có tiêu đề, phần mô tả tùy chọn và một hành động tùy chọn. Hãy dùng `message` (toast) cho phản hồi chỉ một dòng.

## Thiết lập

Đặt một `<i-notification />` gần gốc ứng dụng, cạnh `<i-toast />`.

## Gọi một notification

```ts
import { notification } from '@ispa-tech/element-vue'

notification.success({ message: 'Backup finished', description: 'Saved 214 files.' })
notification.open({ message: 'New version', description: 'Reload to update.', key: 'update', duration: 0 })
notification.close('update')
notification.destroy()
```

`open`, `success`, `error`, `warning` và `info` nhận một đối tượng, theo chữ ký của `notification` trong ant-design-vue, nên trang chỉ cần đổi phần import:

| Trường | Ý nghĩa |
|---|---|
| `message` | Tiêu đề: một chuỗi hoặc một VNode |
| `description` | Văn bản dưới tiêu đề: một chuỗi hoặc một VNode (tùy chọn) |
| `duration` | Số giây hiển thị trên màn hình, mặc định 4.5; `0` hoặc `null` giữ thông báo cho đến khi được đóng |
| `key` | Lần gọi thứ hai với cùng key sẽ thay thế notification tại chỗ |
| `placement` | `topRight` (mặc định), `topLeft`, `top`, `bottomRight`, `bottomLeft`, `bottom` |
| `btn` | Một hành động dưới phần mô tả: một VNode, hoặc một hàm trả về VNode |
| `onClose` | Được gọi khi notification biến mất |

`close(key)` đóng một thông báo; `destroy()` đóng tất cả. Các notification được gọi trước khi host được mount sẽ chờ host.

## Hành vi

- Tối đa tám thông báo được hiển thị; thông báo thứ chín sẽ loại bỏ thông báo cũ nhất.
- Bộ đếm thời gian dừng khi con trỏ nằm trên một notification hoặc focus nằm bên trong nó.
- Phím Escape bỏ qua notification đang giữ focus, và focus chuyển sang notification kế tiếp, hoặc quay về nơi nó đã ở trước đó.
- Trên điện thoại, mọi vị trí đều rộng hết chiều ngang, ở phía trên hoặc phía dưới.

## Khả năng truy cập

Hai vùng live ẩn thông báo mỗi notification một lần: `error` ở mức khẩn (assertive), các loại còn lại ở mức lịch sự (polite). Nội dung thông báo là tiêu đề, theo sau là phần mô tả.

## Expressive

Với `data-motion="expressive"`, notification trượt vào trong 280ms. Với `data-look="expressive"`, thẻ của nó là một bề mặt kính mờ.
