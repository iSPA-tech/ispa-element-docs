---
summary: "Panel liệt kê những việc cần người vận hành xử lý, mỗi mục một hàng gồm số lượng, nhãn và liên kết đến nơi xử lý."
keyboard:
  - "chuyển đến liên kết hành động của hàng kế tiếp"
  - "mở liên kết hành động"
---
# Attention strip

Đây là thành phần đầu tiên trên trang tổng quan. Nếu không có hàng nào cần người vận hành xử lý thì nó không hiển thị gì.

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

## Những hàng được hiển thị

- Hàng có số lượng bằng 0 (hoặc `false`) bị bỏ qua.
- Hàng danger đứng trước, sau đó đến hàng có số lượng cao hơn; các hàng cùng mức ưu tiên giữ nguyên thứ tự. Một cờ (flag) tính là một.
- Tối đa `max` hàng được hiển thị. Con số ở phần đầu panel là số hàng đang hiển thị.

## Chuỗi văn bản

Các chuỗi văn bản đi qua `t(key, fallback)` của plugin.

| Key | Giá trị dự phòng tiếng Anh |
|---|---|
| `text.dashboard.attention.title` | Needs attention |
| `text.dashboard.attention.open` | Handle |
| `text.dashboard.attention.<item.key>` | khóa của mục viết thành lời, ví dụ `posts_pending` cho ra "Posts pending" |

`label` và `action` riêng của mục được ưu tiên hơn `t`. Nhãn của hàng thuộc về module báo cáo hàng đó, nên ứng dụng cung cấp chúng, dưới dạng `label` hoặc bản dịch.

## Liên kết

Quy tắc giống như button. Khi bật tùy chọn plugin `router: true` và đã cài vue-router, hành động là một `RouterLink` trỏ đến `{ name: route, query }`, hoặc đến đối tượng route với query đã được gộp. Nếu không, đó là một thẻ anchor thông thường, có `href` là `route` khi `route` là chuỗi.

## Khả năng truy cập

Panel là một `section` được đặt tên bằng tiêu đề của nó. Các hàng tạo thành một danh sách. Chip số lượng được đọc trước nhãn, nên một hàng được đọc là "4, Posts awaiting review, Handle".
