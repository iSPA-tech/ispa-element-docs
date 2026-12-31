---
summary: "Nơi hiển thị các hộp thoại xác nhận được gọi từ mã. Hộp thoại có tiêu đề, nội dung và hai nút OK và Cancel."
keyboard:
  - "Nhấn Escape để hủy và đóng hộp thoại."
  - "Nhấn Enter để bấm nút đang được focus; focus bắt đầu ở OK, hoặc ở Cancel khi hành động có tính phá hủy."
  - "Nhấn Enter trong ô nhập có `confirmText`: chỉ xác nhận khi nội dung khớp, còn chưa khớp thì không làm gì."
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

Các option được mô tả như sau. Package cũng xuất ra `Modal` cùng với `confirm`. Trong React, hai phần này là `<IConfirm />` và `confirm` của `@ispa-tech/element-react`; không có object `Modal`, và `type` cùng `okCancel: false` cho hộp thông báo một nút. Ở React, văn bản và nhãn là nội dung React bất kỳ, và khi chạy trên server thì lời gọi không làm gì.

| Option | Ý nghĩa |
|---|---|
| `title`, `content` | Một chuỗi hoặc một VNode |
| `okText`, `cancelText` | Nhãn của nút. Mặc định là các chuỗi `ispa.confirm.ok` và `ispa.confirm.cancel` |
| `okType` | `primary` (mặc định) hoặc `danger` |
| `okButtonProps` | `{ danger, disabled }` |
| `onOk` | Được gọi khi bấm OK. Nếu hàm này trả về một promise, nút OK hiển thị spinner cho đến khi promise kết thúc |
| `onCancel` | Được gọi khi bấm Cancel hoặc nhấn Escape |
| `afterClose` | Được gọi một lần sau khi hộp thoại đã đóng, bất kể đóng bằng cách nào; xem mục Chuyển focus. Có trong Vue và React |
| `okCancel` | Đặt `false` để bỏ nút Cancel |
| `confirmText` | Chữ người dùng phải gõ trước khi nút OK bật. Xem mục Gõ để xác nhận |
| `type` | Biểu tượng: `confirm` (mặc định), `info`, `success`, `warning` hoặc `error` |

`Modal.info`, `Modal.success`, `Modal.warning` và `Modal.error` mở cùng một hộp thoại với biểu tượng tương ứng và chỉ có một nút. Dùng cách này khi người dùng cần bấm để xác nhận đã đọc thông báo. Escape vẫn đóng hộp thoại và gọi `onCancel`.

`confirm()` trả về `{ destroy, update }`. `destroy()` đóng hộp thoại mà không gọi callback nào. `update(options)` thay đổi nội dung hộp thoại khi nó đang mở. Nếu hộp thoại được gọi trước khi host được mount, nó sẽ mở khi host xuất hiện. Nếu gọi thêm một hộp thoại khi đang có hộp thoại khác mở, hộp thoại mới sẽ hiện lên trên. Hộp thoại đầu tiên quay lại khi hộp thoại mới đóng.

## Blade và Alpine

Blade không có thẻ `confirm`. `@ispa-tech/element-alpine` cung cấp cùng hộp thoại đó ở hai dạng. Đặt `x-ispa-confirm` lên một nút submit hoặc một liên kết: cú bấm sẽ hỏi trước, Cancel chặn lại và OK cho đi tiếp. `.danger` làm nút OK có màu đỏ. Phần tử phải nằm trong một component Alpine, nên hãy thêm `x-data` khi nó chưa nằm trong component nào: nếu thiếu, cú bấm đi thẳng qua và không có gì được hỏi.

```blade
<x-ispa::button native-type="submit" x-data x-ispa-confirm.danger="'Delete this post?'">Delete</x-ispa::button>
```

Muốn có tiêu đề và chữ riêng trên nút OK, hãy truyền một object với các tùy chọn của `$ispaConfirm`:

```blade
<x-ispa::button native-type="submit" x-data x-ispa-confirm.danger="{ title: 'Delete this post?', content: 'It cannot be restored.', okText: 'Delete' }">Delete</x-ispa::button>
```

Giá trị này là một biểu thức Alpine. Vì vậy, chữ do người dùng nhập không được là toàn bộ giá trị, cũng không được nằm trong dấu nháy khi chưa escape, vì nội dung đó có thể chạy như mã lệnh. Khi giá trị đến từ PHP, hãy để Laravel viết object, nhờ đó dấu nháy trong tiêu đề vẫn chỉ là chữ: `x-ispa-confirm.danger="{{ Js::from(['title' => 'Delete '.$post->title.'?', 'okText' => 'Delete']) }}"`.

