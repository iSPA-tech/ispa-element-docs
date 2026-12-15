---
summary: "Nơi chứa các hộp thoại xác nhận được gọi từ mã, gồm tiêu đề, nội dung và hai nút OK và Cancel."
keyboard:
  - "Hủy và đóng hộp thoại."
  - "Xác nhận; focus nằm ở OK khi hộp thoại mở."
  - "Di chuyển giữa Cancel và OK; focus luôn nằm trong hộp thoại."
reduced:
  - "Hiện ra ngay lập tức."
---
# Confirm

## Thiết lập

Đặt một `<i-confirm />` gần gốc ứng dụng, cạnh `<i-toast />`.

## Đặt câu hỏi

```ts
import { confirm } from '@ispa-tech/element-vue'   // or: import { Modal } ... Modal.confirm(...)

confirm({
  title: 'Delete this post?',
  content: 'It cannot be restored.',
  okText: 'Delete',
  okType: 'danger',
  onOk: () => api.delete(id),   // a promise keeps the OK button loading
})
```

Các option giống với `Modal.confirm` của ant-design-vue, nên trang chỉ cần đổi phần import (package cũng export `Modal` cùng `confirm`):

| Option | Ý nghĩa |
|---|---|
| `title`, `content` | Một chuỗi hoặc một VNode |
| `okText`, `cancelText` | Nhãn của các nút; mặc định là các chuỗi `ispa.confirm.ok` và `ispa.confirm.cancel` |
| `okType` | `primary` (mặc định) hoặc `danger` |
| `okButtonProps` | `{ danger, disabled }` |
| `onOk` | Được gọi khi bấm OK. Nếu trả về một promise, OK hiển thị spinner cho đến khi promise hoàn tất |
| `onCancel` | Được gọi khi bấm Cancel và khi nhấn Escape |
| `okCancel` | `false` sẽ bỏ nút Cancel |
| `type` | Biểu tượng: `confirm` (mặc định), `info`, `success`, `warning` hoặc `error` |

`Modal.info`, `Modal.success`, `Modal.warning` và `Modal.error` hiển thị cùng hộp thoại với biểu tượng tương ứng và chỉ một nút, dùng cho thông báo mà người dùng bắt buộc phải xác nhận đã xem. Escape vẫn đóng hộp thoại và gọi `onCancel`.

`confirm()` trả về `{ destroy, update }`: `destroy()` đóng hộp thoại mà không gọi callback nào, còn `update(options)` thay đổi hộp thoại khi nó đang mở. Hộp thoại được gọi trước khi host được mount sẽ mở khi host xuất hiện. Hộp thoại thứ hai được gọi khi đang có một hộp thoại mở sẽ hiển thị phía trên; hộp thoại đầu quay lại khi hộp thoại này đóng.

## Hành vi

- Đây là một `<dialog>` gốc được mở ở dạng modal: không thể thao tác với trang phía sau, và focus luôn nằm trong hộp thoại.
- Focus bắt đầu ở OK. Enter xác nhận, Escape hủy. Nhấp ra ngoài không có tác dụng.
- Khi promise từ `onOk` được resolve, hộp thoại đóng. Khi promise bị reject, hộp thoại vẫn mở, spinner dừng, và lỗi từ reject được xử lý: không có gì bị ném ra.
- Trong lúc `onOk` còn đang chờ, Cancel và Escape không có tác dụng.
- Khi hộp thoại đóng, focus quay lại phần tử đã giữ focus trước đó.

## Expressive

Khi có `data-motion="expressive"`, hộp thoại bật ra (`animate-pop-in`, 220ms, spring). Khi có `data-look="expressive"`, hộp thoại là một bề mặt mờ kiểu kính. Không có hoạt ảnh khi đóng.
