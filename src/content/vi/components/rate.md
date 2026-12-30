---
summary: "Hàng sao hiển thị một điểm số, hoặc cho phép người dùng chấm điểm theo bước nguyên hoặc nửa sao."
keyboard:
  - "Mũi tên phải hoặc lên: tăng một sao. Khi có allowHalf, tăng nửa sao."
  - "Mũi tên trái hoặc xuống: giảm một sao. Khi có allowHalf, giảm nửa sao."
  - "không có sao nào, hoặc tất cả các sao"
reduced:
  - "đổi ngay lập tức"
---
# Rate

Các ngôi sao có kích thước bằng chữ xung quanh (`class="text-base"` đặt kích thước), cách nhau 8px.

- `v-model` giữ điểm số. Khi có `allowHalf`, có thể chọn nửa sao: đặt con trỏ vào nửa trái của sao, hoặc dùng phím mũi tên.
- Chọn lại đúng điểm số đang có sẽ xóa về 0, khi `allowClear` là true.
- Trong form, điểm 0 được gửi là `0` ở React và Blade. Svelte, Astro và HTML dùng một radio cho mỗi ngôi sao, nên điểm 0 không gửi gì: thiếu tên trong dữ liệu nghĩa là 0.
- Con trỏ xem trước điểm số ngay dưới nó, và phát `hoverChange`. Giá trị của event là điểm số đang xem trước, hoặc `undefined` khi con trỏ rời đi.
- Với bàn phím và trình đọc màn hình, component hoạt động như một slider. Phím mũi tên đổi điểm theo từng bước. Khi `disabled`, component chỉ hiện điểm số. Lúc này nó là một hình ảnh có nhãn "3.5 of 5 stars" và không nhận focus.

## Lớp expressive

Khi bật công tắc expressive, các ngôi sao phóng to nhẹ dưới con trỏ. Nếu không bật thì không có gì thay đổi.
