---
summary: "Nút sao chép một giá trị, hoặc văn bản của phần tử khác, vào clipboard. Sau đó nút báo kết quả trong giây lát bằng dấu tích và một thông báo đọc được bằng giọng nói."
keyboard:
  - "Nhấn Enter hoặc Space để sao chép."
reduced:
  - "Biểu tượng đổi ngay lập tức."
---
# Copy button

Nút này dùng cho khóa API, liên kết chia sẻ, lệnh cài đặt và khối mã. Người dùng chỉ cần bấm một lần là nội dung đã nằm trong clipboard.

- `value` là văn bản cần sao chép. Hoặc bạn có thể dùng `target`, là một CSS selector. Khi đó, nội dung văn bản của phần tử khớp đầu tiên sẽ được sao chép. Cách này dùng cho khối mã đã có sẵn trên trang. Nếu truyền cả hai, `value` được ưu tiên.
- Sau khi sao chép, nhãn và biểu tượng hiển thị đổi thành `copiedLabel` ("Copied") và một dấu tích. Trạng thái này kéo dài trong `timeout` ms (mặc định là 2000), rồi nút trở lại như cũ. Nếu nhấn lần nữa trong khoảng thời gian đó, bộ đếm được đặt lại. Thay đổi này được thông báo qua một vùng `aria-live="polite"`, nên không chỉ có hiệu ứng trực quan.
- `variant` và `size` (mặc định là `sm`) giống với `button`, và chiều cao cũng vậy. Slot mặc định thay thế nhãn hiển thị. Nút chỉ có biểu tượng vẫn phải truyền `label`, và giá trị này là tên của nút mà trình đọc màn hình đọc lên.
- Event: `copy` kèm chuỗi đã sao chép. `error` khi trình duyệt từ chối hoặc không có gì để sao chép.
- Văn bản rỗng (không có `value` và `target` không khớp phần tử nào) là một lần sao chép thất bại, và clipboard được giữ nguyên.

Truy cập clipboard cần một secure context (HTTPS hoặc localhost). Nếu `navigator.clipboard` không có sẵn hoặc bị từ chối, nút sẽ thử cách cũ là `execCommand('copy')`. Khi cả hai cách đều thất bại, nút hiển thị `failedLabel` ("Copy failed, select the text") và biểu tượng đổi thành dấu chéo màu đỏ, kể cả khi slot mặc định thay thế nhãn. Nếu có `target`, nút sẽ chọn sẵn văn bản của phần tử đó, để người truy cập tự sao chép bằng tay. Khi không có `target`, một trường chỉ đọc chứa văn bản hiện ra, được focus và chọn sẵn, cho đến khi người truy cập rời khỏi trường.

## Lớp expressive

Với `data-motion="expressive"`, biểu tượng đổi kèm hiệu ứng thu phóng và mờ dần nhẹ (150ms).
