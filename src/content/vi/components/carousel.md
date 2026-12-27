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
- Mũi tên chỉ nằm đè lên slide khi mọi slide đều là ảnh không có chữ; nếu không, chúng nằm cùng hàng với các chấm bên dưới dải slide. Chấm hiện tại vừa rộng hơn vừa được tô màu.
- `autoplay` mặc định là tắt. Khi bật, nút tạm dừng luôn hiển thị. Carousel dừng khi con trỏ hoặc focus nằm bên trong (không tính trên nút tạm dừng), và khi thẻ trình duyệt bị ẩn. Carousel không bao giờ tự chạy khi người dùng bật chế độ giảm chuyển động. Nếu chế độ này được bật sau khi carousel đã chạy, slide hiện tại được giữ nguyên cho đến khi người dùng tắt cài đặt. `interval` tính bằng mili giây, tối thiểu là 500. Khi người truy cập đã bấm tạm dừng, carousel vẫn tạm dừng dù các slide hoặc các prop này thay đổi.
- Mỗi lần đổi slide, trình đọc màn hình đọc "Slide n of N" từ một dòng ẩn (vùng live `polite`), trừ khi autoplay đang chạy. Nút tạm dừng đổi tên giữa "Pause autoplay" và "Start autoplay"; nút này không có `aria-pressed`.
- Dải slide chỉ di chuyển đến những vị trí mà slide ở đó có thể đứng đầu khung nhìn (có `slides - perView + 1` vị trí như vậy): mỗi vị trí có một chấm, Next, End và `loop` quay vòng ở vị trí cuối cùng, và `modelValue` lớn hơn được đưa về vị trí này. Trong lúc đang di chuyển, các slide lướt qua không được báo lại; thao tác vuốt, lăn chuột hoặc nhấn lên dải slide giành quyền điều khiển ngay.
- Slide do `modelValue` chỉ định ở lần vẽ đầu tiên được hiện ngay và không phát event.
- `aspect` (ví dụ `16/9`) áp dụng tỷ lệ đó cho mọi slide. Nhờ vậy carousel không bị nhảy khi ảnh đang tải.
- Khi không có slide nào, hoặc chỉ có một slide, component không vẽ mũi tên, chấm điều hướng hay nút tạm dừng.
- Bản thân dải slide nhận focus bằng Tab. Khi dải slide đang giữ focus, các phím Left, Right, Home và End chuyển giữa các slide; khi bấm bên trong một slide, các phím này vẫn thuộc về điều khiển đang nhận chúng. Mỗi slide là một nhóm có tên "Slide n of N". Các chấm điều hướng là button. Chấm của slide hiện tại có `aria-current="true"`.

## Lớp expressive

Với `data-motion="expressive"`, chấm của slide hiện tại phóng to nhẹ theo hiệu ứng lò xo (150ms).
