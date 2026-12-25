---
summary: "Vùng chứa các thông báo ngắn. Thông báo xếp chồng ở một góc rồi tự biến mất. Được gọi từ mã bằng message hoặc useToast."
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

Đặt một `<i-toast />` gần gốc của ứng dụng. Component không render gì cho đến khi có thông báo được gọi.

## Gọi một thông báo

```ts
import { message } from '@ispa-tech/element-vue'   // or: const message = useToast()

message.success('Saved')                 // 3 seconds
message.error('Could not save', 8)       // 8 seconds
const close = message.loading('Uploading', 0)   // 0 keeps it until closed
close()
```

`message` có năm hàm: `success`, `error`, `warning`, `info` và `loading`. Mỗi hàm có dạng `(content, duration = 3, onClose?)`, với `duration` tính bằng giây. Mỗi hàm trả về một hàm đóng đúng thông báo đó. `onClose` được gọi khi thông báo rời đi. Nó cũng có thể là tham số thứ hai, hoặc là `onClose` trong dạng đối tượng. Dạng đối tượng cũng dùng được:

```ts
message.loading({ content: 'Publishing', key: 'publish', duration: 0 })
message.success({ content: 'Published', key: 'publish' })   // replaces the first one in place
message.destroy('publish')   // or message.destroy() for all
```

`content` là một chuỗi, hoặc một VNode khi thông báo cần một liên kết hoặc nút Undo.

Một thông báo có thể kèm một nút chữ, `action`:

```ts
message.success({ content: 'Post deleted', action: { label: 'Undo', onClick: restore } })
```

`action` là `{ label, onClick?, event? }`. Nút nằm trước nút đóng. Khi người dùng bấm, component gọi `onClick`, rồi phát một `CustomEvent` tên `event` trên `window`, và cuối cùng đóng thông báo. Blade và Alpine không truyền được hàm, nên ở đó `action` có dạng `{ label, event }`, và trang sẽ lắng nghe sự kiện đó:

```html
<div x-data x-on:post-undo.window="restore()">
  <button x-on:click="$ispaToast.success({ content: 'Post deleted', action: { label: 'Undo', event: 'post-undo' } })">Delete</button>
</div>
```

Lấy cảm hứng từ Lucian UX/UI Prompt #470 và #071 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#470

Thông báo được gọi trước khi host được mount (ví dụ một router guard lỗi sớm) sẽ chờ host. Bộ đếm giờ của chúng chỉ bắt đầu khi host xuất hiện.

## Hành vi

- Hiển thị tối đa năm thông báo. Thông báo thứ sáu sẽ xóa thông báo cũ nhất.
- Thông báo có nút `action` sẽ hiện ít nhất 10 giây. Nếu bạn đặt thời gian dài hơn thì giữ nguyên, còn `0` nghĩa là hiện đến khi người dùng đóng. Khi focus đang nằm trong thông báo, thông báo đó không bị xóa, nên nút không biến mất trong lúc người dùng đang tiến tới nó.
- Bộ đếm giờ của một thông báo dừng khi con trỏ nằm trên nó, hoặc khi focus nằm bên trong nó, rồi chạy tiếp với thời gian còn lại. Hai điều kiện này độc lập với nhau (con trỏ rời đi không làm bộ đếm chạy lại khi focus còn ở bên trong), và thông báo được thay thế theo key vẫn giữ nguyên chúng.
- Mỗi thông báo có một nút đóng. Escape đóng thông báo đang giữ focus. Trên màn hình cảm ứng, vuốt sang phải cũng đóng thông báo.
- Khi một dialog modal đang mở, host nằm bên trong dialog trên cùng (dưới dạng popover thủ công, nên khung của dialog không làm nó xê dịch hay bị cắt) và quay về chỗ cũ khi dialog đóng. Mọi thứ bên ngoài một dialog modal đang mở đều bị che và bị vô hiệu hóa, nên đây là cách để thông báo do một lần lưu thất bại phát ra vẫn đọc được và các nút của nó vẫn bấm được. Nhấn Escape trên một thông báo không đóng dialog.
- Vị trí: từ 640px trở lên, thông báo nằm ở góc dưới bên phải. Trên điện thoại, thông báo chiếm toàn bộ chiều rộng dọc theo cạnh dưới.
- Focus không bao giờ bị mất. Khi thông báo đang giữ focus bị đóng, focus chuyển đến nút đóng của thông báo kế tiếp, hoặc của thông báo trước đó. Khi không còn thông báo nào, focus quay về phần tử đã giữ focus trước khi các thông báo xuất hiện.

## Khả năng truy cập

Host giữ hai vùng live ẩn. Thông báo mới được sao chép vào vùng polite. Nếu là lỗi, nó được sao chép vào vùng assertive. Nhờ vậy, trình đọc màn hình đọc lỗi ngay lập tức, còn các thông báo khác được đọc khi rảnh. Nhiều thông báo được gọi cùng lúc sẽ được ghi lần lượt, cách nhau khoảng 150ms, để thông báo nào cũng được đọc. Bản thân các thông báo hiển thị không phải vùng live. Chúng vẫn truy cập được để đọc và để dùng các nút của chúng.

Đừng đặt cách duy nhất để thực hiện một việc vào toast, vì toast sẽ biến mất. Nút Undo thì được, miễn là trang cũng có một cách khác để làm việc đó.

## Giảm chuyển động

Thông báo xuất hiện và biến mất mà không có chuyển động. Vòng loading đứng yên.

## Lớp expressive

Khi có `data-motion="expressive"`, toast trượt vào trong 280ms. Khi một toast rời đi, các toast còn lại dịch chuyển bằng transition `transform` (`duration-base`). Khi có `data-look="expressive"`, thẻ toast là một bề mặt kính mờ.
