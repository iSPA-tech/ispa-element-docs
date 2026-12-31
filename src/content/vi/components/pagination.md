---
summary: "Thanh phân trang với các số trang, nút trước và sau, có thể thêm ô chọn kích thước trang và dòng hiển thị tổng số."
keyboard:
  - "Di chuyển giữa các nút trang."
  - "Đến trang đang có focus, hoặc nhảy năm trang (ba trang khi dùng showLessItems)."
  - "Ở chế độ simple: đến trang đã nhập."
---
# Pagination

`v-model` (`v-model:current`) giữ trang hiện tại, bắt đầu từ 1, còn `v-model:page-size` giữ kích thước trang, tức số mục trên một trang.

```vue
<i-pagination v-model="page" v-model:page-size="perPage" :total="total" show-size-changer size="small" @change="load" />
```

`change(page, pageSize)` được phát khi trang hoặc kích thước trang thay đổi, còn `showSizeChange(current, size)` chỉ được phát khi kích thước trang thay đổi. Mặc định, các nút dùng cỡ `base` (cao 32px). Với `size="small"`, component dùng cỡ `xs` (cao 24px).

Trên thiết bị cảm ứng (`pointer: coarse`), các nút số trang và nút mũi tên cỡ `xs` cao 32px để dễ chạm, ô chọn kích thước trang và ô nhập trang của `simple` cũng cao như vậy. Khi dùng chuột, chúng vẫn cao 24px.

Ô chọn kích thước trang hiện khi `showSizeChanger` là true, hoặc khi bạn không truyền prop này mà `total` lớn hơn 50. Đây là một `i-select` với các lựa chọn lấy từ `pageSizeOptions` và nhãn dạng "N / page". Nếu kích thước trang hiện tại không có trong danh sách, component tự thêm vào. `showTotal(total, [from, to])` trả về dòng chữ hiển thị trước các số trang.

`showQuickJumper` không được hỗ trợ, vì không trang nào dùng đến.

## Danh sách trang

Nếu có không quá bảy trang (năm trang khi dùng `showLessItems`), tất cả các số trang đều hiện ra. Khi có nhiều hơn, danh sách chỉ giữ lại trang đầu, trang cuối, trang hiện tại và hai trang ở mỗi bên (một trang khi dùng `showLessItems`). Giữa các phần là nút "..." để nhảy năm trang (ba trang khi dùng `showLessItems`). Ví dụ với 20 trang, ở trang 1 danh sách là `1 2 3 4 5 ... 20`, ở trang 6 là `1 ... 4 5 6 7 8 ... 20`, còn ở trang 20 là `1 ... 16 17 18 19 20`.

## Hành vi

- `keepOnResize` quyết định giữ lại gì sau khi đổi kích thước trang. `item` giữ mục đầu tiên đang hiển thị, còn `page` giữ số trang nếu trang đó còn tồn tại. Cả hai đều không vượt quá trang cuối, và khi không có mục nào thì trang là 1. Với `item`, nếu người dùng đổi từ 10 sang 50 rồi quay lại 10, họ không phải lúc nào cũng trở về đúng trang ban đầu.

  | Adapter | Khi không đặt | Ví dụ: trang 5 của 95 mục, đổi từ 10 sang 20 mục một trang |
  |---|---|---|
  | Vue | `item` | Trang 3, trang chứa mục 41 |
  | React, Svelte, React Native, Flutter | `page` | Trang 5, bắt đầu từ mục 81 |
  | Blade | Trang 1 | Trang 1 |
  | Astro, HTML | Không có ô chọn kích thước | |

- **Vue.** Sau khi đổi kích thước, người dùng ở trang có chứa mục đầu tiên đang hiển thị trước đó. Chỉ riêng Vue mặc định làm như vậy.
- Khi kích thước trang thay đổi, mỗi package báo cho trang theo một cách. Bạn chỉ nên tải dữ liệu một lần, ở lời gọi cuối cùng được nêu dưới đây:
  - **Vue** phát `update:pageSize`, sau đó `update:modelValue` nếu trang đổi, rồi `showSizeChange` và cuối cùng là `change`. Chỉ nên tải dữ liệu trong `change`.
  - **React, Svelte và React Native** báo cả hai giá trị trong một lời gọi `onChange(page, pageSize)`.
  - **Flutter** gọi `onPageSizeChanged`, sau đó `onChanged` nếu trang đổi, cả hai đều trước lần build tiếp theo. Bạn hãy giữ trang và kích thước trong hai trường, rồi tải dữ liệu sau khi đã nhận cả hai. Trong Flutter, tùy chọn này là enum `IPaginationKeep`.
  - **Blade** gửi một request GET với kích thước mới mà không kèm số trang, nên kết quả là trang 1. Với `keep-on-resize`, request có thêm số trang do Alpine điền vào, còn khi không có JavaScript thì vẫn là trang 1.
  - Khi người dùng chọn lại đúng kích thước đang dùng, component không báo gì.
- `ITable` nhận `keepOnResize` trong object `pagination`, trừ Flutter vì bảng ở đó không có ô chọn kích thước.
- Trang hiện tại có `aria-current="page"`, và khi người dùng bấm vào chính trang này, component không phát event nào.
- Khi các nút trang không vừa trên một dòng, component chuyển sang dạng simple.
- Nút trước, các số trang và nút sau luôn nằm trên cùng một dòng. Nếu bên cạnh không đủ chỗ cho dòng tổng số, dòng này nằm riêng một hàng, còn ô chọn kích thước xuống dòng nguyên khối. Chỉ Vue đo chỗ trống như vậy và chuyển sang dạng simple ở chỗ hẹp, còn các package web khác xuống dòng theo từng mục.
- Chế độ `simple` hiện nút trước, một ô nhập số trang, "/ total" và nút sau. Người dùng gõ số trang rồi nhấn Enter để đến trang đó. Nếu trang không tồn tại, component chuyển đến trang gần nhất, còn nếu nội dung không phải là số thì bỏ qua.
- Khi số trang vượt quá trang cuối, component hiển thị trang cuối nhưng không phát event nào, và giá trị mà code của bạn đang giữ không đổi cho đến khi người dùng chuyển trang. Nếu server có lọc dữ liệu, server cũng nhận giá trị cũ đó. Vì vậy, hãy gửi trang 1 khi bộ lọc thay đổi, đồng thời giới hạn số trang của request ở trang cuối, vì địa chỉ mà người dùng đã lưu có thể trỏ tới một trang không còn tồn tại.

## Lớp expressive

Khi có `data-motion="expressive"`, một khung viền trượt đến trang hiện tại (`translate`, `duration-base`) thay cho viền riêng của trang đó. Khung này chỉ được render khi công tắc đang bật và hệ điều hành không yêu cầu giảm chuyển động. Chế độ `simple` không có hiệu ứng này.
