---
summary: "Các số trang kèm nút trước và sau, có thể có select chọn kích thước trang và dòng văn bản tổng số."
keyboard:
  - "Di chuyển giữa các nút trang."
  - "Đến trang đang được focus, hoặc nhảy năm trang (ba trang với showLessItems)."
  - "Ở chế độ simple, đến trang đã nhập."
---
# Pagination

`v-model` (`v-model:current`) là trang hiện tại, bắt đầu từ 1; `v-model:page-size` là kích thước trang.

```vue
<i-pagination v-model="page" v-model:page-size="perPage" :total="total" show-size-changer size="small" @change="load" />
```

`change(page, pageSize)` được phát khi trang hoặc kích thước trang thay đổi. `showSizeChange(current, size)` được phát khi kích thước thay đổi. `size="small"` trở thành `xs` (các mục 24px); mặc định là `base` (32px).

Bộ đổi kích thước trang hiển thị khi `showSizeChanger` là true, hoặc khi prop này bị bỏ trống và `total` lớn hơn 50, giống ant-design. Đó là một `i-select` với `pageSizeOptions` và các nhãn "N / page"; kích thước trang không có trong danh sách sẽ được thêm vào. `showTotal(total, [from, to])` trả về văn bản hiển thị trước các trang.

`showQuickJumper` không được hỗ trợ (chưa có trang nào dùng).

## Danh sách trang

Tối đa bảy trang được hiển thị đầy đủ (năm trang với `showLessItems`). Nếu nhiều hơn, danh sách giữ trang đầu và trang cuối, trang hiện tại và hai trang ở mỗi bên (một trang với `showLessItems`), cùng một nút "..." nhảy năm trang (ba trang với `showLessItems`). Với 20 trang: trang 1 hiển thị `1 2 3 4 5 ... 20`, trang 6 hiển thị `1 ... 4 5 6 7 8 ... 20`, trang 20 hiển thị `1 ... 16 17 18 19 20`.

## Hành vi

- Kích thước trang mới giữ nguyên trang hiện tại, nhưng bị giới hạn ở trang cuối của kích thước mới (như ant-design 4.2.6). Component phát `update:pageSize`, rồi `update:modelValue` nếu trang thay đổi, rồi `showSizeChange`, rồi `change`.
- Nhấp vào trang hiện tại không phát gì. Trang hiện tại có `aria-current="page"`.
- `simple` hiển thị nút trước, một ô nhập số trang, "/ total" và nút sau. Enter đưa đến trang đã nhập.

## Expressive

Khi có `data-motion="expressive"`, một vòng tròn trượt đến trang hiện tại (`translate`, `duration-base`) và thay thế vòng riêng của trang. Chỉ báo này chỉ được render khi công tắc bật và hệ điều hành không yêu cầu giảm chuyển động; nó không được dùng ở chế độ `simple`.
