---
summary: "Bảng dữ liệu khai báo theo cột, hỗ trợ sắp xếp, chọn hàng, hàng mở rộng, hàng dạng cây, cột cố định và phân trang."
keyboard:
  - "Đến nút sắp xếp của từng cột sắp xếp được, rồi đến các checkbox và nút trong các hàng."
  - "Khi focus ở nút sắp xếp: sắp xếp tăng dần, rồi giảm dần, rồi bỏ sắp xếp."
  - "Khi focus ở checkbox của hàng: chọn hàng đó."
---
# Table

Bạn khai báo cột và truyền dữ liệu bằng object và mảng thuần, và nhận dữ liệu từ các event cũng ở dạng đó.

```vue
<i-table
  :columns="columns"
  :data-source="rows"
  row-key="uuid"
  size="small"
  :pagination="{ current: page, pageSize: 20, total, showSizeChanger: true }"
  :row-selection="{ selectedRowKeys: chosen, onChange: (keys) => (chosen = keys) }"
  :scroll="{ x: 960 }"
  :loading="loading"
  @change="(pagination, filters, sorter) => load(pagination.current, sorter)"
>
  <template #bodyCell="{ column, record }">
    <template v-if="column.key === 'name'"><a :href="record.url">{{ record.name }}</a></template>
  </template>
</i-table>
```

## Cột

Mỗi cột nhận các thuộc tính sau: `title`, `dataIndex` (một key hoặc một mảng đường dẫn), `key`, `width`, `fixed` (`left`, `right`, `true`), `align`, `ellipsis`, `sorter` (`true` để sắp xếp ở server, hoặc một hàm so sánh), `sortOrder` (khi trang tự giữ cách sắp xếp), `defaultSortOrder`, `sortDirections`, `customRender({ text, record, index, column })`, `responsive` (các kích thước màn hình mà cột hiện ra), `className` và `numeric`.

Với cột chứa số, bạn nên đặt `numeric: true`. Khi đó tiêu đề và các ô của cột được căn về cuối dòng, và các ô dùng chữ số có cùng độ rộng để dễ so sánh. Nếu cột có `align` thì `align` được ưu tiên hơn cách căn này. Ở tiêu đề căn cuối dòng, mũi tên sắp xếp nằm trước nhãn nên nhãn vẫn sát mép.

Cột có `children` là một nhóm tiêu đề trải rộng trên các cột con, và cột con lại có thể là một nhóm khác. Phần thân bảng chỉ hiện các cột ở cấp trong cùng, và những cột này cũng sắp xếp được.

Mỗi ô ưu tiên hiện slot `bodyCell` nếu slot đó có nội dung cho cột. Nếu không có, ô dùng `customRender`, sau cùng mới đến giá trị tại `dataIndex`.

## Ô trong Blade

Trong Blade, `@ispaCell('key') ... @endIspaCell` đặt bên trong thẻ table đóng vai trò slot `bodyCell` của một cột. Bạn viết được mọi cú pháp Blade ở đó. Nội dung được render cho từng hàng, với `$record`, `$value`, `$index` cùng các biến của trang, và `{{ }}` vẫn escape như mọi nơi khác. Nếu đặt directive này ngoài thẻ table, bạn sẽ gặp lỗi.

Một cách khác là prop `cells`, gồm các hàm đặt theo key của cột. Kết quả của hàm được escape, trừ khi đó là một `Htmlable`, chẳng hạn một view. Nếu cùng một cột có cả hai thì `@ispaCell` được ưu tiên.

## Phân trang từ server trong Blade

Bạn truyền thẳng một paginator của Laravel vào `data-source`, mỗi mục của paginator là một hàng.

```blade
<x-ispa::table row-key="id" :columns="$columns" :data-source="$posts" />
```

`LengthAwarePaginator` (`paginate()`) còn cho biết tổng số bản ghi, kích thước trang, trang hiện tại và tên của tham số trang, nên bạn có thể bỏ `pagination`. Nếu vẫn truyền `pagination`, những key có trong đó được ưu tiên, còn `false` thì ẩn hẳn phân trang. `Paginator` và `CursorPaginator` (`simplePaginate()`, `cursorPaginate()`) không biết tổng số, nên bảng chỉ hiện các hàng mà không có số trang. Trong trường hợp này, bạn đặt `{{ $posts->links() }}` bên dưới bảng để có liên kết đến trang trước và trang sau.
Cách truyền paginator này có từ bản 2026.12.26. Với bản cũ hơn, hãy truyền `$posts->items()` cùng `total` và `pageSize`.

## Hành vi

