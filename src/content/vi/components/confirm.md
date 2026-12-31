---
summary: "Hộp thoại xác nhận mở bằng một lời gọi hàm trong code, có tiêu đề, nội dung cùng hai nút OK và Cancel."
keyboard:
  - "Nhấn Escape để hủy và đóng hộp thoại."
  - "Nhấn Enter để bấm nút đang được focus; focus bắt đầu ở OK, hoặc ở Cancel khi hành động có tính phá hủy."
  - "Nhấn Enter trong ô nhập của hộp thoại có `confirmText` để xác nhận. Nếu nội dung chưa khớp, phím này không có tác dụng."
  - "Nhấn Tab để di chuyển giữa Cancel và OK. Focus luôn nằm trong hộp thoại."
reduced:
  - "Hộp thoại hiện ra ngay lập tức."
---
# Confirm

## Thiết lập

Bạn chỉ cần đặt một `<i-confirm />` ở gần gốc của ứng dụng, cạnh `<i-toast />`. Mọi hộp thoại xác nhận đều hiện ở đó.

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

Package còn export object `Modal`, trong đó cũng có `confirm`.

Trong React, bạn dùng `<IConfirm />` và `confirm` của `@ispa-tech/element-react`. Package React không có object `Modal`, nên nếu cần hộp thông báo chỉ có một nút, hãy truyền `type` cùng `okCancel: false`. Phần chữ và nhãn có thể là nội dung React bất kỳ. Khi chạy trên server, lời gọi `confirm` không có tác dụng.

Các option gồm:

| Option | Ý nghĩa |
|---|---|
| `title`, `content` | Một chuỗi hoặc một VNode |
| `okText`, `cancelText` | Nhãn của hai nút, mặc định lấy từ `ispa.confirm.ok` và `ispa.confirm.cancel` |
| `okType` | `primary` (mặc định) hoặc `danger` |
| `okButtonProps` | `{ danger, disabled }` |
| `onOk` | Được gọi khi bấm OK. Nếu hàm này trả về một promise, nút OK hiển thị spinner cho đến khi promise kết thúc |
| `onCancel` | Được gọi khi bấm Cancel hoặc nhấn Escape |
| `afterClose` | Được gọi một lần sau khi hộp thoại đã đóng, dù đóng bằng cách nào. Có trong Vue và React, xem mục Chuyển focus |
| `okCancel` | Đặt `false` để bỏ nút Cancel |
| `confirmText` | Đoạn chữ người dùng phải gõ đúng thì mới bấm được OK. Xem mục Gõ để xác nhận |
| `type` | Biểu tượng: `confirm` (mặc định), `info`, `success`, `warning` hoặc `error` |

Khi chỉ cần người dùng xác nhận là đã đọc một thông báo, bạn gọi `Modal.info`, `Modal.success`, `Modal.warning` hoặc `Modal.error`. Các hàm này mở cùng một hộp thoại với biểu tượng tương ứng và chỉ có một nút. Phím Escape vẫn đóng hộp thoại và gọi `onCancel`.

`confirm()` trả về `{ destroy, update }`. `destroy()` đóng hộp thoại mà không gọi callback nào, còn `update(options)` thay đổi hộp thoại khi nó đang mở. Nếu bạn gọi `confirm()` trước khi `<i-confirm />` được mount, hộp thoại sẽ mở khi component này xuất hiện. Nếu bạn gọi thêm khi đang có một hộp thoại mở, hộp thoại mới hiện lên trên, và hộp thoại trước hiện lại khi hộp thoại mới đóng.

## Blade và Alpine

Blade không có thẻ `confirm`, nhưng `@ispa-tech/element-alpine` có cùng hộp thoại đó và cho bạn hai cách gọi. Cách thứ nhất là đặt `x-ispa-confirm` lên một nút submit hoặc một liên kết. Khi người dùng bấm, hộp thoại hỏi trước, sau đó OK cho thao tác đi tiếp còn Cancel thì chặn lại. Thêm `.danger` nếu bạn muốn nút OK có màu đỏ. Phần tử phải nằm trong một component Alpine, nên nếu chưa có component nào bao quanh, hãy thêm `x-data`. Nếu thiếu, thao tác được thực hiện luôn mà không có câu hỏi nào.

```blade
<x-ispa::button native-type="submit" x-data x-ispa-confirm.danger="'Delete this post?'">Delete</x-ispa::button>
```

Nếu muốn có tiêu đề và chữ riêng trên nút OK, bạn truyền một object với các option của `$ispaConfirm`:

```blade
<x-ispa::button native-type="submit" x-data x-ispa-confirm.danger="{ title: 'Delete this post?', content: 'It cannot be restored.', okText: 'Delete' }">Delete</x-ispa::button>
```

Giá trị này là một biểu thức Alpine, nên nội dung do người dùng nhập có thể chạy như mã lệnh. Vì vậy, bạn không bao giờ được dùng nội dung đó làm toàn bộ giá trị, hoặc đặt vào giữa hai dấu nháy khi chưa escape. Khi dữ liệu đến từ PHP, hãy để Laravel viết object, nhờ đó dấu nháy trong tiêu đề vẫn chỉ là chữ: `x-ispa-confirm.danger="{{ Js::from(['title' => 'Delete '.$post->title.'?', 'okText' => 'Delete']) }}"`.

