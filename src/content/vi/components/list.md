---
summary: "Danh sách dọc các bản ghi, mỗi bản ghi được vẽ bằng một slot, có đường kẻ giữa các mục."
---
# List

Là `a-list` của ant-design. Slot `renderItem` được gọi một lần cho mỗi bản ghi trong `dataSource` với `{ item, index }`, và trả về một `i-list-item`.

- `split` (mặc định true) vẽ đường kẻ giữa các mục. `itemLayout="vertical"` xếp chồng nội dung và phần `extra` của mỗi mục.
- Khi không có bản ghi, danh sách hiển thị slot `empty`, hoặc "No data".
- Mọi thứ đặt trong slot mặc định được hiển thị sau các bản ghi, nên trang cũng có thể tự viết các phần tử `i-list-item` bằng tay.
- Không được hỗ trợ: `header`, `footer`, `grid`, `loading`, `loadMore`, `pagination`: codemod sẽ báo các trường hợp này.

## Expressive

Không có hiệu ứng expressive riêng.
