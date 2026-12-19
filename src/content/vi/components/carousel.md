---
summary: "Dải slide nằm ngang, tự khớp vị trí khi cuộn. Có mũi tên, chấm điều hướng và chế độ tự chạy tùy chọn. Chế độ tự chạy luôn có thể tạm dừng."
keyboard:
  - "Chuyển đến slide trước hoặc slide sau."
  - "Chuyển đến slide đầu hoặc slide cuối."
  - "Nhấn Enter hoặc Space để bấm mũi tên, chấm điều hướng hoặc nút tạm dừng đang được focus."
reduced:
  - "Nhảy ngay đến vị trí mới."
  - "Đổi trạng thái ngay lập tức."
---
# Carousel

Dải slide được xây dựng trên scroll-snap gốc của trình duyệt. Nhờ vậy, thao tác vuốt, trackpad và bàn phím đều dùng được. Các slide vẫn nằm trong trang, nên công cụ tìm kiếm vẫn đọc được. Hãy bọc mỗi slide trong một `carousel-item`.

- `perView`: số slide hiển thị cùng lúc. `1` chiếm toàn bộ chiều rộng. `2` chiếm nửa chiều rộng từ breakpoint small. `3` chiếm một phần ba từ breakpoint large, và nửa chiều rộng ở khoảng giữa hai breakpoint. Dưới breakpoint small, chỉ hiển thị một slide.
- `modelValue` là slide đang hiển thị, đánh số từ 0. Thuộc tính này dùng được với `v-model`. `change` được phát kèm chỉ số mới.
- `loop` cho mũi tên, Home và End quay vòng ở hai đầu. `arrows` và `dots` ẩn các điều khiển tương ứng.
- `autoplay` mặc định là tắt. Khi bật, nút tạm dừng luôn hiển thị. Carousel dừng khi con trỏ hoặc focus nằm bên trong, và khi thẻ trình duyệt bị ẩn. Carousel không bao giờ tự chạy khi người dùng bật chế độ giảm chuyển động. Nếu người dùng bật chế độ này khi trang đang mở, carousel dừng ở slide hiện tại và chỉ chạy tiếp khi họ tắt cài đặt. `interval` tính bằng mili giây. Khi autoplay tắt, dải slide được thông báo ở mức polite. Khi autoplay đang chạy, dải slide không được thông báo.
- `aspect` (ví dụ `16/9`) áp dụng tỷ lệ đó cho mọi slide. Nhờ vậy carousel không bị nhảy khi ảnh đang tải.
- Khi không có slide nào, hoặc chỉ có một slide, component không vẽ mũi tên, chấm điều hướng hay nút tạm dừng.
- Bản thân dải slide nhận focus bằng Tab. Các phím Left, Right, Home và End chuyển giữa các slide. Mỗi slide là một nhóm có tên "Slide n of N". Các chấm điều hướng là button. Chấm của slide hiện tại có `aria-current="true"`.

## Hiệu ứng expressive

Với `data-motion="expressive"`, chấm của slide hiện tại phóng to nhẹ theo hiệu ứng lò xo (150ms).
