---
summary: "Bảng dữ liệu với API cột: sắp xếp, chọn hàng, hàng mở rộng và hàng dạng cây, cột cố định, phân trang."
keyboard:
  - "đi đến nút sắp xếp của từng tiêu đề có thể sắp xếp, rồi đến các checkbox và button của các hàng"
  - "trên nút sắp xếp: sắp xếp tăng dần, rồi giảm dần, rồi bỏ sắp xếp"
  - "trên checkbox của hàng: chọn hàng"
---
# Table

Cột, dữ liệu và event đều là object và mảng thuần.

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

Cột có các thuộc tính sau: `title`, `dataIndex` (một key hoặc một mảng đường dẫn), `key`, `width`, `fixed` (`left`, `right`, `true`), `align`, `ellipsis`, `sorter` (`true` để sắp xếp ở server, hoặc một hàm so sánh), `sortOrder` (do bạn điều khiển), `defaultSortOrder`, `sortDirections`, `customRender({ text, record, index, column })`, `responsive` (các kích thước màn hình mà cột hiện ra), `className` và `numeric`. `numeric: true` đánh dấu một cột số: ô tiêu đề và ô thân của cột được căn về cuối dòng, và các ô thân dùng chữ số có cùng độ rộng; `align` đặt trên cột được ưu tiên hơn cách căn này. Mũi tên sắp xếp của tiêu đề căn cuối nằm trước nhãn, nên nhãn vẫn nằm sát mép.

Cột có `children` là một nhóm tiêu đề. Nó trải rộng qua các cột con, và các cột con này lại có thể là nhóm. Phần thân bảng vẽ các cột lá (cột lá bên trong một nhóm cũng sắp xếp được).

Ô hiện slot `bodyCell` khi slot đó có nội dung cho cột này. Nếu không, ô dùng `customRender`. Nếu vẫn không có, ô dùng giá trị tại `dataIndex`.

## Ô trong Blade

`@ispaCell('key') ... @endIspaCell` đặt bên trong thẻ là slot `bodyCell` của một cột: viết được Blade bất kỳ, được vẽ cho từng dòng với `$record`, `$value` và `$index`, cùng các biến của trang. `{{ }}` escape như mọi nơi khác. Đặt ngoài thẻ table là lỗi. Cách này được ưu tiên hơn prop `cells`, gồm các hàm theo khóa cột có kết quả được escape trừ khi là `Htmlable`, chẳng hạn một view.

## Phân trang từ server trong Blade

`data-source` nhận thẳng một paginator của Laravel, và các mục của nó là các hàng.

```blade
<x-ispa::table row-key="id" :columns="$columns" :data-source="$posts" />
```

`LengthAwarePaginator` (`paginate()`) còn cho biết tổng số, kích thước trang, trang hiện tại và tên của tham số trang, nên có thể bỏ `pagination`. Khóa nào mà `pagination` có đưa vào thì được ưu tiên, còn `false` thì không vẽ phân trang. `Paginator` hoặc `CursorPaginator` (`simplePaginate()`, `cursorPaginate()`) không có tổng số: bảng vẽ các hàng và không có số trang, còn `{{ $posts->links() }}` đặt bên dưới cho liên kết trang trước và trang sau.
Tính năng này có từ 2026.12.26; với bản trước đó, hãy truyền `$posts->items()` cùng `total` và `pageSize`.

## Hành vi

