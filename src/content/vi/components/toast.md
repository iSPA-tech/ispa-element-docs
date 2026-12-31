---
summary: "Thông báo ngắn xếp chồng ở một góc màn hình rồi tự biến mất, được gọi từ code bằng message hoặc useToast."
keyboard:
  - "Chuyển đến nút hành động của toast (nếu có), rồi đến nút đóng."
  - "Đóng toast đang giữ focus."
  - "Thực hiện hành động nếu focus ở nút hành động, hoặc đóng toast nếu focus ở nút đóng."
reduced:
  - "Hiện ngay lập tức."
  - "Biến mất ngay lập tức."
  - "Vòng loading đứng yên."
---
# Toast

## Thiết lập

Bạn đặt một `<i-toast />` ở gần gốc của ứng dụng. Khi chưa có thông báo nào được gọi, component không render gì.

Trong React, bạn cũng đặt một `<IToast />` ở gần gốc, bên trong `IspaProvider`, rồi gọi `message` hoặc `useToast()` từ `@ispa-tech/element-react`. Ở đó `content` có thể là nội dung React bất kỳ. Khi chạy trên server, lời gọi không có tác dụng, vì một tiến trình của server render cho nhiều người dùng.

## Gọi một thông báo

```ts
import { message } from '@ispa-tech/element-vue'   // or: const message = useToast()

message.success('Saved')                 // 3 seconds; an error stays by default
message.error('Could not save', 8)       // 8 seconds
const close = message.loading('Uploading', 0)   // 0 keeps it until closed
close()
```

`message` có năm hàm là `success`, `error`, `warning`, `info` và `loading`. Cả năm đều nhận `(content, duration, onClose?)` và trả về một hàm để đóng đúng thông báo đó. `duration` tính bằng giây, mặc định là 3, riêng `error` là 0 nên thông báo ở lại cho đến khi người dùng đóng. `onClose` được gọi khi thông báo biến mất, và bạn cũng có thể truyền hàm này ở tham số thứ hai. Ngoài ra, bạn có thể truyền tất cả trong một object:

```ts
message.loading({ content: 'Publishing', key: 'publish', duration: 0 })
message.success({ content: 'Published', key: 'publish' })   // replaces the first one in place
message.destroy('publish')   // or message.destroy() for all
```

`content` là một chuỗi, hoặc là một VNode khi thông báo cần có liên kết hay nút Undo.

Nếu chỉ cần một nút dạng chữ, bạn dùng `action`:

```ts
message.success({ content: 'Post deleted', action: { label: 'Undo', onClick: restore } })
```

`action` là `{ label, onClick?, event? }`, và nút này nằm trước nút đóng. Khi người dùng bấm, component gọi `onClick`, sau đó phát trên `window` một `CustomEvent` có tên lấy từ `event`, rồi đóng thông báo. Blade và Alpine không truyền được hàm, nên ở đó `action` có dạng `{ label, event }` và trang lắng nghe event này:

```html
<div x-data x-on:post-undo.window="restore()">
  <button x-on:click="$ispaToast.success({ content: 'Post deleted', action: { label: 'Undo', event: 'post-undo' } })">Delete</button>
</div>
```

Có những thông báo được gọi trước khi `<i-toast />` được mount, ví dụ khi một router guard gặp lỗi sớm. Các thông báo này chờ đến khi component xuất hiện rồi mới bắt đầu tính giờ.

## Hành vi

