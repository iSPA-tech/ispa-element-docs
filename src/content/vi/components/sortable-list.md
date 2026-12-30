---
summary: "Danh sách mà người dùng sắp xếp lại các mục bằng tay nắm, bằng bàn phím hoặc bằng chuột. Mỗi bước được đọc cho trình đọc màn hình."
keyboard:
  - "trên tay nắm: nhấc mục lên; khi mục đang được giữ, thả mục xuống"
  - "khi đang giữ: đưa mục lên hoặc xuống một vị trí"
  - "khi đang giữ: đưa mục lên vị trí đầu hoặc vị trí cuối"
  - "khi đang giữ: trả mục về vị trí cũ"
  - "khi đang giữ: thả mục xuống, rồi chuyển focus đi tiếp"
reduced:
  - "các mục khác nhảy ngay lập tức"
---
# Sortable list

Dùng cho danh sách có thứ tự mà người dùng tự sắp xếp: các dòng của một repeater, các bước của form, menu, bảng xếp hạng. Mọi thao tác đều làm được bằng bàn phím, nên kéo thả không phải là cách duy nhất.

- `modelValue` là danh sách. Component không tự đổi danh sách này. Khi người dùng thả một mục, component phát ra mảng mới (`v-model`).
- Thay đổi của trang được hiển thị, kể cả thay đổi tại chỗ (`push`, `splice`). Trong lúc một mục đang được giữ hoặc đang kéo, thay đổi chờ: khi thả, thứ tự mới được giữ cho những dòng còn tồn tại, cùng các dòng mới và dòng đã đổi của trang; Escape hiện lại danh sách của trang.
- `itemKey` là tên trường xác định từng mục (mặc định `id`). `itemLabel` là tên trường chứa chữ được đọc trong thông báo và trong tên của tay nắm (mặc định `label`). Bạn cũng có thể truyền một hàm trả về chữ đó.
- Slot `item` vẽ nội dung của từng dòng (`{ item, index }`). Nếu không có slot này, dòng chỉ hiện nhãn.
- `disabled` bỏ tay nắm khỏi thứ tự Tab và bỏ qua thao tác chuột.
- Phần gốc là `ul`. Mỗi `li` chứa một nút tay nắm và nội dung của dòng. Tay nắm có tên "Move {label}", trỏ đến phần hướng dẫn bằng `aria-describedby`, và có `aria-pressed="true"` khi mục đang được giữ. Tay nắm rộng và cao ít nhất 44px, đồng thời có `touch-action: none`, để kéo bằng cảm ứng không làm trang bị cuộn.

## Bàn phím

Nhấn Space hoặc Enter trên tay nắm để nhấc mục lên. Dùng các phím mũi tên, Home và End để di chuyển mục. Nhấn Space hoặc Enter để thả mục xuống. Nhấn Escape để trả mục về chỗ cũ. Nhấn Tab để thả mục xuống rồi chuyển focus đi tiếp. Trong suốt quá trình này, focus luôn nằm trên tay nắm của mục đang di chuyển. Một vùng thông báo (`aria-live="assertive"`) đọc từng bước cùng với vị trí mới.

Khi đang giữ một mục, danh sách đã hiện thứ tự mới, nhưng `update:modelValue` và `change` chưa được phát. Hai sự kiện này chỉ phát một lần, lúc thả mục, và chỉ khi thứ tự đã thay đổi. `change` mang theo `{ from, to, item }`. Nhấn Escape, hoặc thả mục về đúng chỗ cũ, sẽ không phát sự kiện nào.

## Nhấn một lần

Khi tay nắm được kích hoạt mà không di chuyển (chạm, nhấp chuột, chạm hai lần của trình đọc màn hình, điều khiển bằng giọng nói, công tắc trợ năng), mục được nhấc lên. Khi đang giữ một mục, nhấn một tay nắm khác sẽ đưa mục đến vị trí của tay nắm đó rồi thả xuống; nhấn tay nắm của chính nó sẽ thả mục ngay tại chỗ. Vì vậy, việc sắp xếp lại không bắt buộc phải dùng bàn phím hay kéo thả. Khi đang giữ một mục, dòng `ispa.sortable-list.hint` hiện bên dưới danh sách.

Khi đang giữ một mục, thao tác nhấn bằng con trỏ không bắt đầu kéo, nên lượt di chuyển đang dở không bao giờ bị bỏ mất.

## Chuột và cảm ứng

Nhấn giữ tay nắm để con trỏ bắt lấy mục. Mục đi theo con trỏ, các mục khác trượt sang bên. Mục được thả khi bạn nhả chuột. Nhấn Escape khi đang kéo sẽ hủy thao tác. Khi ở gần mép trên hoặc mép dưới, trang hoặc khung cuộn chứa danh sách sẽ tự cuộn.

## Blade

`<x-ispa::sortable-list name="order">` nhận các thẻ con `<x-ispa::sortable-list.item value="…" label="…">`. Mỗi mục ghi một `<input type="hidden" name="order[]" value="…">`. Script tự di chuyển chính thẻ `li`, nên form gửi thông thường cũng gửi đúng thứ tự mới. Phần gốc phát sự kiện `ispa-sortable-list-change` với `{ from, to, order }`, trong đó `order` là danh sách các giá trị. `name` bị bỏ qua ở bản Vue, vì bản Vue không có form để gửi đi.

## Lớp expressive

Các mục khác trượt sang bên bằng `translate`. Mục đang được giữ hoặc đang kéo nổi lên với bóng đổ. Khi bật giảm chuyển động, các mục khác nhảy ngay lập tức, còn mục đang giữ chỉ có một viền vòng đơn giản.
