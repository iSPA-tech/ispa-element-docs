---
summary: "Các số trang kèm nút trước và sau. Có thể thêm bộ chọn kích thước trang và dòng hiển thị tổng số."
keyboard:
  - "di chuyển giữa các nút trang"
  - "đến trang đang có focus, hoặc nhảy năm trang (ba trang khi dùng showLessItems)"
  - "Enter ở chế độ simple: đến trang đã nhập."
---
# Pagination

`v-model` (`v-model:current`) giữ trang hiện tại, bắt đầu từ 1. `v-model:page-size` giữ kích thước trang.

```vue
<i-pagination v-model="page" v-model:page-size="perPage" :total="total" show-size-changer size="small" @change="load" />
```

`change(page, pageSize)` được phát khi trang hoặc kích thước trang thay đổi. `showSizeChange(current, size)` được phát khi kích thước trang thay đổi. `size="small"` đổi thành `xs` (mục cao 24px). Mặc định là `base` (mục cao 32px).

Trên thiết bị cảm ứng (`pointer: coarse`), các nút `xs` và mũi tên chuyển trang cao 32px, và bộ chọn kích thước trang cùng ô nhập trang của `simple` cũng cao như vậy. Khi dùng chuột, chúng vẫn cao 24px.

Bộ chọn kích thước trang hiện khi `showSizeChanger` là true. Nó cũng hiện khi bạn không truyền prop này và `total` lớn hơn 50. Bộ chọn là một `i-select` với `pageSizeOptions` và các nhãn "N / page". Nếu kích thước trang hiện tại không có trong danh sách, nó sẽ được thêm vào. `showTotal(total, [from, to])` trả về dòng văn bản hiển thị trước các số trang.

`showQuickJumper` chưa được hỗ trợ, vì chưa có trang nào dùng đến.

## Danh sách trang

Khi có tối đa bảy trang, tất cả đều được hiện (tối đa năm trang khi dùng `showLessItems`). Khi nhiều hơn, danh sách giữ lại trang đầu, trang cuối, trang hiện tại và hai trang ở mỗi bên (một trang khi dùng `showLessItems`). Giữa các phần có nút "..." để nhảy năm trang (ba trang khi dùng `showLessItems`). Ví dụ với 20 trang: ở trang 1 hiện `1 2 3 4 5 ... 20`, ở trang 6 hiện `1 ... 4 5 6 7 8 ... 20`, ở trang 20 hiện `1 ... 16 17 18 19 20`.

## Hành vi

- `keepOnResize` quyết định điều gì được giữ sau khi đổi kích thước trang: `item` là mục đầu tiên đang hiển thị, `page` là số trang nếu trang đó còn tồn tại. Cả hai đều không vượt quá trang cuối, và khi không có mục nào thì trang là 1. Với `item`, đổi từ 10 sang 50 rồi quay lại 10 không phải lúc nào cũng trở về đúng trang ban đầu.

  | Adapter | Khi không đặt | Ví dụ: trang 5 của 95 mục, đổi từ 10 sang 20 mục một trang |
  |---|---|---|
  | Vue | `item` | Trang 3, trang chứa mục 41 |
  | React, Svelte, React Native, Flutter | `page` | Trang 5, bắt đầu từ mục 81 |
  | Blade | Trang 1 | Trang 1 |
  | Astro, HTML | Không có bộ chọn kích thước | |

- **Vue.** Kích thước trang mới giữ lại mục đầu tiên đang hiển thị: trang mới là trang chứa mục đó. Đây là mặc định riêng của Vue.
- Những gì được báo khi đổi kích thước. Chỉ tải dữ liệu một lần, từ lời gọi cuối cùng trong danh sách:
  - **Vue** phát `update:pageSize`, sau đó `update:modelValue` nếu trang đổi, rồi `showSizeChange`, rồi `change`. Chỉ `change` được dùng để tải dữ liệu.
  - **React, Svelte và React Native** báo cả hai trong một lời gọi `onChange(page, pageSize)`.
  - **Flutter** gọi `onPageSizeChanged`, sau đó `onChanged` nếu trang đổi, cả hai trước lần build tiếp theo. Hãy giữ trang và kích thước ở hai trường rồi tải sau khi có cả hai. Trong Flutter, tùy chọn này là enum `IPaginationKeep`.
  - **Blade** gửi một request GET với kích thước mới. Trang không được gửi kèm, tức là trang 1. Với `keep-on-resize`, trang cũng được gửi và do Alpine điền vào; không có JavaScript thì là trang 1.
  - Chọn lại kích thước đang dùng thì không báo gì.
- `ITable` nhận `keepOnResize` trong object `pagination`, trừ Flutter vì table ở đó không có bộ chọn kích thước.
- Bấm vào trang hiện tại không phát event nào. Trang hiện tại có `aria-current="page"`.
- Khi các nút trang không vừa trên một dòng, dạng simple được vẽ.
- Nút trước, các trang và nút sau nằm trên cùng một dòng. Khi dòng tổng số không vừa bên cạnh, nó chiếm một dòng riêng, và bộ chọn kích thước được xuống dòng nguyên khối. Việc đo này và dạng simple cho chỗ hẹp có trong Vue; các web adapter khác xuống dòng theo từng mục.
- Chế độ `simple` hiện nút trước, một ô nhập số trang, "/ total" và nút sau. Nhấn Enter trong ô nhập để đến trang đã nhập; số trang không tồn tại sẽ đưa đến trang gần nhất, còn văn bản không phải là số thì bị bỏ.
- Trang vượt quá trang cuối sẽ hiển thị trang cuối. Component không phát event nào cho việc này: giá trị do trang giữ không đổi cho đến khi người đọc chuyển trang. Máy chủ có lọc dữ liệu cũng nhận giá trị cũ đó, nên hãy gửi trang 1 khi bộ lọc thay đổi, và giới hạn số trang của request ở trang cuối: địa chỉ mà người đọc lưu lại có thể trỏ tới một trang không còn tồn tại.

## Lớp expressive

Khi có `data-motion="expressive"`, một vòng tròn trượt đến trang hiện tại (`translate`, `duration-base`) và thay cho vòng riêng của từng trang. Chỉ báo này chỉ hiện khi công tắc đang bật và hệ điều hành không yêu cầu giảm chuyển động. Nó không dùng ở chế độ `simple`.
