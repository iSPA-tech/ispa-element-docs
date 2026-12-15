---
summary: "Nhãn nhỏ cho một danh mục hoặc một trạng thái. Có màu định sẵn hoặc màu tùy chỉnh, và có thể kèm nút đóng."
keyboard:
  - "đóng tag bằng nút đóng của nó"
reduced:
  - "thay đổi ngay lập tức"
---
# Tag

Nhãn được vẽ bằng các token của element. Nó giữ khoảng cách 8px phía sau, và các trang vẫn dựa vào khoảng cách này.

## Màu sắc

- Tên trạng thái dùng các token trạng thái: `success`, `processing` (info), `warning`, `error` và `default`.
- Tên trong bảng màu cho nền nhạt với chữ có màu: `magenta`, `red`, `volcano`, `orange`, `gold`, `yellow`, `lime`, `green`, `cyan`, `blue`, `geekblue`, `purple`, `pink`.
- Mọi giá trị khác là một màu CSS (`#1e3a8a`, `rgb(...)`). Tag được tô bằng màu đó, còn chữ là đen hoặc trắng, tùy màu nào dễ đọc hơn trên nền đó. Giá trị không phải màu hex hoặc rgb thì chữ luôn màu trắng.
- Tên không xác định và không phải màu sẽ được render như `default`.

## Đóng

Khi bật `closable`, nút đóng phát `close` và tag biến mất. Gọi `preventDefault()` trên event để giữ tag lại, ví dụ khi một request đang chạy.

Dùng `i-badge` cho nhãn trạng thái có chấm. Dùng `i-tag` cho nhãn thông thường.

## Chế độ expressive

Không có hiệu ứng expressive riêng. Khi có `data-motion="expressive"`, màu của nút đóng chuyển đổi theo thời lượng ngắn hơn của preset.
