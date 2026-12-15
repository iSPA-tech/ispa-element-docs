---
summary: "Hàng sao hiển thị một điểm số, hoặc cho phép người dùng chấm điểm, theo bước nguyên hoặc nửa sao."
keyboard:
  - "tăng một sao, hoặc nửa sao khi có allowHalf"
  - "giảm một sao, hoặc nửa sao khi có allowHalf"
  - "không có sao nào, tất cả các sao"
reduced:
  - "đổi ngay lập tức"
---
# Rate

Đây là `a-rate` của ant-design. Các ngôi sao có kích thước bằng chữ xung quanh (`class="text-base"` đặt kích thước, giống ant-design), cách nhau 8px.

- `v-model` giữ điểm số. Với `allowHalf`, một ngôi sao có thể được chọn nửa (con trỏ ở nửa trái của sao, hoặc dùng phím mũi tên).
- Chọn lại đúng điểm số đang có sẽ xóa nó về 0 khi `allowClear` là true.
- Con trỏ xem trước điểm số ngay dưới nó và phát `hoverChange` (điểm số đang xem trước, hoặc `undefined` khi con trỏ rời đi).
- Người chấm điểm thao tác với một slider: phím mũi tên đổi giá trị theo từng bước. `disabled` chỉ hiển thị điểm số: lúc đó component là một hình ảnh có nhãn "3.5 of 5 stars" và không nhận focus.

## Hiệu ứng expressive

Các ngôi sao phóng to nhẹ dưới con trỏ khi bật công tắc expressive; không bật thì không có gì thay đổi.
