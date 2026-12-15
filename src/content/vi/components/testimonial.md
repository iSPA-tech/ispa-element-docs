---
summary: "Một lời nhận xét của khách hàng kèm người đã nói, có thể có ảnh và điểm đánh giá bằng sao, cùng dữ liệu có cấu trúc Review tùy chọn."
---
# Testimonial

Thẻ dành cho một lời nhận xét của khách hàng. Nó là một `figure` chứa `blockquote` và `figcaption`, nên lời nhận xét, tên và vai trò là văn bản thật mà công cụ tìm kiếm và trình đọc màn hình đọc được.

- `quote`: nội dung lời nhận xét. Slot mặc định thay thế nó khi lời nhận xét cần markup.
- `author` và `role`: người đã nói, ví dụ "Linh Tran" và "Head of operations, Acme".
- `avatar`: URL của ảnh, được vẽ bằng `image` dưới dạng một hình tròn trang trí (tên bên cạnh đã cho biết đó là ai).
- `rating`: từ 0 đến 5, cho phép nửa bước. Điểm được vẽ bằng các ngôi sao chỉ đọc; ở giá trị 0 thì không vẽ gì.
- `jsonLd`: thêm dữ liệu có cấu trúc `Review`. Dữ liệu chỉ được ghi khi `jsonLd` bật **và** `itemReviewed` được đặt (`{ name, type }`, `type` mặc định là `Organization`) **và** `rating` lớn hơn 0, vì Google cần cả ba; thiếu bất kỳ điều kiện nào thì không ghi gì. Đừng đánh dấu một lời nhận xét mà người truy cập không nhìn thấy trên trang.

Bố cục xếp chồng và bố cục tường là các công thức ở cấp trang: đặt nhiều testimonial vào một lưới, hoặc vào trong một `carousel`.

## Hiệu ứng expressive

Không có hiệu ứng expressive riêng.
