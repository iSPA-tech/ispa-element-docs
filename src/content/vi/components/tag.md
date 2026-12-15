---
summary: "Nhãn nhỏ cho một danh mục hoặc một trạng thái, có màu định sẵn hoặc màu tùy chỉnh, kèm nút đóng tùy chọn."
keyboard:
  - "đóng tag bằng nút đóng của nó"
reduced:
  - "thay đổi ngay lập tức"
---
# Tag

Là `a-tag` của ant-design, dựa trên các token của element. Nó giữ khoảng cách 8px phía sau mà các trang vẫn dựa vào.

## Màu sắc

- Tên trạng thái dùng các token trạng thái: `success`, `processing` (info), `warning`, `error`, `default`.
- Tên trong bảng màu cho nền nhạt với chữ có màu: `magenta`, `red`, `volcano`, `orange`, `gold`, `yellow`,
  `lime`, `green`, `cyan`, `blue`, `geekblue`, `purple`, `pink`.
- Mọi giá trị khác là một màu CSS (`#1e3a8a`, `rgb(...)`): tag được tô bằng màu đó, và chữ màu đen hoặc
  trắng, tùy màu nào dễ đọc hơn trên nền đó. Giá trị không phải màu hex hoặc rgb thì chữ màu trắng.
- Một tên không xác định và không phải màu sẽ được render như `default`.

## Đóng

Với `closable`, nút đóng phát `close` và tag biến mất. Gọi `preventDefault()` trên sự kiện để
giữ nó lại, ví dụ trong lúc một request đang chạy.

Dùng `i-badge` cho nhãn trạng thái có chấm; dùng `i-tag` ở những chỗ trang quản trị từng dùng `a-tag`.

## Chế độ expressive

Không có hiệu ứng expressive riêng: hiệu ứng chuyển màu của nút đóng theo các thời lượng preset ngắn hơn khi có `data-motion="expressive"`.
