---
summary: "Danh sách có thể mở rộng gồm các nút lồng nhau. Hỗ trợ chọn, checkbox (tùy chọn), đường nối, và tải nút con khi mở một nút."
keyboard:
  - "chuyển đến nút hiển thị kế tiếp hoặc trước đó"
  - "trên nút cha đang đóng: mở nút đó; trên nút cha đang mở: chuyển đến nút con đầu tiên"
  - "trên nút cha đang mở: đóng nút đó; trên nút con hoặc nút đang đóng: chuyển đến nút cha"
  - "chuyển đến nút hiển thị đầu tiên hoặc cuối cùng"
  - "chọn nút đang được focus; khi có `checkable` và `selectable` là false, đánh dấu chọn nút đó"
  - "bật hoặc tắt dấu chọn của nút đang được focus; nếu cây không có checkbox thì chọn nút đó"
  - "cả cây chỉ có một điểm dừng Tab: nút đang được focus"
reduced:
  - "xoay ngay lập tức"
---
# Tree

Cây theo kiểu treeview của WAI-ARIA. Cả cây chỉ có một điểm dừng Tab. Các phím mũi tên di chuyển giữa các nút. Mỗi hàng có `aria-level`, `aria-setsize` và `aria-posinset`.

## Dữ liệu

- `treeData`: danh sách các object `{ key, title, children, isLeaf, disabled }`. `fieldNames` đổi tên các trường này, ví dụ `{ key: 'uuid', title: 'name', children: 'kids' }`.
- Slot `title` nhận data node, tức toàn bộ các trường của node. Trong đó, `key` và `title` được lấy theo `fieldNames`.
- `defaultExpandAll` mở mọi nút khi bạn không truyền `expandedKeys`.
- Khi không có dữ liệu, slot `empty` hoặc chuỗi `ispa.tree.empty` hiện ra.

## Trạng thái

- Khi `selectable` là false, không có gì được chọn và các hàng không có `aria-selected`; trong cây có checkbox, nhấn vào một hàng sẽ đánh dấu chọn hàng đó.
- `expandedKeys`, `selectedKeys` và `checkedKeys` đều có thể được gắn bằng `v-model:expandedKeys` và tương tự. Nếu không gắn, cây tự giữ trạng thái của nó.
- `select(selectedKeys, { selected, node, selectedNodes, event })`. Nhấn vào một nút đang được chọn sẽ bỏ chọn nó.
- `check(checkedKeys, { checked, node, checkedNodes })`. Chọn một nút cha sẽ chọn mọi nút bên dưới nó. Nút cha được chọn khi tất cả nút con được chọn. Khi chỉ một số nút con được chọn, nút cha ở trạng thái chọn một nửa. Nút bị disabled, cùng mọi nút bên dưới nó, giữ nguyên trạng thái khi bạn nhấn vào nút cha; nút cha đó ở trạng thái chọn một nửa cho đến khi nút bị disabled cũng được chọn, và lần nhấn thứ hai bỏ chọn các nút mà lần nhấn đầu đã chọn. Khóa được chọn mà không có trong `treeData` (nút của nó chưa tải) vẫn nằm trong danh sách.
  Khóa đã bị server xóa sẽ không bao giờ có nút, và người dùng không bỏ được nó. Nếu server từ chối khóa như vậy, hãy loại chúng sau khi đã tải xong toàn bộ:
  `checkedKeys = checkedKeys.filter((key) => allKeys.has(key))`.
- `expand(expandedKeys, { expanded, node })`.
- `node` là data node được bọc lại. Nó gồm các trường của node, `key`, `title` và `dataRef`. `dataRef` chính là data node gốc, và trang có thể thay đổi nó.

## Tải dữ liệu

Với `loadData(node)`, một nút không có nút con, và không có `isLeaf: true`, vẫn có thể được mở. Khi đó nút hiện spinner và đặt `aria-busy`. `loadData` được gọi một lần cho nút đó. Khi đã có nút con, trang đưa chúng vào `treeData`. Nút đã có nút con thì không được tải lại. Nếu promise bị reject, nút sẽ đóng lại và hàng của nút hiện "Could not load" cùng nút Retry. Nút bị mất các nút con khi dữ liệu được làm mới sẽ được tải lại.

Trong Blade, khi có `load-url` và `name`, khóa trong `checked-keys` mà nút chưa tải vẫn được gửi ngay từ đầu, kể cả khi không có script; khi nút được tải về, ô của chính nút đó quyết định. Ở mọi package, cây không thể biết khóa như vậy nằm dưới nút nào: bỏ chọn một nút cha chưa tải vẫn để nguyên các khóa đã lưu bên dưới nó. Hãy mở nút đó trước, hoặc để server loại chúng. Khi không có `load-url`, khóa không có nút thì không được gửi.

## Bàn phím

Cây chỉ đọc phím khi chính một nút đang giữ focus. Trường nhập hoặc button trong slot `title` giữ các phím của riêng nó.

## Đường nối và nút dạng khối

`showLine` vẽ một đường kẻ dọc ở bên trái của mỗi cấp. `blockNode` làm cho mỗi hàng rộng bằng cả cây.

## Lớp expressive

Không có hiệu ứng expressive riêng. Khi có `data-motion="expressive"`, công tắc (switcher) dùng thời lượng ngắn hơn của preset.
