---
summary: "Cây gồm các nút lồng nhau, mở và đóng được, hỗ trợ chọn nút, checkbox, đường nối và tải nút con khi người dùng mở nút cha."
keyboard:
  - "Chuyển đến nút kế tiếp hoặc trước đó trong các nút đang hiển thị."
  - "Nếu nút cha đang đóng: mở nút đó. Nếu nút cha đang mở: chuyển đến nút con đầu tiên."
  - "Nếu nút cha đang mở: đóng nút đó. Nếu là nút con hoặc nút đang đóng: chuyển đến nút cha."
  - "Chuyển đến nút đầu tiên hoặc cuối cùng trong các nút đang hiển thị."
  - "Chọn nút đang được focus. Khi có `checkable` và `selectable` là false: đánh dấu checkbox của nút đó."
  - "Đánh dấu hoặc bỏ đánh dấu checkbox của nút đang được focus. Nếu cây không có checkbox thì chọn nút đó."
  - "Vào hoặc rời khỏi cây. Cả cây chỉ là một điểm dừng Tab, ở nút đang được focus."
reduced:
  - "Xoay ngay lập tức."
---
# Tree

Tree theo mẫu treeview của WAI-ARIA. Cả cây chỉ là một điểm dừng Tab, và người dùng di chuyển giữa các nút (node) bằng phím mũi tên. Mỗi hàng có `aria-level`, `aria-setsize` và `aria-posinset`.

## Dữ liệu

- `treeData`: danh sách các object `{ key, title, children, isLeaf, disabled }`. `fieldNames` đổi tên các trường này, ví dụ `{ key: 'uuid', title: 'name', children: 'kids' }`.
- Slot `title` nhận object dữ liệu của nút với đầy đủ các trường, trong đó `key` và `title` được lấy theo `fieldNames`.
- `defaultExpandAll` mở mọi nút khi bạn không truyền `expandedKeys`.
- Khi không có dữ liệu, cây hiện slot `empty`, hoặc dòng chữ `ispa.tree.empty` nếu không có slot này.

## Trạng thái

- Khi `selectable` là false, không nút nào được chọn và các hàng không có `aria-selected`. Lúc này, nếu cây có checkbox thì bấm vào một hàng là đánh dấu checkbox của hàng đó.
- Bạn có thể gắn `expandedKeys`, `selectedKeys` và `checkedKeys` bằng `v-model:expandedKeys` và tương tự. Nếu không gắn, cây tự giữ trạng thái.
- `select(selectedKeys, { selected, node, selectedNodes, event })` được phát khi người dùng chọn một nút. Bấm vào nút đang được chọn thì bỏ chọn nút đó.
- `check(checkedKeys, { checked, node, checkedNodes })` được phát khi người dùng đánh dấu một checkbox. Chọn nút cha là chọn mọi nút bên dưới. Nút cha được coi là đã chọn khi tất cả nút con được chọn, còn khi chỉ một số nút con được chọn thì nút cha ở trạng thái chọn một nửa.
  Nút bị disabled, cùng mọi nút bên dưới, giữ nguyên trạng thái khi người dùng bấm vào nút cha. Nút cha khi đó vẫn ở trạng thái chọn một nửa cho đến khi nút bị disabled cũng được chọn, và cú bấm thứ hai bỏ chọn những nút mà cú bấm đầu đã chọn.
  Khóa đã chọn mà không có trong `treeData` (vì nút chưa tải) vẫn nằm trong danh sách, trừ khi `parentKeys` cho biết khóa đó nằm dưới nút đang bị bỏ chọn, xem mục "Khóa đã chọn mà chưa tải". Trong tham số thứ hai của event còn có `unplacedKeys`, gồm các khóa đã chọn mà không có gì cho biết chúng nằm ở đâu (Vue, React).
  Khóa đã bị server xóa không bao giờ có nút, nên người dùng không có cách nào bỏ chọn. Nếu server báo lỗi vì những khóa như vậy, bạn hãy loại chúng sau khi đã tải xong toàn bộ:
  `checkedKeys = checkedKeys.filter((key) => allKeys.has(key))`.
- `expand(expandedKeys, { expanded, node })` được phát khi người dùng mở hoặc đóng một nút.
- `node` trong các event trên là một object gồm các trường của nút, `key`, `title` và `dataRef`. `dataRef` chính là object trong `treeData`, và trang có thể thay đổi trực tiếp object này.

## Tải dữ liệu

Khi có `loadData(node)`, người dùng mở được cả những nút chưa có nút con, miễn là nút không có `isLeaf: true`. Lúc mở, nút hiện spinner và đặt `aria-busy`, còn `loadData` được gọi một lần cho nút đó. Khi đã lấy được các nút con, trang đưa chúng vào `treeData`. Nút đã có nút con thì không được tải nữa, nhưng nếu các nút con bị mất khi dữ liệu được làm mới thì nút được tải lại. Nếu promise bị reject, nút đóng lại và trên hàng hiện dòng chữ "Could not load" cùng một button Retry.

