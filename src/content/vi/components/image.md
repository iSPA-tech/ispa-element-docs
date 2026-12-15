---
summary: "Một bức ảnh giữ chỗ trước khi tải để trang không bị nhảy, có placeholder, ảnh dự phòng khi lỗi và mức ưu tiên tải phù hợp."
reduced:
  - "biến mất ngay lập tức"
---
# Image

Dùng cho mọi ảnh nội dung. Nhiệm vụ duy nhất của nó là làm cho layout shift không thể xảy ra: khung ảnh có kích thước trước khi
tệp ảnh được tải về.

- **Bắt buộc có kích thước.** Cung cấp `width` và `height` (kích thước pixel gốc của tệp), hoặc một `ratio` như `16/9`. Nếu thiếu
  cả hai, component không thể giữ chỗ: Vue cảnh báo trong môi trường phát triển, còn Blade ném
  `InvalidArgumentException`.
- **Bắt buộc có `alt`.** Dùng `alt=""` cho ảnh thuần trang trí. Component không bao giờ tự bịa ra văn bản.
- **`priority`** dành cho ảnh là phần tử lớn nhất ở lần vẽ đầu tiên (ảnh hero). Ảnh được tải `eager` với
  `fetchpriority="high"` và không có placeholder, nên component không bao giờ có thể ẩn hay làm chậm ứng viên LCP. Mọi
  ảnh khác đều là `loading="lazy"` với `decoding="async"`. Không đặt `priority` cho quá một hoặc hai ảnh.
- `srcset` và `sizes` được truyền qua nguyên vẹn. `fit` là `cover` (mặc định) hoặc `contain`.
- **Placeholder** (không áp dụng cho `priority`): `skeleton` (mặc định) là một khối mờ nhẹ, `blur` hiển thị ảnh nhỏ xíu được cung cấp trong
  `blur` (một data URI khoảng 20px) được kéo giãn phía sau ảnh, `none` không hiển thị gì. Bản thân ảnh không bao giờ
  bị làm ẩn, nên nó hiện ngay khi được vẽ, dù có JavaScript hay không. Với ảnh có vùng trong suốt,
  hãy dùng `placeholder="none"`.
- **Lỗi**: khi tệp tải thất bại, slot `fallback` (hoặc văn bản `fallback`, chuỗi mặc định `ispa.image.error`) thế chỗ,
  với cùng kích thước.

Ảnh đã tải xong trước khi script khởi chạy (trang render phía máy chủ) được phát hiện và tính là đã tải.

## Chế độ expressive

Với `data-motion="expressive"`, placeholder mờ dần trong 200ms khi ảnh đã tải xong. Không bao giờ áp dụng cho `priority`.
