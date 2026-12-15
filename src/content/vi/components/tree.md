---
summary: "Danh sách có thể mở rộng gồm các nút lồng nhau, hỗ trợ chọn, checkbox (tùy chọn), đường nối và việc tải các nút con khi mở một nút."
keyboard:
  - "chuyển đến nút hiển thị kế tiếp hoặc trước đó"
  - "trên nút cha đang đóng: mở nó; trên nút cha đang mở: chuyển đến nút con đầu tiên"
  - "trên nút cha đang mở: đóng nó; trên nút con hoặc nút đang đóng: chuyển đến nút cha"
  - "nút hiển thị đầu tiên và cuối cùng"
  - "chọn nút đang được focus"
  - "bật hoặc tắt dấu chọn của nút đang được focus; khi không có checkable, thì chọn nút đó"
  - "cả cây chỉ có một điểm dừng Tab: nút đang được focus"
reduced:
  - "xoay ngay lập tức"
---
# Tree

`a-tree` của ant-design, theo dạng treeview WAI-ARIA: một điểm dừng Tab, các phím mũi tên di chuyển giữa các nút, và các hàng mang `aria-level`, `aria-setsize` và `aria-posinset`.

## Dữ liệu

- `treeData`: `{ key, title, children, isLeaf, disabled }`. `fieldNames` đổi tên các trường này (`{ key: 'uuid', title: 'name', children: 'kids' }`).
- Slot `title` nhận data node (mọi trường của nó, với `key` và `title` được đặt từ `fieldNames`).
- `defaultExpandAll` mở mọi nút khi không có `expandedKeys` nào được đưa vào.

## Trạng thái

- `expandedKeys`, `selectedKeys` và `checkedKeys` đều có thể được bind bằng `v-model:expandedKeys` và tương tự, hoặc để nguyên: khi đó cây tự giữ trạng thái của nó.
- `select(selectedKeys, { selected, node, selectedNodes, event })`: bấm vào một nút đang được chọn thì không chọn gì cả, giống ant-design.
- `check(checkedKeys, { checked, node, checkedNodes })`: chọn một nút cha sẽ chọn mọi nút bên dưới nó; nút cha được chọn khi tất cả nút con của nó được chọn, và ở trạng thái chọn một nửa khi chỉ một số nút con được chọn.
- `expand(expandedKeys, { expanded, node })`.
- `node` là data node được bọc theo cách ant-design làm: các trường của nó, `key`, `title` và `dataRef` (chính data node, mà trang có thể thay đổi).

## Tải dữ liệu

Với `loadData(node)`, một nút không có nút con và không phải `isLeaf: true` có thể được mở: nút hiển thị spinner và `aria-busy`, và `loadData` được gọi một lần cho nút đó. Trang đưa các nút con vào `treeData` khi đã có chúng. Nút đã có nút con thì không được tải. Nếu promise bị reject, nút sẽ đóng lại.

## Đường nối và nút dạng khối

`showLine` vẽ một đường kẻ dọc theo phía bên trái của mỗi cấp. `blockNode` làm cho hàng rộng bằng cả cây.

## Expressive

Không có hiệu ứng expressive riêng: switcher dùng các thời lượng ngắn hơn của preset khi dùng `data-motion="expressive"`.