Cách thứ hai là gọi `$ispaConfirm` trong script. Hàm trả về một promise, resolve với `true` khi người dùng bấm OK và với `false` khi họ bấm Cancel hoặc nhấn Escape:

```html
<button type="button" x-data x-on:click="await $ispaConfirm({ title: 'Publish now?', content: 'Readers see it at once.', okText: 'Publish' }) && publish()">Publish</button>
```

Các option gồm `title`, `content`, `okText`, `cancelText`, `danger` và `confirmText`. Không có `okType`, `onOk` hay `onCancel`.

## Gõ để xác nhận

```ts
confirm({
  title: 'Delete the site "my-site"?',
  content: 'Its pages and files are removed for good.',
  okText: 'Delete site',
  okType: 'danger',
  confirmText: 'my-site',
  onOk: () => api.deleteSite(id),
})
```

Khi có `confirmText`, hộp thoại hiện thêm một ô nhập bên dưới nội dung. Nhãn của ô lấy từ `ispa.confirm.type-to-confirm`, ví dụ "Type my-site to confirm", với phần cần gõ được in đậm. Focus bắt đầu ở ô nhập thay vì ở nút OK.

Nút OK bị vô hiệu hóa cho đến khi nội dung trong ô khớp với `confirmText`. Khoảng trắng ở hai đầu của cả hai bên được bỏ đi trước khi so sánh, còn lại phải giống hoàn toàn, kể cả chữ hoa và chữ thường. Chữ có dấu được coi là giống nhau dù dấu được lưu theo kiểu nào. Phím Enter trong ô nhập chỉ xác nhận khi nội dung đã khớp, và khi người dùng nhấn Enter để chốt từ đang gõ, component không hiểu nhầm đó là lệnh xác nhận.

Nếu `confirmText` rỗng sau khi bỏ khoảng trắng, hộp thoại không yêu cầu gõ gì. Mỗi hộp thoại luôn mở ra với ô nhập trống. Trong Alpine, option này dùng giống hệt: `$ispaConfirm({ ..., confirmText })`. Bạn nên dùng kiểu `danger` cùng với option này.

## Chuyển focus

```ts
confirm({
  title: 'Delete "Dune"?',
  okType: 'danger',
  onOk: () => removeRow(id),                 // the button that opened the dialog goes with its row
  afterClose: () => heading.value?.focus(),  // an element with tabindex="-1"
})
```

Lúc `onOk` và `onCancel` chạy, hộp thoại vẫn đang mở nên trang phía sau chưa nhận được focus. Muốn tự chuyển focus, bạn dùng `afterClose`. Hàm này chạy sau khi hộp thoại đã đóng và đã trả focus, dù người dùng bấm OK, Cancel, nhấn Escape hay code gọi `destroy()`. Nếu promise của `onOk` bị reject và hộp thoại vẫn mở thì hàm chưa chạy. Khi còn hộp thoại khác đang mở, hàm chờ đến lúc hộp thoại cuối cùng đóng, sau đó các hàm được gọi theo thứ tự đóng của các hộp thoại. `afterClose` là option của `confirm` và `Modal.*` trong Vue, và của `confirm` trong React. Tên này giống tên event của [modal](modal.md).

## Hành vi

- Hộp thoại dùng thẻ `<dialog>` của trình duyệt và mở ở chế độ modal, nên người dùng không thao tác được với trang phía sau và focus luôn nằm trong hộp thoại.
- Focus bắt đầu ở OK, hoặc ở Cancel khi hành động có tính phá hủy. Nếu có `confirmText` thì focus bắt đầu ở ô nhập. Phím Enter bấm nút đang được focus, còn Escape là hủy. Bấm ra ngoài hộp thoại không có tác dụng.
- Khi promise từ `onOk` được resolve, hộp thoại đóng lại. Khi promise bị reject, hộp thoại vẫn mở và spinner dừng. Component đã xử lý lần reject này nên không có lỗi nào bị ném ra ngoài.
- Sau khi thất bại, người dùng có thể bấm OK lần nữa hoặc hủy (Cancel hoặc Escape), và focus nằm trên một trong hai nút. Hộp thoại không tự hiện lỗi, nên trang phải hiện lỗi cho người dùng. Nếu `onOk` ném lỗi đồng bộ, hộp thoại cũng xử lý như vậy.
- Trong lúc `onOk` đang chờ, Cancel và Escape không có tác dụng, dù người dùng nhấn Escape bao nhiêu lần. Mỗi hộp thoại có trạng thái chờ riêng, nên hộp thoại đang chờ mà bị một hộp thoại khác che thì khi hiện lại vẫn đang chờ.
- Trang phía sau hộp thoại không cuộn được.
- Khi hộp thoại đóng, focus quay về phần tử đã mở nó, theo các quy tắc của [modal](modal.md).

## Lớp expressive

Với `data-motion="expressive"`, hộp thoại bật ra với hiệu ứng lò xo (`animate-pop-in`, 220ms). Với `data-look="expressive"`, hộp thoại có bề mặt kính mờ. Hộp thoại không có hiệu ứng khi đóng.
