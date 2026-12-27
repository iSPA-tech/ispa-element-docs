---
summary: "Danh sách dọc các bản ghi. Mỗi bản ghi được vẽ bằng một slot, và có đường kẻ giữa các mục."
---
# List

Slot `renderItem` được gọi một lần cho mỗi bản ghi trong `dataSource`, với `{ item, index }`. Slot này trả về một `i-list-item`.

- `loading` hiện ba hàng giữ chỗ có `aria-busy` và chữ ẩn `ispa.list.loading`.
- `split` (mặc định là true) vẽ đường kẻ giữa các mục. `itemLayout="vertical"` xếp nội dung và phần `extra` của mỗi mục theo chiều dọc.
- Khi không có bản ghi nào, danh sách hiện slot `empty`. Nếu không có slot này, danh sách hiện chữ "No data".
- Mọi thứ đặt trong slot mặc định được hiện sau các bản ghi. Nhờ vậy trang cũng có thể tự viết các phần tử `i-list-item` bằng tay.
- Chưa hỗ trợ: `header`, `footer`, `grid`, `loadMore`, `pagination`.

## Lớp expressive

Component này không có hiệu ứng expressive riêng.
