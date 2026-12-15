---
summary: "Nút sao chép một giá trị hoặc văn bản của phần tử khác vào clipboard, sau đó thông báo trong giây lát bằng dấu tích và một xác nhận bằng giọng đọc."
keyboard:
  - "Sao chép."
reduced:
  - "Đổi biểu tượng ngay lập tức."
---
# Copy button

Dùng cho khóa API, liên kết chia sẻ, lệnh cài đặt và khối mã: một lần nhấn là đưa văn bản vào clipboard.

- `value`: văn bản cần sao chép. Hoặc `target`: một CSS selector; nội dung văn bản của phần tử khớp đầu tiên sẽ được sao chép (dùng cho khối mã đã có sẵn trên trang). Khi có cả hai, `value` được ưu tiên.
- Nhãn và biểu tượng hiển thị chuyển sang `copiedLabel` ("Copied") và dấu tích trong `timeout` ms (mặc định 2000), rồi trở lại như cũ. Nhấn lần nữa trong thời gian đó sẽ đặt lại bộ đếm. Thay đổi này được thông báo qua một vùng `aria-live="polite"`, nên không chỉ có hiệu ứng trực quan.
- `variant` và `size` (mặc định `sm`) giống với `button`; chiều cao cũng vậy. Slot mặc định thay thế nhãn hiển thị (nút chỉ có biểu tượng vẫn phải truyền `label`, giá trị này trở thành tên truy cập của nút).
- Event: `copy` kèm chuỗi đã sao chép; `error` khi trình duyệt từ chối.

Truy cập clipboard cần secure context (HTTPS hoặc localhost). Khi `navigator.clipboard` không có hoặc bị từ chối, nút thử cách cũ là `execCommand('copy')`. Khi cả hai đều thất bại, nút hiển thị `failedLabel` ("Copy failed, select the text") và, nếu có `target`, chọn sẵn văn bản của phần tử đó để người dùng tự sao chép.

## Expressive

Khi có `data-motion="expressive"`, biểu tượng được đổi bằng hiệu ứng thu phóng và mờ dần nhẹ (150ms).
