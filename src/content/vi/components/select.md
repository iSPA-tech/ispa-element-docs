---
summary: "Trường chọn một hoặc nhiều tùy chọn từ danh sách, hỗ trợ tìm kiếm, tag, nhóm tùy chọn và danh sách dài."
keyboard:
  - "mở danh sách; chuyển đến tùy chọn khả dụng kế tiếp hoặc trước đó"
  - "mở danh sách; chọn tùy chọn đang hoạt động"
  - "mở danh sách, khi không thể gõ vào trường"
  - "đóng danh sách và giữ nguyên giá trị"
  - "đóng danh sách và chuyển tiếp"
  - "nhảy nhanh trong danh sách"
  - "chế độ multiple và tags: xóa giá trị được chọn gần nhất khi chưa gõ văn bản"
  - "khi không có tìm kiếm: nhảy đến tùy chọn bắt đầu bằng các chữ cái đã gõ"
reduced:
  - "xuất hiện ngay lập tức"
  - "xoay ngay lập tức"
---
# Select

Chọn từ một danh sách. `v-model` giữ giá trị được chọn; là một mảng ở chế độ `multiple` và `tags`.

## Tùy chọn

- `options`: các giá trị, `{ label, value, disabled }`, hoặc các nhóm `{ label, options: [...] }`. `fieldNames` đổi tên các trường đó (`{ label: 'name', value: 'id', options: 'children', groupLabel: 'title' }`).
- Hoặc đặt các phần tử `i-select-option` trong slot, bên trong `i-select-opt-group` hoặc không. Select đọc chúng rồi tự vẽ các hàng, nên `v-for` và `v-if` hoạt động như trên bất kỳ phần tử nào.
- Slot `option` vẽ một hàng từ các trường của tùy chọn. Giá trị đã chọn hiển thị nội dung hoặc nhãn riêng của tùy chọn.

## Tìm kiếm

`showSearch` cho phép người dùng gõ vào trường. Danh sách được lọc theo `optionFilterProp` (mặc định là `value` của tùy chọn, giống ant-design-vue; `label` là lựa chọn thường dùng, còn `children` là văn bản của một `i-select-option`). `filterOption` nhận một hàm `(input, option)` cho quy tắc lọc khác, hoặc `false` để không lọc: khi đó trang trả lời event `search` bằng các tùy chọn mới, dùng cho tìm kiếm phía server.

Khi không có `showSearch`, không thể gõ vào trường, và một chữ cái sẽ nhảy đến tùy chọn bắt đầu bằng chữ cái đó.

## Nhiều giá trị

`mode="multiple"` hiển thị các giá trị đã chọn dưới dạng tag và giữ danh sách mở. `mode="tags"` còn nhận cả nội dung người dùng gõ: Enter thêm nội dung đó, và mỗi ký tự trong `tokenSeparators` kết thúc một tag khi đang gõ hoặc dán. `maxTagCount` hiển thị đúng số tag đó và đếm phần còn lại. Slot `tagRender` vẽ một tag (`{ label, value, closable, onClose }`).

## Không có gì để chọn

Khi không có tùy chọn nào, danh sách hiển thị chuỗi `ispa.select.empty` ("No data"), văn bản `notFoundContent`, hoặc slot `notFoundContent`. `:not-found-content="null"` không hiển thị danh sách nào cả, giống ant-design-vue.

## Dạng giá trị

`labelInValue` làm giá trị trở thành `{ value, label }`, nên một giá trị không còn nằm trong các tùy chọn vẫn hiển thị được nhãn. `change` mang theo giá trị và tùy chọn (hoặc các tùy chọn), giống ant-design-vue. Xóa một select đơn sẽ phát `undefined`.

## Danh sách dài

Với trên 200 tùy chọn, chỉ những hàng gần vị trí cuộn nằm trong tài liệu, nên việc gõ trong danh sách hàng nghìn mục vẫn nhanh. Khi đó các tùy chọn mang `aria-setsize` và `aria-posinset`.

## Bàn phím và công nghệ hỗ trợ

Ô input là combobox: `aria-expanded`, `aria-controls` và `aria-activedescendant` trỏ đến danh sách và tùy chọn đang hoạt động của nó, và focus không bao giờ rời khỏi trường. Nút xóa và các nút của tag không phải điểm dừng của Tab.

## Trong biểu mẫu

Nó báo thay đổi và việc mất focus cho form item thông qua tùy chọn plugin `formField`, giống `i-input`. Bên trong form item của ant-design-vue, nó rộng hết chiều ngang, như `a-select` ở đó; ở nơi khác, nó rộng vừa đủ dùng, tối thiểu 120px, trừ khi một class trên phần tử gốc đặt chiều rộng.

## Thay thế ant-design-vue

`a-select` cùng `a-select-option` và `a-select-opt-group`. Kích thước: `small` thành `xs`, `middle` thành `base`. `dropdownRender`, `optionLabelProp` và `open` không có thuộc tính tương đương.

## Expressive

Với `data-motion="expressive"`, panel hiện dần và phóng to từ điểm neo của nó (`animate-pop-in`, 160ms), với gốc phóng to theo `data-placement`, nên panel đã lật lên phía trên điểm neo sẽ mở rộng từ phía dưới. Với `data-look="expressive"`, nó là một bề mặt kính mờ (`bg-glass`, `backdrop-blur-md`, `inset-ring-glass-line`, `shadow-lift`). Nó không có hiệu ứng khi đóng: đóng là gỡ nó ngay lập tức, nên không để lại panel mờ dở. Tám tùy chọn đầu tiên cũng hiện dần, lệch nhau 15ms.