- Mỗi lúc có tối đa ba thông báo, hoặc hai khi cửa sổ hẹp hơn 640px. Các thông báo còn lại không bị mất mà xếp hàng chờ, khi có chỗ trống thì cái cũ nhất hiện ra trước và đến lúc đó mới bắt đầu tính giờ. Thông báo lỗi đang ở lại cũng được tính vào giới hạn này. Khi cửa sổ bị thu hẹp, các thông báo mới nhất quay về hàng chờ và giữ thời gian còn lại, trừ thông báo đang nằm dưới con trỏ hoặc đang giữ focus.
- Bạn đóng được cả những thông báo đang chờ bằng hàm đóng hoặc `message.destroy(key)`, và thay thế được chúng theo `key`. Khi một thông báo bị đóng, `onClose` vẫn được gọi dù thông báo đó chưa từng hiện ra.
- Nếu thông báo mới có cùng loại và cùng nội dung với một thông báo đang hiện hoặc đang chờ, component không thêm thông báo mới. Thay vào đó, thông báo đầu tiên hiện `×2` (được đọc là "2 times") và tính giờ lại từ đầu. Hàm đóng của thông báo đó đóng cả thông báo gộp, và lúc ấy mọi `onClose` đều được gọi. Thông báo có `key`, có `action`, có nội dung là VNode hoặc thuộc loại `loading` không bao giờ bị gộp. Nếu muốn một thông báo luôn đứng riêng, bạn truyền object có `merge: false`.
- Thông báo có `action` ở lại ít nhất 10 giây. Nếu bạn đặt thời gian dài hơn, component giữ nguyên, còn `0` nghĩa là ở lại đến khi người dùng đóng. Khi focus đang ở trong thông báo, component không bao giờ gỡ thông báo đó, nên nút không biến mất đúng lúc người dùng sắp bấm.
- Đồng hồ của một thông báo dừng khi con trỏ chuột hoặc bút nằm trên thông báo, hoặc khi focus ở bên trong, sau đó chạy tiếp với thời gian còn lại. Hai điều kiện này độc lập với nhau, tức là nếu con trỏ rời đi mà focus còn ở bên trong thì đồng hồ vẫn dừng. Khi thông báo được thay thế theo `key`, hai trạng thái này được giữ nguyên.
- Mỗi thông báo có một nút đóng, và phím Escape đóng thông báo đang giữ focus. Trên màn hình cảm ứng, người dùng còn có thể vuốt sang phải để đóng.
- Khi có một dialog modal đang mở, mọi thứ bên ngoài dialog đều bị che và bị vô hiệu hóa. Vì vậy, vùng chứa thông báo được chuyển vào bên trong dialog trên cùng và trở về chỗ cũ khi dialog đóng. Nhờ đó, nếu lưu thất bại, người dùng vẫn đọc được thông báo lỗi và bấm được các nút trong đó. Vùng chứa ở dạng popover thủ công nên khung của dialog không làm thông báo bị lệch hay bị cắt. Nhấn Escape trên một thông báo không đóng dialog.
- Khi cửa sổ rộng từ 640px trở lên, thông báo nằm ở góc dưới bên phải. Trên điện thoại, thông báo nằm ở cạnh dưới và rộng hết màn hình.
- Focus không bao giờ bị mất. Khi thông báo đang giữ focus bị đóng, focus chuyển đến nút đóng của thông báo kế tiếp hoặc của thông báo trước đó. Khi không còn thông báo nào, focus quay về phần tử đã giữ focus trước khi các thông báo xuất hiện.

## Khả năng truy cập

Component có sẵn hai live region ẩn. Thông báo lỗi được chép vào vùng assertive để trình đọc màn hình đọc ngay lập tức, còn các thông báo khác được chép vào vùng polite và được đọc khi trình đọc màn hình rảnh. Nếu nhiều thông báo được gọi cùng lúc, component ghi lần lượt, cách nhau khoảng 150ms, để thông báo nào cũng được đọc.

Bản thân các thông báo trên màn hình không phải là live region, nhưng người dùng trình đọc màn hình vẫn đi đến được để đọc lại hoặc bấm nút. Để họ dễ tìm, danh sách thông báo là một landmark (`role="region"`, tên lấy từ `ispa.toast.label`). Khi không có thông báo nào thì landmark này cũng không có.

Toast sẽ biến mất, nên bạn đừng để một thao tác chỉ thực hiện được từ toast. Nút Undo thì được, miễn là trang có một cách khác để hoàn tác. Nhãn của `action` là văn bản thuần. Nhãn này không bị đọc hai lần, vì các live region chỉ đọc nội dung thông báo.

## Giảm chuyển động

Khi người dùng chọn giảm chuyển động, thông báo xuất hiện và biến mất ngay, còn vòng loading đứng yên.

## Lớp expressive

Khi có `data-motion="expressive"`, toast trượt vào trong 280ms. Khi một toast biến mất, các toast còn lại dồn vào chỗ trống bằng transition `transform` (`duration-base`). Khi có `data-look="expressive"`, thẻ toast có bề mặt kính mờ.
