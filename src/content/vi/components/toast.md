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

React có hai phần tương ứng: một `<IToast />` gần gốc, bên trong `IspaProvider`, và `message` hoặc `useToast()` từ `@ispa-tech/element-react`. Ở đó `content` là nội dung React bất kỳ. Trên server, lời gọi không làm gì, vì tiến trình của server render cho nhiều người.

## Gọi một thông báo

```ts
import { message } from '@ispa-tech/element-vue'   // or: const message = useToast()

message.success('Saved')                 // 3 seconds; an error stays by default
message.error('Could not save', 8)       // 8 seconds
const close = message.loading('Uploading', 0)   // 0 keeps it until closed
close()
```

`message` có năm hàm là `success`, `error`, `warning`, `info` và `loading`. Mỗi hàm có dạng `(content, duration, onClose?)`, với `duration` tính bằng giây (mặc định là 3, riêng `error` là 0 và ở lại cho đến khi người dùng đóng). Mỗi hàm trả về một hàm đóng đúng thông báo đó. `onClose` được gọi khi thông báo rời đi. Nó cũng có thể là tham số thứ hai, hoặc là `onClose` trong dạng đối tượng. Dạng đối tượng cũng dùng được:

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

Thông báo được gọi trước khi host được mount (ví dụ một router guard lỗi sớm) sẽ chờ host. Bộ đếm giờ của chúng chỉ bắt đầu khi host xuất hiện.

## Hành vi

- Hiển thị tối đa ba thông báo, hai khi màn hình hẹp hơn 640px; giới hạn này thay đổi theo cửa sổ khi cửa sổ đi qua chiều rộng đó. Các thông báo còn lại không bị mất mà xếp hàng chờ, khi có chỗ trống thì lần lượt hiện ra, cái cũ nhất trước, và bộ đếm giờ của một thông báo bắt đầu khi nó hiện ra. Một lỗi đang ở lại cũng được tính như mọi thông báo khác. Khi cửa sổ hẹp lại, các thông báo mới nhất quay về hàng chờ cùng với thời gian còn lại của chúng (thông báo đang nằm dưới con trỏ hoặc đang giữ focus thì ở lại).
- Hàm đóng, `message.destroy(key)` và việc thay thế theo key cũng có tác dụng với thông báo đang chờ. Đóng một thông báo như vậy sẽ gọi `onClose` của nó, dù nó chưa từng hiện ra.
- Một thông báo có cùng loại và cùng nội dung chữ với một thông báo đang hiện hoặc đang chờ sẽ không được thêm lần nữa: thông báo đầu tiên hiện `×2` (được đọc là "2 times") và bộ đếm giờ của nó bắt đầu lại. Hàm đóng của nó đóng thông báo duy nhất đó, và mọi `onClose` đều được gọi. Thông báo có `key`, có nội dung là VNode, có `action` hoặc thuộc loại `loading` không bao giờ bị gộp vào thông báo khác, và `merge: false` trong dạng đối tượng giữ cho một thông báo đứng riêng.
- Thông báo có nút `action` sẽ hiện ít nhất 10 giây. Nếu bạn đặt thời gian dài hơn thì giữ nguyên, còn `0` nghĩa là hiện đến khi người dùng đóng. Khi focus đang nằm trong thông báo, thông báo đó không bị xóa, nên nút không biến mất trong lúc người dùng đang tiến tới nó.
- Bộ đếm giờ của một thông báo dừng khi con trỏ chuột hoặc bút nằm trên nó, hoặc khi focus nằm bên trong nó, rồi chạy tiếp với thời gian còn lại. Hai điều kiện này độc lập với nhau (con trỏ rời đi không làm bộ đếm chạy lại khi focus còn ở bên trong), và thông báo được thay thế theo key vẫn giữ nguyên chúng.
- Mỗi thông báo có một nút đóng. Escape đóng thông báo đang giữ focus. Trên màn hình cảm ứng, vuốt sang phải cũng đóng thông báo.
- Khi một dialog modal đang mở, host nằm bên trong dialog trên cùng (dưới dạng popover thủ công, nên khung của dialog không làm nó xê dịch hay bị cắt) và quay về chỗ cũ khi dialog đóng. Mọi thứ bên ngoài một dialog modal đang mở đều bị che và bị vô hiệu hóa, nên đây là cách để thông báo do một lần lưu thất bại phát ra vẫn đọc được và các nút của nó vẫn bấm được. Nhấn Escape trên một thông báo không đóng dialog.
- Vị trí: từ 640px trở lên, thông báo nằm ở góc dưới bên phải. Trên điện thoại, thông báo chiếm toàn bộ chiều rộng dọc theo cạnh dưới.
- Focus không bao giờ bị mất: khi thông báo đang giữ focus bị đóng, focus chuyển đến nút đóng của thông báo kế tiếp, hoặc của thông báo trước đó. Khi không còn thông báo nào, focus quay về phần tử đã giữ focus trước khi các thông báo xuất hiện.

## Khả năng truy cập

Host giữ hai vùng live ẩn. Thông báo mới được sao chép vào vùng polite. Nếu là lỗi, nó được sao chép vào vùng assertive. Nhờ vậy, trình đọc màn hình đọc lỗi ngay lập tức, còn các thông báo khác được đọc khi rảnh. Nhiều thông báo được gọi cùng lúc sẽ được ghi lần lượt, cách nhau khoảng 150ms, để thông báo nào cũng được đọc. Bản thân các thông báo hiển thị không phải vùng live. Chúng vẫn truy cập được để đọc và để dùng các nút của chúng. Khi còn thông báo, danh sách thông báo là một landmark (`role="region"`, mang tên từ chuỗi `ispa.toast.label`), để người nghe thấy thông báo có thể đi tới nút của nó. Khi không còn thông báo thì không có landmark.

Đừng đặt cách duy nhất để thực hiện một việc vào toast, vì toast sẽ biến mất. Nút Undo thì được, miễn là trang cũng có một cách khác để làm việc đó. Nhãn của nút `action` là văn bản thuần; nhãn không được đọc hai lần, vì các vùng live chỉ đọc nội dung thông báo.

## Giảm chuyển động

Thông báo xuất hiện và biến mất mà không có chuyển động. Vòng loading đứng yên.

## Lớp expressive

Khi có `data-motion="expressive"`, toast trượt vào trong 280ms. Khi một toast rời đi, các toast còn lại dịch chuyển bằng transition `transform` (`duration-base`). Khi có `data-look="expressive"`, thẻ toast là một bề mặt kính mờ.
