---
summary: "Bảng dữ liệu với API cột: sắp xếp, chọn hàng, hàng mở rộng và hàng dạng cây, cột cố định, phân trang."
keyboard:
  - "đi đến từng tiêu đề có thể sắp xếp, rồi đến các checkbox và button của các hàng"
  - "trên tiêu đề có thể sắp xếp: sắp xếp tăng dần, rồi giảm dần, rồi bỏ sắp xếp"
  - "trên checkbox của hàng: chọn hàng"
---
# Table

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

Cột có các thuộc tính sau: `title`, `dataIndex` (một key hoặc một mảng đường dẫn), `key`, `width`, `fixed` (`left`, `right`, `true`), `align`, `ellipsis`, `sorter` (`true` để sắp xếp ở server, hoặc một hàm so sánh), `sortOrder` (do bạn điều khiển), `defaultSortOrder`, `sortDirections`, `customRender({ text, record, index, column })`, `responsive` (các kích thước màn hình mà cột hiện ra) và `className`.

Cột có `children` là một nhóm tiêu đề. Nó trải rộng qua các cột con, và các cột con này lại có thể là nhóm. Phần thân bảng vẽ các cột lá. Việc sắp xếp chỉ đọc các cột ở cấp trên cùng.

Ô hiện slot `bodyCell` khi slot đó có nội dung cho cột này. Nếu không, ô dùng `customRender`. Nếu vẫn không có, ô dùng giá trị tại `dataIndex`.

## Hành vi

- **Phân trang.** Mỗi trang có mười bản ghi, trừ khi `pagination` là `false`. Khi `total` lớn hơn số bản ghi (phân trang từ server), các bản ghi hiện nguyên trạng. Nếu không, trang được cắt từ danh sách bản ghi. Phân trang bị ẩn khi không có gì để chia trang. Kích thước của nó theo bảng (`xs` cho small và middle).
- **Event change.** `change(pagination, filters, sorter, { action, currentDataSource })` được phát khi đổi trang, đổi kích thước trang hoặc đổi cách sắp xếp.. Đối tượng `sorter = { column, columnKey, field, order }`. `pagination.onChange(page, pageSize)` cũng được gọi.
- **Sắp xếp.** Nhấn chuột, hoặc nhấn Enter hay Space trên tiêu đề có thể sắp xếp, sẽ lần lượt chuyển qua tăng dần, giảm dần, rồi không sắp xếp. Với `sorter: true`, bảng không tự sắp xếp các bản ghi. Server làm việc đó.
- **Chọn hàng.** `rowSelection.selectedRowKeys` giữ key của cả các trang khác, nên lựa chọn vẫn còn khi bạn chuyển trang. `onChange(keys, rows)` trả về các hàng từ mọi trang đã xem. Ô checkbox ở tiêu đề chọn các hàng đang bật của trang hiện tại.
- **Key của hàng.** `rowKey` chỉ ra trường (hoặc trong Vue có thể là một hàm) dùng để định danh một bản ghi. Hãy đặt nó mỗi khi hàng có thể được chọn, mở rộng, sắp xếp hoặc phân trang: nếu không, vị trí tính trên tất cả các trang được dùng làm key (`0-1` cho một hàng con trong cây), và sau khi sắp xếp hoặc tải lại, vị trí đó thuộc về bản ghi khác.
- **Phím trên tiêu đề.** Enter và Space chỉ sắp xếp khi chính tiêu đề đang có focus; một ô nhập trong slot `headerCell` vẫn nhận các phím của nó.
- **Mở rộng.** Slot `expandedRowRender` thêm một cột mở rộng rộng 48px. Bản ghi có `children` là hàng dạng cây, thụt vào 15px mỗi cấp. Nút mở rộng nằm ở cột đầu tiên.
- **Cột cố định** dính vào mép khi cuộn. Một bóng đổ hiện ở mép khi bảng đang được cuộn.
- **Trạng thái trống.** Hiện `i-empty` ở dạng đơn giản, với lề 32px. Nội dung lấy từ `locale.emptyText`, hoặc từ slot `emptyText`.

Các tính năng sau không được hỗ trợ, vì không trang quản trị nào dùng: bộ lọc cột, `bordered`, `summary`, `title` và `footer`. Cột chỉ được khai báo qua `columns`, không khai báo bằng thẻ con trong slot.

## Lớp expressive

Khi có `data-motion="expressive"`, màu nền của hàng mờ dần khi di chuột vào và ra (`transition-colors`, 100ms; 150ms với hàng được chọn). Mũi tên của cột đang sắp xếp xoay lại (`animate-caret-turn`, 240ms, chỉ dùng `rotate`).

Khi `loading`, bảng hiện các hàng skeleton thay cho lớp phủ spinner. Có một trang hàng skeleton, tối đa mười hàng. Các hàng này bị ẩn với trình đọc màn hình, và bảng có `aria-busy`. Nếu không bật công tắc, lớp phủ spinner vẫn được giữ. Bảng không dùng `backdrop-blur` ở đâu cả, nên cuộn một trang dài không buộc trình duyệt vẽ lại mọi hàng.