- **Phân trang.** Mỗi trang có mười bản ghi, trừ khi `pagination` là `false`. Khi `total` lớn hơn số bản ghi (phân trang từ server), các bản ghi hiện nguyên trạng. Nếu không, trang được cắt từ danh sách bản ghi. Phân trang bị ẩn khi không có gì để chia trang. Kích thước của nó theo bảng (`xs` cho small và middle). `pagination.keepOnResize` quyết định điều gì được giữ sau khi đổi kích thước trang, như ở [pagination](pagination.md).
- **Event change.** `change(pagination, filters, sorter, { action, currentDataSource })` được phát khi đổi trang, đổi kích thước trang hoặc đổi cách sắp xếp. Đối tượng `sorter = { column, columnKey, field, order }`. `pagination.onChange(page, pageSize)` cũng được gọi.
- **Sắp xếp.** Nhấn chuột trên tiêu đề có thể sắp xếp, hoặc nhấn Enter hay Space trên nút sắp xếp của nó, sẽ lần lượt chuyển qua tăng dần, giảm dần, rồi không sắp xếp. Với `sorter: true`, bảng không tự sắp xếp các bản ghi. Server làm việc đó. Sắp xếp khi đang ở trang sau sẽ quay về trang 1.
- **Chọn hàng.** `rowSelection.selectedRowKeys` giữ key của cả các trang khác, nên lựa chọn vẫn còn khi bạn chuyển trang. `onChange(keys, rows)` trả về các hàng từ mọi trang đã xem. Ô checkbox ở tiêu đề chọn các hàng đang bật của trang hiện tại.
- **Key của hàng.** `rowKey` chỉ ra trường (hoặc trong Vue có thể là một hàm) dùng để định danh một bản ghi. Hãy đặt nó mỗi khi hàng có thể được chọn, mở rộng, sắp xếp hoặc phân trang: nếu không, vị trí tính trên tất cả các trang được dùng làm key (`0-1` cho một hàng con trong cây), và sau khi sắp xếp hoặc tải lại, vị trí đó thuộc về bản ghi khác.
- **Phím trên tiêu đề.** Nút sắp xếp nằm cạnh chữ tiêu đề, nên một ô nhập trong slot `headerCell` vẫn nhận các phím của nó.
- **Tên hàng.** `rowLabel` (một trường hoặc một hàm) đặt tên cho một hàng trên checkbox và nút mở rộng của hàng đó; nếu không có, chữ của cột đầu tiên được dùng.
- **Ô bị cắt.** Ô bị cắt chữ trong cột `ellipsis` có thể nhận focus; khi đó ô xuống dòng để hiện toàn bộ nội dung.
- **Mở rộng.** Slot `expandedRowRender` thêm một cột mở rộng rộng 48px. Bản ghi có `children` là hàng dạng cây, thụt vào 15px mỗi cấp. Nút mở rộng nằm ở cột đầu tiên.
- **Cột cố định** dính vào mép khi cuộn. Một bóng đổ hiện ở mép khi bảng đang được cuộn. Điều khiển nhận focus được cuộn ra khỏi phía sau các cột này, nhờ `scroll-padding` rộng bằng các cột cố định ở mỗi bên, còn với điều khiển nằm trong cột cố định thì bảng đứng yên. Khi không có script, Blade dùng chiều rộng theo pixel của các cột. Các bên được tính theo màn hình, kể cả khi viết từ phải sang trái. Trang tự làm cho ô dính, chẳng hạn trong một adapter không có `fixed`, thì tự đặt scroll padding.
- **Trạng thái trống.** Hiện `i-empty` ở dạng đơn giản, với lề 32px. Nội dung lấy từ `locale.emptyText`, hoặc từ slot `emptyText`.
- **Đang tải.** Trong lúc `loading` hiện spinner, bảng vẫn ở nguyên chỗ, bị làm mờ và `inert`: không gì trong bảng nhận được cú nhấp hay focus, và focus rời khỏi hàng đang giữ nó. Trang nào trả focus về một hàng sau khi tải lại thì làm việc đó khi `loading` đã tắt.

Các tính năng sau không được hỗ trợ, vì không trang quản trị nào dùng: bộ lọc cột, `bordered`, `summary`, `title` và `footer`. Cột chỉ được khai báo qua `columns`, không khai báo bằng thẻ con trong slot.

## Lớp expressive

Khi có `data-motion="expressive"`, màu nền của hàng mờ dần khi di chuột vào và ra (`transition-colors`, 100ms; 150ms với hàng được chọn). Mũi tên của cột đang sắp xếp xoay lại (`animate-caret-turn`, 240ms, chỉ dùng `rotate`).

Khi `loading`, bảng hiện các hàng skeleton thay cho lớp phủ spinner. Có một trang hàng skeleton, tối đa mười hàng. Các hàng này bị ẩn với trình đọc màn hình, và bảng có `aria-busy`. Nếu không bật công tắc, lớp phủ spinner vẫn được giữ. Bảng không dùng `backdrop-blur` ở đâu cả, nên cuộn một trang dài không buộc trình duyệt vẽ lại mọi hàng.
