---
summary: "Trường để chọn một hoặc nhiều tùy chọn từ danh sách. Hỗ trợ tìm kiếm, tag, nhóm tùy chọn và danh sách dài."
keyboard:
  - "mở danh sách; chuyển đến tùy chọn khả dụng kế tiếp hoặc trước đó"
  - "mở danh sách; chọn tùy chọn đang hoạt động"
  - "mở danh sách, khi không thể gõ vào trường"
  - "đóng danh sách và giữ nguyên giá trị"
  - "đóng danh sách và chuyển focus sang phần tử kế tiếp"
  - "nhảy nhanh trong danh sách"
  - "chế độ multiple và tags: xóa giá trị được chọn gần nhất khi chưa gõ chữ nào"
  - "khi không có tìm kiếm: nhảy đến tùy chọn bắt đầu bằng các chữ cái đã gõ"
reduced:
  - "danh sách xuất hiện ngay lập tức"
  - "mũi tên xoay ngay lập tức"
---
# Select

Cho người dùng chọn từ một danh sách. `v-model` giữ giá trị đã chọn. Với chế độ `multiple` và `tags`, giá trị là một mảng.

## Tùy chọn

- `options`: danh sách giá trị dạng `{ label, value, disabled }`, hoặc danh sách nhóm dạng `{ label, options: [...] }`. `fieldNames` đổi tên các trường đó, ví dụ `{ label: 'name', value: 'id', options: 'children', groupLabel: 'title' }`.
- Hoặc bạn đặt các phần tử `i-select-option` trong slot, có thể bọc trong `i-select-opt-group` hoặc không. Select đọc các phần tử này và tự vẽ hàng, nên `v-for` và `v-if` vẫn hoạt động như trên bất kỳ phần tử nào khác.
- Slot `option` vẽ một hàng từ các trường của tùy chọn. Giá trị đã chọn hiện nội dung hoặc nhãn riêng của tùy chọn đó.

## Avatar và dòng mô tả

Tùy chọn có `description` hoặc `avatar` được vẽ thành một hàng hai dòng, cao 48px. Hàng gồm một ảnh tròn 24px (khi `avatar` là `''`, ảnh là chữ cái đầu của hai từ đầu trong nhãn), nhãn, và dòng `description` màu nhạt bên dưới. Mọi hàng trong danh sách có cùng chiều cao, nên danh sách dài vẫn chỉ vẽ các hàng gần vị trí cuộn. Trong ô chọn, giá trị đã chọn chỉ hiện nhãn. Ở chế độ `multiple` và `tags`, tag có thêm ảnh 16px. Nếu bạn truyền slot `option`, slot đó vẽ cả hàng như trước.

Hàng đang được tô sáng có tên là `label, description` (đây là `aria-label` của tùy chọn, nên `aria-activedescendant` đọc được cả hai). Ảnh chỉ mang tính trang trí. Bộ lọc mặc định cũng tìm theo nhãn và `description` của tùy chọn, nên gõ tên đăng nhập vẫn tìm được người đó. Với bộ chọn người trong admin: nhãn là tên người, còn `description` là tên đăng nhập. Blade `select` nhận các khóa này ở dạng có tìm kiếm và nhiều giá trị. Thẻ `<select>` gốc, khi không có `show-search`, `multiple` hoặc `mode="tags"`, chỉ hiện nhãn.

## Tìm kiếm

`showSearch` cho phép người dùng gõ vào trường. Danh sách được lọc theo `optionFilterProp`. Mặc định đây là `value` của tùy chọn. `label` là lựa chọn thường dùng nhất, còn `children` là văn bản của một `i-select-option`. Nếu cần quy tắc lọc khác, hãy truyền `filterOption` là một hàm `(input, option)`. Truyền `false` để tắt lọc. Khi đó trang của bạn nhận event `search` và trả về các tùy chọn mới, dùng cho tìm kiếm phía server.

Khi không có `showSearch`, người dùng không gõ được vào trường. Nhấn một chữ cái sẽ nhảy đến tùy chọn bắt đầu bằng chữ đó.

## Nhiều giá trị

`mode="multiple"` hiển thị các giá trị đã chọn dưới dạng tag, và danh sách vẫn mở. `mode="tags"` còn nhận nội dung người dùng tự gõ: nhấn Enter để thêm, và mỗi ký tự trong `tokenSeparators` sẽ kết thúc một tag khi đang gõ hoặc dán. `maxTagCount` hiện đúng số tag đó và đếm số còn lại. Slot `tagRender` vẽ một tag (`{ label, value, closable, onClose }`).

## Không có gì để chọn

Khi không có tùy chọn nào, danh sách hiện chuỗi `ispa.select.empty` ("No data"), hoặc nội dung của `notFoundContent`, hoặc slot `notFoundContent`. Đặt `:not-found-content="null"` nếu bạn không muốn hiện gì cả.

## Dạng giá trị

`labelInValue` làm cho giá trị có dạng `{ value, label }`. Nhờ vậy, một giá trị đã không còn trong danh sách tùy chọn vẫn hiện được nhãn. Event `change` mang theo giá trị và tùy chọn (hoặc các tùy chọn). Khi xóa một select đơn, component phát `undefined`.

## Danh sách dài

Khi có trên 200 tùy chọn, chỉ những hàng gần vị trí cuộn được đưa vào tài liệu. Nhờ vậy, gõ tìm trong danh sách hàng nghìn mục vẫn nhanh. Lúc này mỗi tùy chọn có thêm `aria-setsize` và `aria-posinset`.

## Bàn phím và trình đọc màn hình

Ô nhập là combobox. `aria-expanded`, `aria-controls` và `aria-activedescendant` trỏ đến danh sách và tùy chọn đang hoạt động. Focus không bao giờ rời khỏi trường. Nút xóa và các nút trên tag không nằm trong thứ tự Tab.

## Trong biểu mẫu

Component báo thay đổi và sự kiện mất focus cho form item qua tùy chọn plugin `formField`, giống `i-input`. Khi nằm trong form item, select rộng hết chiều ngang. Ở nơi khác, select chỉ rộng vừa đủ dùng, tối thiểu 120px. Ngoại lệ là khi một class trên phần tử gốc đặt chiều rộng.

## Expressive

Khi có `data-motion="expressive"`, panel hiện dần và phóng to từ điểm neo (`animate-pop-in`, 160ms). Gốc phóng to theo `data-placement`, nên panel đã lật lên phía trên điểm neo sẽ mở rộng từ phía dưới. Khi có `data-look="expressive"`, panel là một bề mặt kính mờ (`bg-glass`, `backdrop-blur-md`, `inset-ring-glass-line`, `shadow-lift`). Khi đóng không có hiệu ứng: panel được gỡ ngay lập tức, nên không còn panel mờ dở nào sót lại. Tám tùy chọn đầu tiên cũng hiện dần, cách nhau 15ms.
