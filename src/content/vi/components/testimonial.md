---
summary: "Một lời nhận xét của khách hàng kèm người nói, có thể có ảnh và điểm đánh giá bằng sao. Có thể thêm dữ liệu có cấu trúc Review."
---
# Testimonial

Thẻ dành cho một lời nhận xét của khách hàng. Đây là một `figure` chứa `blockquote` và `figcaption`. Nhờ vậy, lời nhận xét, tên và vai trò đều là văn bản thật, và công cụ tìm kiếm cũng như trình đọc màn hình đọc được.

- `quote`: nội dung lời nhận xét. Slot mặc định thay thế nó khi lời nhận xét cần có markup.
- `author` và `role`: người đã nói, ví dụ "Linh Tran" và "Head of operations, Acme".
- `avatar`: URL của ảnh. Ảnh được vẽ bằng `image` dưới dạng hình tròn trang trí. Tên bên cạnh đã cho biết đó là ai.
- `rating`: từ 0 đến 5, cho phép nửa bước. Điểm được vẽ bằng các ngôi sao chỉ đọc. Khi bằng 0 thì không vẽ gì. Điểm số được in bên cạnh các ngôi sao với một chữ số thập phân.
- `jsonLd`: thêm dữ liệu có cấu trúc `Review`. Dữ liệu chỉ được ghi khi `jsonLd` bật, `itemReviewed` được đặt (`{ name, type }`, `type` mặc định là `Organization`) và `rating` lớn hơn 0. Google cần cả ba điều kiện này. Thiếu bất kỳ điều kiện nào thì không ghi gì. Đừng đánh dấu một lời nhận xét mà người truy cập không nhìn thấy trên trang.

Bố cục xếp chồng và bố cục tường là các công thức ở cấp trang. Bạn có thể đặt nhiều testimonial vào một lưới, hoặc đặt bên trong một `carousel`.

## Lớp expressive

Không có hiệu ứng expressive riêng.
