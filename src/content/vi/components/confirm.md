---
summary: "Nơi hiển thị các hộp thoại xác nhận được gọi từ mã. Hộp thoại có tiêu đề, nội dung và hai nút OK và Cancel."
keyboard:
  - "Nhấn Escape để hủy và đóng hộp thoại."
  - "Nhấn Enter để xác nhận. Khi hộp thoại mở, focus nằm ở nút OK."
  - "Nhấn Tab để di chuyển giữa Cancel và OK. Focus luôn nằm trong hộp thoại."
reduced:
  - "Hộp thoại hiện ra ngay lập tức."
---
# Confirm

## Thiết lập

Đặt một `<i-confirm />` gần gốc của ứng dụng, cạnh `<i-toast />`.

## Gọi hộp thoại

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

Các option được mô tả như sau. Package cũng xuất ra `Modal` cùng với `confirm`.

| Option | Ý nghĩa |
|---|---|
| `title`, `content` | Một chuỗi hoặc một VNode |
| `okText`, `cancelText` | Nhãn của nút. Mặc định là các chuỗi `ispa.confirm.ok` và `ispa.confirm.cancel` |
| `okType` | `primary` (mặc định) hoặc `danger` |
| `okButtonProps` | `{ danger, disabled }` |
| `onOk` | Được gọi khi bấm OK. Nếu hàm này trả về một promise, nút OK hiển thị spinner cho đến khi promise kết thúc |
| `onCancel` | Được gọi khi bấm Cancel hoặc nhấn Escape |
| `okCancel` | Đặt `false` để bỏ nút Cancel |
| `type` | Biểu tượng: `confirm` (mặc định), `info`, `success`, `warning` hoặc `error` |

`Modal.info`, `Modal.success`, `Modal.warning` và `Modal.error` mở cùng một hộp thoại với biểu tượng tương ứng và chỉ có một nút. Dùng cách này khi người dùng cần bấm để xác nhận đã đọc thông báo. Escape vẫn đóng hộp thoại và gọi `onCancel`.

`confirm()` trả về `{ destroy, update }`. `destroy()` đóng hộp thoại mà không gọi callback nào. `update(options)` thay đổi nội dung hộp thoại khi nó đang mở. Nếu hộp thoại được gọi trước khi host được mount, nó sẽ mở khi host xuất hiện. Nếu gọi thêm một hộp thoại khi đang có hộp thoại khác mở, hộp thoại mới sẽ hiện lên trên. Hộp thoại đầu tiên quay lại khi hộp thoại mới đóng.

## Hành vi

- Đây là một `<dialog>` gốc, được mở ở chế độ modal. Người dùng không thể thao tác với trang phía sau, và focus luôn nằm trong hộp thoại.
- Focus bắt đầu ở OK. Enter xác nhận, còn Escape hủy. Nhấp ra ngoài hộp thoại không có tác dụng.
- Khi promise từ `onOk` được resolve, hộp thoại đóng lại. Khi promise bị reject, hộp thoại vẫn mở, spinner dừng lại, và lỗi được xử lý ngay trong component. Không có lỗi nào bị ném ra ngoài.
- Khi `onOk` đang chờ, Cancel và Escape không có tác dụng.
- Khi hộp thoại đóng, focus quay về phần tử đã giữ focus trước đó.

## Hiệu ứng expressive

Với `data-motion="expressive"`, hộp thoại bật ra (`animate-pop-in`, 220ms, kiểu lò xo). Với `data-look="expressive"`, hộp thoại có bề mặt kính mờ. Khi đóng, hộp thoại không có hoạt ảnh.
