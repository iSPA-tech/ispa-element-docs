---
summary: "Vòng xoay báo đang tải. Hiện riêng lẻ, hoặc phủ lên một khối nội dung đang tải."
reduced:
  - "vòng xoay đứng yên"
  - "đổi ngay lập tức"
---
# Spin

Vòng xoay cho biết nội dung đang tải.

- Dùng riêng: hiện một vòng xoay. Nếu có `tip`, nội dung này hiện bên dưới vòng xoay.
- Bao quanh nội dung (slot mặc định): khi `spinning` là true, nội dung bị làm mờ và không thể tương tác (`inert`), còn vòng xoay nằm giữa. Khi `spinning` là false, chỉ hiện nội dung. Trong Vue, phần tử đang có focus sẽ nhận lại focus khi tải xong, trừ khi người dùng đã chuyển sang chỗ khác.
- `indicator` (một VNode, hoặc slot `indicator`) thay thế vòng xoay mặc định.

Trình đọc màn hình đọc "Loading" (chuỗi `ispa.spin.loading`, hoặc nội dung của `tip`) một lần, ở chế độ polite. Khi giảm chuyển động, vòng xoay không quay.

## Flutter

Khi phủ lên nội dung, vòng xoay có `tip` nằm trên một bề mặt nhỏ riêng, để vẫn đọc được `tip` khi bên dưới là chữ.
