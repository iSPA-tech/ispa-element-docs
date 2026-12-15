---
summary: "Vùng chứa các thông báo ngắn xếp chồng ở một góc và tự biến mất, được gọi từ mã bằng message hoặc useToast."
keyboard:
  - "chuyển đến nút đóng của một toast"
  - "đóng toast đang giữ focus"
  - "đóng bằng nút đóng đang được focus"
reduced:
  - "hiện ngay lập tức"
  - "biến mất ngay lập tức"
  - "vòng loading đứng yên"
---
# Toast

## Thiết lập

Đặt một `<i-toast />` gần gốc của ứng dụng. Nó không render gì cho đến khi có thông báo được gọi.

## Gọi một thông báo

```ts
import { message } from '@ispa-tech/element-vue'   // or: const message = useToast()

message.success('Saved')                 // 3 seconds
message.error('Could not save', 8)       // 8 seconds
const close = message.loading('Uploading', 0)   // 0 keeps it until closed
close()
```

`message` có `success`, `error`, `warning`, `info` và `loading`, mỗi hàm có dạng `(content, duration = 3, onClose?)` với
thời lượng tính bằng giây, và mỗi hàm trả về một hàm đóng thông báo đó. `onClose` được gọi khi thông báo
rời đi; nó cũng có thể là đối số thứ hai, hoặc `onClose` trong dạng đối tượng. Đây là chữ ký `message` của ant-design-vue, nên một trang
chỉ cần đổi phần import. Dạng đối tượng cũng dùng được:

```ts
message.loading({ content: 'Publishing', key: 'publish', duration: 0 })
message.success({ content: 'Published', key: 'publish' })   // replaces the first one in place
message.destroy('publish')   // or message.destroy() for all
```

`content` là một chuỗi, hoặc một VNode khi thông báo cần một liên kết hoặc nút Undo.

Các thông báo được gọi trước khi host được mount (ví dụ một router guard thất bại sớm) sẽ chờ host: bộ đếm giờ của chúng
bắt đầu khi host xuất hiện.

## Hành vi

- Tối đa năm thông báo được hiển thị; thông báo thứ sáu sẽ xóa thông báo cũ nhất.
- Bộ đếm giờ của một thông báo dừng khi con trỏ nằm trên nó hoặc focus nằm bên trong nó, và tiếp tục với
  thời gian còn lại.
- Mỗi thông báo có một nút đóng. Escape đóng thông báo đang giữ focus. Trên màn hình cảm ứng, vuốt
  sang phải sẽ đóng thông báo.
- Vị trí: góc dưới bên phải từ 640px; toàn chiều rộng dọc theo cạnh dưới trên điện thoại.
- Focus không bao giờ bị mất: khi thông báo đang giữ focus bị đóng, focus chuyển đến nút đóng của thông báo kế tiếp,
  hoặc của thông báo trước đó. Khi không còn thông báo nào, focus trở về phần tử đã giữ focus trước
  khi có chồng thông báo.

## Khả năng truy cập

Host giữ hai vùng live ẩn. Một thông báo mới được sao chép vào vùng polite, hoặc vào vùng assertive
khi đó là lỗi, nên trình đọc màn hình thông báo lỗi ngay lập tức và mọi thứ khác khi rảnh.
Bản thân các thông báo hiển thị không phải là vùng live; chúng vẫn có thể truy cập để đọc và để dùng các nút của chúng.

Đừng đặt cách duy nhất để thực hiện một việc vào toast: nó sẽ biến mất. Nút Undo thì được, miễn là trang cũng cung cấp một cách khác.

## Giảm chuyển động

Các thông báo xuất hiện và biến mất mà không có chuyển động, và vòng loading đứng yên.

## Chế độ expressive

Với `data-motion="expressive"`, toast trượt vào trong 280ms và chồng thông báo được sắp xếp lại bằng một transition `transform` (`duration-base`) khi một toast rời đi. Với `data-look="expressive"`, thẻ của nó là một bề mặt kính mờ.
