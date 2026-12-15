---
summary: "Hàng các bước được đánh số cho biết người dùng đang ở đâu trong một quy trình, phân biệt rõ bước đã xong, bước hiện tại và bước sắp tới."
---
# Steps

Là `a-steps` của ant-design, theo chiều ngang, với dữ liệu nằm trong `items`: `{ title, subTitle, description, status }`.

- `current` là chỉ số bước đang thực hiện, tính từ không. Các bước trước nó đã hoàn thành (dấu tích), bước hiện tại
  ở trạng thái `status` (mặc định `process`), các bước sau nó ở trạng thái chờ. `status` riêng của một item sẽ ghi đè lên quy tắc này.
- Bước hiện tại mang `aria-current="step"`. Bước đã hoàn thành hoặc bị lỗi sẽ được trình đọc màn hình thông báo, nên màu sắc
  không bao giờ đứng một mình.
- `size="small"` là biểu tượng 24px. `small` của ant-design là kích thước duy nhất còn lại.
- Khi các bước hẹp hơn 28rem (điện thoại, hoặc cỡ chữ lớn), chúng xếp chồng: mỗi bước một hàng, đường nối
  chạy xuống từ biểu tượng.
- Các bước không phải là nút bấm: `onChange` và các bước có thể nhấp không được hỗ trợ.

## Chế độ expressive

Không có hiệu ứng expressive riêng.
