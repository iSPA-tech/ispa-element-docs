---
summary: "Vòng xoay báo đang tải, hiển thị riêng lẻ hoặc phủ lên một khối nội dung đang được tải."
reduced:
  - "vòng xoay đứng yên"
  - "đổi ngay lập tức"
---
# Spin

Vòng xoay báo trạng thái đang tải.

- Dùng riêng: một vòng xoay, kèm `tip` bên dưới nếu có.
- Bao quanh nội dung (slot mặc định): khi `spinning`, nội dung bị làm mờ và không thể thao tác (`inert`), còn vòng xoay nằm ở giữa. Khi `spinning` là false, chỉ nội dung được hiển thị.
- `indicator` (một VNode, hoặc slot `indicator`) thay thế vòng xoay.

Trình đọc màn hình được thông báo "Loading" (chuỗi `ispa.spin.loading`, hoặc `tip`) một lần, ở mức lịch sự. Khi giảm chuyển động, vòng xoay không quay.