- **Phân trang.** Mỗi trang có mười bản ghi, trừ khi `pagination` là `false`. Nếu `total` lớn hơn số bản ghi bạn truyền vào, bảng hiểu là server đã phân trang và hiện đúng các bản ghi đó, còn nếu không thì bảng tự cắt danh sách thành từng trang. Khi mọi bản ghi vừa trong một trang, phần phân trang được ẩn. Kích thước của phần này đi theo bảng (`xs` cho small và middle). `pagination.keepOnResize` quyết định giữ lại gì sau khi đổi kích thước trang, như ở [pagination](pagination.md).
- **Event change.** `change(pagination, filters, sorter, { action, currentDataSource })` được phát khi người dùng đổi trang, đổi kích thước trang hoặc đổi cách sắp xếp, với `sorter = { column, columnKey, field, order }`. `pagination.onChange(page, pageSize)` cũng được gọi.
- **Sắp xếp.** Khi người dùng bấm vào tiêu đề của cột sắp xếp được, hoặc nhấn Enter hay Space trên nút sắp xếp, cột lần lượt chuyển sang tăng dần, giảm dần rồi bỏ sắp xếp. Với `sorter: true`, bảng không tự sắp xếp mà để server làm. Nếu đang ở trang sau, bảng quay về trang 1.
- **Chọn hàng.** `rowSelection.selectedRowKeys` giữ cả key của các trang khác, nên lựa chọn vẫn còn khi người dùng chuyển trang. `onChange(keys, rows)` đưa ra các hàng thuộc mọi trang đã xem. Checkbox ở tiêu đề chọn tất cả các hàng của trang hiện tại, trừ những hàng bị vô hiệu hóa.
- **Key của hàng.** `rowKey` là tên trường (trong Vue còn có thể là một hàm) dùng để định danh một bản ghi. Bạn hãy đặt prop này mỗi khi các hàng có thể được chọn, mở rộng, sắp xếp hoặc phân trang. Nếu không, bảng lấy vị trí tính trên tất cả các trang làm key (`0-1` cho một hàng con trong cây), mà sau khi sắp xếp hoặc tải lại thì vị trí đó đã thuộc về bản ghi khác.
- **Phím trên tiêu đề.** Nút sắp xếp nằm cạnh chữ tiêu đề chứ không bao lấy tiêu đề, nên một ô nhập đặt trong slot `headerCell` vẫn dùng được các phím của nó.
- **Tên hàng.** `rowLabel` (một trường hoặc một hàm) là tên của hàng, dùng cho checkbox và nút mở rộng. Nếu không có, bảng lấy chữ ở cột đầu tiên.
- **Ô bị cắt.** Khi một ô trong cột `ellipsis` bị cắt chữ, ô đó nhận được focus và lúc ấy xuống dòng để hiện toàn bộ nội dung.
- **Mở rộng.** Slot `expandedRowRender` thêm vào bảng một cột 48px chứa nút mở rộng. Còn bản ghi có `children` trở thành hàng dạng cây, thụt vào 15px mỗi cấp, với nút mở rộng ở cột đầu tiên.
- **Cột cố định** dính vào mép khi cuộn, và có bóng đổ ở mép khi bảng đang được cuộn. Nếu phần tử nhận focus đang bị các cột này che, bảng tự cuộn để phần tử hiện ra, nhờ `scroll-padding` rộng bằng các cột cố định ở mỗi bên. Còn khi phần tử nằm ngay trong cột cố định thì bảng đứng yên. Nếu không có script, Blade dùng chiều rộng theo pixel của các cột. Trái và phải luôn được tính theo màn hình, kể cả khi trang viết từ phải sang trái. Nếu trang tự làm cho các ô dính lại, chẳng hạn với một adapter không có `fixed`, thì trang cũng phải tự đặt scroll padding.
- **Trạng thái trống.** Bảng hiện `i-empty` ở dạng đơn giản với lề 32px. Nội dung lấy từ `locale.emptyText` hoặc từ slot `emptyText`.
- **Đang tải.** Trong lúc `loading` hiện spinner, bảng vẫn ở nguyên chỗ nhưng mờ đi và có `inert`, nên không gì trong bảng nhận được cú bấm hay focus, và hàng đang giữ focus cũng mất focus. Nếu muốn trả focus về một hàng sau khi tải lại, trang phải đợi đến khi `loading` đã tắt.

Bảng không hỗ trợ bộ lọc cột, `bordered`, `summary`, `title` và `footer`, vì không trang quản trị nào dùng đến. Bạn cũng không thể khai báo cột bằng thẻ con trong slot mà phải dùng `columns`.

## Lớp expressive

Khi có `data-motion="expressive"`, màu nền của hàng hiện ra và mất đi từ từ khi rê chuột vào và ra (`transition-colors`, 100ms, còn với hàng được chọn là 150ms). Mũi tên của cột đang sắp xếp xoay vào vị trí (`animate-caret-turn`, 240ms, chỉ dùng `rotate`).

Cũng với công tắc này, khi `loading`, bảng hiện các hàng skeleton thay cho lớp phủ spinner. Số hàng skeleton bằng một trang, nhưng không quá mười hàng. Các hàng này được ẩn khỏi trình đọc màn hình, còn bảng có `aria-busy`. Nếu không bật công tắc, bảng vẫn dùng lớp phủ spinner. Bảng không dùng `backdrop-blur` ở đâu cả, nên khi cuộn một trang dài, trình duyệt không phải vẽ lại mọi hàng.
