---
summary: "Thông báo có tiêu đề, mô tả và có thể kèm một hành động, được gọi từ code và xếp chồng ở một góc màn hình."
keyboard:
  - "Chuyển đến nút hành động và nút đóng của một thông báo."
  - "Đóng thông báo đang giữ focus."
  - "Đóng thông báo khi focus ở nút đóng."
reduced:
  - "Xuất hiện ngay lập tức."
---
# Notification

Notification dành cho những thông báo dài hơn toast, gồm một tiêu đề và có thể thêm phần mô tả cùng một hành động. Nếu chỉ cần một dòng phản hồi, bạn nên dùng `message` (toast).

## Thiết lập

Bạn đặt một `<i-notification />` ở gần gốc của ứng dụng, cạnh `<i-toast />`.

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
| `merge` | Đặt `false` để một thông báo lặp lại vẫn hiện riêng, không bị gộp |

`close(key)` đóng một thông báo, còn `destroy()` đóng tất cả. Nếu thông báo được gọi trước khi `<i-notification />` được mount, nó chờ đến khi component này xuất hiện.

## Hành vi

- Mỗi lúc có tối đa năm thông báo, hoặc ba khi cửa sổ hẹp hơn 640px. Các thông báo còn lại không bị mất mà xếp hàng chờ, khi có chỗ trống thì cái cũ nhất hiện ra trước và đến lúc đó mới bắt đầu tính giờ. Thông báo lỗi đang ở lại cũng được tính vào giới hạn này. Khi cửa sổ bị thu hẹp, các thông báo mới nhất quay về hàng chờ và giữ thời gian còn lại, trừ thông báo đang nằm dưới con trỏ hoặc đang giữ focus.
- Bạn đóng được cả những thông báo đang chờ bằng `close(key)`, và thay thế được chúng theo `key`. Khi một thông báo bị đóng, `onClose` vẫn được gọi dù thông báo đó chưa từng hiện ra.
- Nếu thông báo mới có cùng loại, tiêu đề và mô tả với một thông báo đang hiện hoặc đang chờ, component không thêm thông báo mới. Thay vào đó, thông báo đầu tiên hiện `×2` (được đọc là "2 times"), giữ nguyên thứ tự và placement, và tính giờ lại từ đầu. Khi thông báo gộp này biến mất, mọi `onClose` đều được gọi. Thông báo có `key`, có `btn`, có tiêu đề hoặc mô tả là VNode, hoặc có `merge: false` không bao giờ bị gộp.
- Trên màn hình cảm ứng, người dùng vuốt sang phải để đóng thông báo.
- Đồng hồ của một thông báo dừng khi con trỏ chuột hoặc bút nằm trên thông báo, hoặc khi focus ở bên trong. Hai điều kiện này độc lập với nhau. Một cú chạm không làm đồng hồ dừng.
- Khi có một dialog modal đang mở, mọi thứ bên ngoài dialog đều bị che và bị vô hiệu hóa. Vì vậy, vùng chứa thông báo được chuyển vào bên trong dialog trên cùng và trở về chỗ cũ khi dialog đóng. Nhờ đó, nếu lưu thất bại, người dùng vẫn đọc được thông báo lỗi và bấm được các nút trong đó. Vùng chứa ở dạng popover thủ công nên khung của dialog không làm thông báo bị lệch hay bị cắt. Nhấn Escape trên một thông báo không đóng dialog.
- Phím Escape đóng thông báo đang giữ focus. Sau đó focus chuyển sang thông báo kế tiếp, hoặc quay về vị trí trước đó.
- Trên điện thoại, thông báo luôn rộng hết màn hình và nằm ở cạnh trên hoặc cạnh dưới, tùy theo `placement`.

## Khả năng truy cập

Component có hai live region ẩn để trình đọc màn hình đọc mỗi thông báo đúng một lần, tiêu đề trước rồi đến mô tả. Thông báo `error` được đọc ngay (`assertive`), còn các loại khác được đọc khi trình đọc màn hình rảnh (`polite`). Nếu nhiều thông báo được gọi cùng lúc, chúng được đọc lần lượt.

## Lớp expressive

Khi có `data-motion="expressive"`, thông báo trượt vào trong 280ms. Khi có `data-look="expressive"`, thẻ thông báo có bề mặt kính mờ.