Trong script, `$ispaConfirm` trả về một promise được resolve với `true` khi bấm OK và `false` khi bấm Cancel hoặc nhấn Escape:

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

Khi có `confirmText`, hộp thoại hiện thêm một ô nhập ngay dưới nội dung. Ô có nhãn theo chuỗi `ispa.confirm.type-to-confirm`, ví dụ "Type my-site to confirm", và tên cần gõ được in đậm. Focus bắt đầu ở ô nhập thay vì nút OK. Nút OK vẫn bị vô hiệu cho đến khi nội dung ô khớp với `confirmText`. Cả hai đều được bỏ khoảng trắng ở hai đầu trước khi so sánh. Việc so khớp chính xác, kể cả chữ hoa và chữ thường. Cách dấu của một chữ cái được lưu không tạo ra khác biệt. Enter trong ô nhập chỉ xác nhận khi nội dung khớp, còn chưa khớp thì không làm gì; phím Enter dùng để kết thúc một từ đang soạn của bộ gõ không làm gì. Nếu `confirmText` rỗng sau khi bỏ khoảng trắng, hộp thoại không yêu cầu gõ gì. Mỗi lần mở, ô nhập bắt đầu rỗng. Trong Alpine, cách dùng giống hệt: `$ispaConfirm({ ..., confirmText })`. Nên dùng kiểu `danger` cùng với tùy chọn này.

## Chuyển focus

```ts
confirm({
  title: 'Delete "Dune"?',
  okType: 'danger',
  onOk: () => removeRow(id),                 // the button that opened the dialog goes with its row
  afterClose: () => heading.value?.focus(),  // an element with tabindex="-1"
})
```

Trong `onOk` và `onCancel`, hộp thoại vẫn đang mở nên trang phía sau chưa nhận được focus. `afterClose` chạy sau khi hộp thoại đã đóng và đã trả focus: sau OK, Cancel, Escape và `destroy()`, và không chạy khi `onOk` bị reject làm hộp thoại vẫn mở. Khi còn hộp thoại khác đang mở, hàm chờ đến khi hộp thoại cuối cùng đóng; các lời gọi khi đó theo thứ tự đóng của các hộp thoại. Đây là option của `confirm` và `Modal.*` trong Vue và của `confirm` trong React, mang tên giống event của [modal](modal.md).

## Hành vi

- Đây là một `<dialog>` gốc, được mở ở chế độ modal. Người dùng không thể thao tác với trang phía sau, và focus luôn nằm trong hộp thoại.
- Focus bắt đầu ở OK, ở Cancel khi hành động có tính phá hủy (với `confirmText`, focus bắt đầu ở ô nhập). Enter bấm nút đang được focus, còn Escape hủy. Nhấp ra ngoài hộp thoại không có tác dụng.
- Khi promise từ `onOk` được resolve, hộp thoại đóng lại. Khi promise bị reject, hộp thoại vẫn mở, spinner dừng lại, và lỗi được xử lý ngay trong component. Không có lỗi nào bị ném ra ngoài.
- Khôi phục: sau khi thất bại, người dùng có thể bấm OK lần nữa hoặc hủy (Cancel hoặc Escape), và focus nằm trên một trong hai nút. Hộp thoại không tự hiện lỗi; việc đó do trang đảm nhận. Khi `onOk` ném lỗi đồng bộ, hành vi cũng như vậy.
- Khi `onOk` đang chờ, Cancel và Escape không có tác dụng, dù Escape được nhấn bao nhiêu lần. Mỗi hộp thoại có trạng thái chờ riêng: hộp thoại đang đợi dưới một hộp thoại thứ hai vẫn ở trạng thái bận khi quay lại.
- Trang phía sau hộp thoại không cuộn được.
- Khi hộp thoại đóng, focus quay về điều khiển đã mở nó, theo các quy tắc của [modal](modal.md).

## Lớp expressive

Với `data-motion="expressive"`, hộp thoại bật ra (`animate-pop-in`, 220ms, kiểu lò xo). Với `data-look="expressive"`, hộp thoại có bề mặt kính mờ. Khi đóng, hộp thoại không có hoạt ảnh.