Trong Blade có `load-url` và `name`, những khóa trong `checked-keys` có nút chưa tải vẫn được gửi cùng form ngay từ đầu, kể cả khi không có script. Khi nút được tải về, checkbox của chính nút đó quyết định khóa có được gửi hay không. Nếu không có `load-url`, khóa không có nút thì không được gửi. Nếu không có `name`, khóa đó chỉ xuất hiện trong danh sách của event `check`.

## Khóa đã chọn mà chưa tải

Khi cây tải nút con dần dần, có những khóa đã lưu mà nút tương ứng chưa được tải về. Cây không thể biết khóa như vậy nằm dưới nút nào, và không bao giờ tự bỏ một khóa mà nó không biết. **Nếu không có `parentKeys`, khi người dùng bỏ chọn một nút cha chưa tải, các khóa đã lưu bên dưới vẫn còn được chọn và được gửi lại.** Với cây phân quyền, điều đó có nghĩa là người dùng tưởng đã gỡ một quyền nhưng thực ra quyền đó vẫn còn. Số khóa loại này được ghi ở `data-unplaced` trên cây, và khi không có khóa nào thì không có thuộc tính này.

`parentKeys` cho biết khóa cha của từng khóa đã chọn mà chưa tải, ví dụ `{ 'books.write': 'books' }`. Nếu khóa cha cũng chưa tải thì bạn cần khai báo thêm một mục cho khóa cha đó. Khi có prop này:

- nút cha hiển thị ở trạng thái chọn một nửa ngay cả khi chưa được mở;
- khi người dùng bỏ chọn nút cha, hoặc một nút phía trên nữa, khóa đó được gỡ. Riêng khóa nằm dưới một nút bị disabled vẫn được giữ;
- khóa không có mục trong `parentKeys`, hoặc có mục nhưng không dẫn đến nút nào, được giữ lại và được đếm trong `data-unplaced`. Khóa đã bị server xóa thuộc loại này;
- khi nút đã tải, vị trí của nút trong cây được dùng thay cho mục trong `parentKeys`, nên một mục đã cũ không gây hại sau khi nút được chuyển chỗ.

Với bảng phân quyền trong Laravel, bạn chỉ cần một truy vấn để lấy các mục này, và trang chỉ nhận mục của những khóa đã chọn:

```blade
<x-ispa::tree name="rights" checkable load-url="/rights/children" :tree-data="$roots"
  :checked-keys="$role->rights->pluck('id')->all()" :parent-keys="Right::pluck('parent_id', 'id')" />
```

```vue
<i-tree v-model:checked-keys="form.rights" checkable :tree-data="nodes" :load-data="load" :parent-keys="role.parentKeys" />
```

Cây không thể gửi hay hiển thị những gì nó không biết, nên bạn cần lưu ý:

- Khi người dùng chọn một nút cha chưa tải, form chỉ gửi khóa của nút cha. Khóa này đại diện cho mọi thứ bên dưới, vì vậy server phải cấp các quyền nằm dưới khóa đó, hoặc trang phải tải nút trước. Khi nút được tải, các nút con của nó cũng được chọn.
- Nếu một nút con bị disabled mà chưa tải, cây không biết là nút đó bị disabled. Vì vậy server phải kiểm tra người dùng được phép thay đổi những gì.
- Nếu trang lọc `treeData`, một số nút không còn trong cây. Nút cha có mọi nút con còn lại đều được chọn thì được coi là đã chọn, và đại diện cho cả các nút bị ẩn. Vì vậy, chỉ nên lọc khi cây dùng để xem, hoặc hãy gửi khóa của các nút lá.

Nếu trang không được phép lưu khi còn điều gì chưa chắc chắn, bạn hãy truyền `parentKeys` và chưa cho gửi form trong khi cây còn `data-unplaced`.

Trong package HTML và các package xây trên nó, mỗi khóa như vậy là một `<input type="hidden" data-part="unloaded" name="rights" value="books.write">`, nằm trong `<li>` của nút cha, hoặc nằm trực tiếp trong thẻ của cây khi không biết nút cha. Component Svelte và Astro tạo các input này từ `parentKeys`. Khi thêm checkbox của nút, trang không cần đặt `checked`, vì cây lấy trạng thái từ input để đặt cho checkbox đó.

## Bàn phím

Cây chỉ xử lý phím khi focus đang ở chính một nút của cây. Nếu bạn đặt ô nhập hoặc button trong slot `title`, chúng vẫn dùng được các phím của mình.

## Đường nối và nút dạng khối

`showLine` thêm một đường kẻ dọc ở bên trái của mỗi cấp, còn `blockNode` làm cho mỗi hàng rộng bằng cả cây.

## Lớp expressive

Tree không có hiệu ứng expressive riêng. Khi có `data-motion="expressive"`, mũi tên mở và đóng nút (switcher) chỉ xoay nhanh hơn, theo thời lượng ngắn hơn của preset.
