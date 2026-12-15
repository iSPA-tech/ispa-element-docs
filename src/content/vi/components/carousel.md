---
summary: "Dải slide ngang tự khớp vị trí khi cuộn, có mũi tên, chấm điều hướng và chế độ tự chạy tùy chọn luôn có thể tạm dừng."
keyboard:
  - "chuyển đến slide trước hoặc slide sau"
  - "chuyển đến slide đầu hoặc slide cuối"
  - "nhấn mũi tên, chấm điều hướng hoặc nút tạm dừng đang được focus"
reduced:
  - "nhảy ngay đến vị trí mới"
  - "đổi trạng thái ngay lập tức"
---
# Carousel

Dải slide được xây dựng trên scroll-snap gốc của trình duyệt, nên thao tác vuốt, trackpad và bàn phím đều dùng được, và các slide vẫn nằm trong trang để công cụ tìm kiếm đọc được. Hãy bọc mỗi slide trong một `carousel-item`.

- `perView`: số slide hiển thị cùng lúc. `1` chiếm toàn bộ chiều rộng; `2` là một nửa chiều rộng từ breakpoint small; `3` là một phần ba từ breakpoint large (một nửa ở khoảng giữa). Dưới breakpoint small chỉ hiển thị một slide.
- `modelValue` (slide đang hiển thị, tính từ 0) dùng được với `v-model`; `change` được phát kèm chỉ số mới.
- `loop` cho mũi tên và Home/End quay vòng ở hai đầu. `arrows` và `dots` ẩn các điều khiển tương ứng.
- `autoplay` mặc định tắt. Khi bật, nút tạm dừng luôn được hiển thị. Carousel dừng khi con trỏ hoặc focus nằm trong nó và khi thẻ trình duyệt bị ẩn, và không bao giờ tự chạy khi người dùng bật giảm chuyển động. `interval` tính bằng mili giây. Dải slide được thông báo ở mức lịch sự (polite) khi autoplay tắt và hoàn toàn không được thông báo khi autoplay đang chạy.
- `aspect` (ví dụ `16/9`) áp tỷ lệ đó cho mọi slide, để carousel không bị nhảy khi ảnh đang tải.
- Khi không có slide nào, hoặc chỉ có một slide, mũi tên, chấm điều hướng và nút tạm dừng không được vẽ.
- Bản thân dải slide nhận focus (Tab), và các phím Left, Right, Home và End chuyển giữa các slide. Mỗi slide là một nhóm có tên "Slide n of N". Các chấm điều hướng là button, và chấm hiện tại có `aria-current="true"`.

## Expressive

Với `data-motion="expressive"`, chấm hiện tại phóng to nhẹ theo hiệu ứng lò xo (150ms).
