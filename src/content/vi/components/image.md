---
summary: "Ảnh giữ chỗ trước khi tải để trang không bị nhảy. Có placeholder, ảnh dự phòng khi lỗi và mức ưu tiên tải phù hợp."
reduced:
  - "biến mất ngay lập tức"
---
# Image

Dùng component này cho mọi ảnh trong nội dung. Việc duy nhất của nó là giữ cho trang không bị nhảy khi ảnh tải xong, bằng cách tạo sẵn khung đúng kích thước trước khi tệp ảnh về tới.

- **Bắt buộc có kích thước.** Truyền `width` và `height` (kích thước pixel gốc của tệp), hoặc một `ratio` như `16/9`. Thiếu cả hai thì component không giữ chỗ được, khi đó Vue cảnh báo trong môi trường phát triển, còn Blade báo lỗi `InvalidArgumentException`.
- **Bắt buộc có `alt`.** Với ảnh chỉ mang tính trang trí, dùng `alt=""`. Component không tự tạo văn bản thay thế.
- **`priority`** dành cho ảnh lớn nhất trên lần vẽ đầu tiên, thường là ảnh hero. Ảnh này được tải với `eager` và `fetchpriority="high"`, và không có placeholder. Nhờ vậy component không bao giờ ẩn hoặc làm chậm ảnh LCP (ảnh lớn nhất hiện ra đầu tiên). Các ảnh còn lại đều dùng `loading="lazy"` và `decoding="async"`. Không nên đặt `priority` cho quá một hoặc hai ảnh.
- `srcset` và `sizes` được giữ nguyên và chuyển thẳng cho thẻ `<img>`. `fit` nhận `cover` (mặc định) hoặc `contain`.
- **Placeholder** (không áp dụng cho ảnh có `priority`):
  - `skeleton` (mặc định) hiện một khối mờ nhẹ.
  - `blur` hiện ảnh rất nhỏ được truyền trong `blur` (một data URI khoảng 20px), kéo giãn phía sau ảnh chính.
  - `none` không hiện gì.

  Bản thân ảnh không bao giờ bị ẩn đi, nên ảnh hiện ngay khi được vẽ, dù trang có chạy JavaScript hay không. Với ảnh có vùng trong suốt, hãy dùng `placeholder="none"`.
- **Lỗi.** Khi tệp không tải được, slot `fallback` (hoặc chữ `fallback`, mặc định là `ispa.image.error`) sẽ hiện thay cho ảnh với cùng kích thước. Phần thay thế này là một hình ảnh có tên lấy từ `alt`. Khi `alt=""`, nó được ẩn khỏi công nghệ hỗ trợ và không có chữ mặc định. Ảnh nằm bên dưới chỉ bị làm cho vô hình chứ không bao giờ bị gỡ khỏi layout, và khi có `src` hoặc `srcset` mới, component bắt đầu lại từ trạng thái `loading`.
- `ratio` chỉ nhận dạng số (`16/9` hoặc `1.5`), còn `blur` chỉ nhận URI `data:image/` không chứa dấu nháy.

Ảnh đã tải xong trước khi script khởi chạy (trang render trên server) vẫn được nhận biết là đã tải.

## Lớp expressive

Khi `data-motion="expressive"`, placeholder mờ dần trong 200ms sau khi ảnh đã tải xong. Không bao giờ áp dụng cho ảnh có `priority`.
