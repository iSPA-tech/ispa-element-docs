---
summary: "Bảng so sánh các gói theo từng tính năng. Có công tắc chỉ hiện điểm khác biệt và bộ tính số chỗ (seat) tùy chọn."
keyboard:
  - "Tab: đến vùng cuộn, công tắc, ô nhập số chỗ và các nút của gói."
  - "Mũi tên trái, phải, lên và xuống: cuộn vùng đang có focus."
  - "Space: bật hoặc tắt \"Show differences only\"."
---
# Plan compare

Đây là một bảng thật: mỗi gói là một cột, mỗi tính năng là một hàng. Hãy đặt bảng này bên dưới các thẻ giá, khi người mua cần xem mỗi gói bao gồm những gì.

- `plans`: `{ id, name, price, priceLabel?, period?, description?, highlight?, seatPrice?, ctaLabel?, ctaHref? }`. Khi `price: null`, component hiện `priceLabel` thay cho con số, ví dụ để ghi "Liên hệ". Gói có `highlight` sẽ có viền nổi và huy hiệu "Recommended".
- `features`: `{ id, label, group? }`, theo đúng thứ tự cần hiện. `group` thêm một hàng tiêu đề ở lần đầu nhóm đó xuất hiện. Nếu một tiêu đề không còn hàng nào hiện bên dưới, tiêu đề đó cũng bị ẩn.
- `values`: `values[featureId][planId]` có thể là `true` (dấu tích), `false` hoặc không có giá trị (dấu gạch), hoặc một chuỗi sẽ hiện nguyên văn. Dấu tích và dấu gạch đi kèm các chữ "Included" và "Not included" để trình đọc màn hình đọc được.
- `differencesOnly` ẩn các hàng mà mọi gói đều có cùng giá trị. Nhờ vậy những điểm khác biệt thật sự giữa các gói sẽ nổi bật. Khi không có JavaScript, mọi hàng đều hiện. Việc ẩn hàng do component thực hiện, không phải do máy chủ.
- `seats`: `null` ẩn bộ tính. Nếu đặt một con số, bộ tính sẽ hiện ô nhập số chỗ và một hàng tổng. Với mỗi gói, tổng là `price + seatPrice × seats`, định dạng theo `currency` và `locale` (mặc định là locale của ứng dụng). Gói không có `price` sẽ hiện `priceLabel`. Gói không có `seatPrice` không cộng thêm gì theo số chỗ. Số chỗ nhỏ hơn 1 sẽ được nâng lên 1.
- Bảng nằm trong một vùng có nhãn, tự cuộn ngang và có thể nhận focus. Nhờ vậy trên màn hình hẹp, cả trang không bị cuộn theo. Cột đầu tiên luôn hiện trong khung nhìn khi các gói được cuộn.
