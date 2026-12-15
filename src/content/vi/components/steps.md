---
summary: "Hàng bước được đánh số, cho biết người dùng đang ở đâu trong một quy trình. Phân biệt rõ bước đã xong, bước hiện tại và bước sắp tới."
---
# Steps

Các bước xếp theo chiều ngang. Dữ liệu nằm trong `items`, với các trường `{ title, subTitle, description, status }`.

- `current` là chỉ số của bước đang thực hiện, đếm từ 0. Các bước trước nó đã xong và hiện dấu tích. Bước hiện tại có trạng thái theo `status` (mặc định là `process`). Các bước sau nó ở trạng thái chờ. `status` riêng của một item sẽ ghi đè quy tắc này.
- Bước hiện tại có `aria-current="step"`. Bước đã xong hoặc bị lỗi được trình đọc màn hình thông báo, nên màu sắc không bao giờ là cách duy nhất để báo trạng thái.
- `size="small"` dùng biểu tượng 24px. Kích thước còn lại là `default`.
- Khi các bước hẹp hơn 28rem (trên điện thoại, hoặc khi cỡ chữ lớn), chúng xếp chồng lên nhau: mỗi bước một hàng, đường nối chạy xuống từ biểu tượng.
- Các bước không phải là nút bấm. `onChange` và bước có thể nhấp không được hỗ trợ.

## Chế độ expressive

Component không có hiệu ứng expressive riêng.
