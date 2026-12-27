---
summary: "Panel liệt kê những việc cần người vận hành xử lý. Mỗi mục là một hàng, gồm số lượng, nhãn và liên kết đến nơi xử lý."
keyboard:
  - "Nhấn Tab để chuyển đến liên kết hành động của hàng tiếp theo."
  - "Nhấn Enter để mở liên kết hành động; trên nút \"Show N more\", nhấn Enter để hiện các hàng còn lại."
---
# Attention strip

Đây là thành phần nằm đầu tiên trên trang tổng quan. Khi không có hàng nào cần người vận hành xử lý, thành phần này không hiển thị gì.

## Mục (item)

```ts
{
  key: string            // stable id; also the translation key suffix for the label
  route: string | object // route name, or a route location object
  query?: object         // merged over the query of a route object
  count: number | true   // `true` is a yes/no condition, shown as "!"
  label?: string
  description?: string   // one line: what happens if this is left
  action?: string        // link text
  tone?: 'warning' | 'danger'
  primary?: boolean      // filled action link
}
```

## Các hàng được hiển thị

- Hàng có số lượng bằng 0 (hoặc `false`) sẽ bị bỏ qua.
- Hàng danger hiện trước. Sau đó đến các hàng có số lượng lớn hơn. Các hàng cùng mức ưu tiên giữ nguyên thứ tự ban đầu. Một cờ (flag) được tính là 1.
- Lúc đầu hiển thị tối đa `max` hàng; nút "Show N more" hiện các hàng còn lại. Con số ở phần đầu panel đếm tất cả các hàng.

## Chuỗi văn bản

Các chuỗi văn bản đi qua hàm `t(key, fallback)` của plugin.

| Key | Giá trị dự phòng tiếng Anh |
|---|---|
| `text.dashboard.attention.title` | Needs attention |
| `text.dashboard.attention.open` | Handle |
| `text.dashboard.attention.more` | Show {count} more |
| `text.dashboard.attention.<item.key>` | khóa của mục, viết thành chữ. Ví dụ `posts_pending` hiển thị là "Posts pending" |

`label` và `action` của mục được ưu tiên hơn `t`. Nhãn của mỗi hàng do module báo cáo hàng đó quản lý, nên ứng dụng cần cung cấp nhãn, dưới dạng `label` hoặc bản dịch.

## Liên kết

Quy tắc giống với button. Khi bật tùy chọn plugin `router: true` và đã cài vue-router, hành động sẽ là một `RouterLink`. Link này trỏ tới `{ name: route, query }`, hoặc tới đối tượng route với query đã được gộp. Nếu không, hành động là một thẻ anchor thường, và `href` là `route` khi `route` là một chuỗi không chạy mã (`javascript:`).

## Khả năng truy cập

Panel là một `section` được đặt tên theo tiêu đề. Các hàng tạo thành một danh sách. Chip số lượng được đọc trước nhãn, nên một hàng đọc lên như: "4, Posts awaiting review, Handle".
