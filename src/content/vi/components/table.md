---
summary: "Bảng dữ liệu với API cột của ant-design: sắp xếp, chọn hàng, hàng mở rộng và hàng dạng cây, cột cố định, phân trang."
keyboard:
  - "đi đến từng tiêu đề có thể sắp xếp, rồi đến các checkbox và button của các hàng"
  - "trên tiêu đề có thể sắp xếp: sắp xếp tăng dần, rồi giảm dần, rồi bỏ sắp xếp"
  - "trên checkbox của hàng: chọn hàng"
---
# Table

Cột, dữ liệu và event có cùng hình dạng với ant-design-vue 4.2.6.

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

`title`, `dataIndex` (một key hoặc một mảng path), `key`, `width`, `fixed` (`left`, `right`, `true`), `align`, `ellipsis`, `sorter` (`true` để sắp xếp phía server, hoặc một hàm so sánh), `sortOrder` (có kiểm soát), `defaultSortOrder`, `sortDirections`, `customRender({ text, record, index, column })`, `responsive` (các kích thước màn hình mà cột hiển thị) và `className`. Cột có `children` là một nhóm tiêu đề: nó trải rộng qua các cột con, các cột con này lại có thể là nhóm, và phần thân vẽ các cột lá (việc sắp xếp chỉ đọc các cột ở cấp trên cùng). Một ô hiển thị slot `bodyCell` khi slot có render nội dung cho cột đó, nếu không thì dùng `customRender`, nếu không nữa thì dùng giá trị tại `dataIndex`.

## Hành vi

- **Phân trang.** Mười bản ghi mỗi trang, trừ khi `pagination` là `false`. Khi `total` lớn hơn số bản ghi (trang từ server), các bản ghi được hiển thị nguyên trạng; nếu không, trang được cắt từ các bản ghi. Phân trang bị ẩn khi không có gì để phân trang. Kích thước của nó theo bảng (`xs` cho small và middle).
- **Event change.** `change(pagination, filters, sorter, { action, currentDataSource })` khi trang, kích thước trang hoặc cách sắp xếp thay đổi, với `sorter = { column, columnKey, field, order }`. `pagination.onChange(page, pageSize)` cũng được gọi.
- **Sắp xếp.** Bấm hoặc nhấn Enter/Space trên tiêu đề có thể sắp xếp sẽ lần lượt chuyển qua tăng dần, giảm dần, không sắp xếp. `sorter: true` không sắp xếp các bản ghi: server làm việc đó.
- **Chọn hàng.** `rowSelection.selectedRowKeys` giữ cả các key của những trang khác, nên lựa chọn vẫn còn khi chuyển trang; `onChange(keys, rows)` báo các hàng từ mọi trang đã xem. Ô ở tiêu đề chọn các hàng đang bật của trang.
- **Mở rộng.** Slot `expandedRowRender` thêm một cột mở rộng 48px. Các bản ghi có `children` là hàng dạng cây, thụt vào 15px mỗi cấp, với nút mở rộng nằm ở cột đầu tiên.
- **Cột cố định** là sticky; một bóng đổ hiện ở mép khi bảng đang được cuộn.
- **Trống.** `i-empty` ở dạng đơn giản với lề 32px (chiều cao trống của bảng trong ant-design), văn bản `locale.emptyText`, hoặc slot `emptyText`.

Không hỗ trợ (không có trang quản trị nào dùng): bộ lọc cột, `bordered`, `summary`, `title` và `footer`. Các thẻ con `a-table-column` được viết lại thủ công thành `columns`.

## Expressive

Với `data-motion="expressive"`, màu nền của hàng mờ dần vào và ra (`transition-colors`, 100ms; 150ms cho hàng được chọn), và dấu mũi tên của cột đang sắp xếp xoay vào (`animate-caret-turn`, 240ms, chỉ dùng `rotate`). Khi `loading`, bảng hiển thị các hàng skeleton thay cho lớp phủ spinner: một trang các hàng này, tối đa mười hàng, ẩn khỏi công nghệ hỗ trợ, với `aria-busy` trên bảng. Nếu không bật công tắc, lớp phủ spinner vẫn được giữ. Không có `backdrop-blur` nào được dùng trong bảng, nên cuộn một trang dài không buộc vẽ lại mọi hàng.
