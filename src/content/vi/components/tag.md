---
summary: "Nhãn nhỏ cho một danh mục hoặc một trạng thái. Có màu định sẵn hoặc màu tùy chỉnh, và có thể kèm nút đóng."
keyboard:
  - "đóng tag bằng nút đóng của nó"
reduced:
  - "thay đổi ngay lập tức"
---
# Tag

Tag được vẽ bằng các token của Element và không có margin riêng, nên khoảng cách giữa các tag do khung chứa đặt bằng `gap`.

## Màu sắc

- Tên trạng thái dùng các token trạng thái: `success`, `processing` (info), `warning`, `error` và `default`.
- Tên trong bảng màu cho nền nhạt với chữ có màu: `magenta`, `red`, `volcano`, `orange`, `gold`, `yellow`, `lime`, `green`, `cyan`, `blue`, `geekblue`, `purple`, `pink`.
- Màu đặc viết dưới dạng `#rgb`, `#rrggbb` hoặc `rgb(r, g, b)` được dùng để tô tag, còn chữ là đen hoặc trắng, tùy màu nào dễ đọc hơn trên nền đó.
- `none` không có màu, dành cho class của trang: class đó đặt màu nền và màu chữ, cùng với viền nếu cần có viền.
- Mọi giá trị còn lại được render như `default`: tên không xác định, tên màu CSS (`tomato`), `hsl()`, `oklch()`, và màu có thành phần alpha, vì không biết được độ tương phản của chữ trên đó. Giá trị có thể đến từ dữ liệu và được đưa vào thuộc tính `style`, nên nó đi qua `cssColor` (core) trước.

## Đóng

Khi bật `closable`, nút đóng phát `close` và tag biến mất. Gọi `preventDefault()` trên event để giữ tag lại, ví dụ khi một request đang chạy. Khi nút đóng đang có focus, focus chuyển sang nút đóng của tag kế tiếp trong cùng phần tử cha, hoặc của tag trước đó, nên người dùng bàn phím không phải đi lại từ đầu trang.

Dùng `i-badge` cho nhãn trạng thái có chấm. Dùng `i-tag` cho nhãn thông thường.

## Lớp expressive

Không có hiệu ứng expressive riêng. Khi có `data-motion="expressive"`, màu của nút đóng chuyển đổi theo thời lượng ngắn hơn của preset.
