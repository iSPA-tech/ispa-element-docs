---
summary: "Bảng so sánh các gói theo từng tính năng, có công tắc \"chỉ hiện điểm khác biệt\" và bộ tính số chỗ (seat) tùy chọn."
keyboard:
  - "đến vùng cuộn, công tắc, ô nhập số chỗ và các nút của gói"
  - "cuộn vùng đang được focus"
  - "bật hoặc tắt \"Show differences only\""
---
# Plan compare

Một bảng thật: mỗi gói một cột, mỗi tính năng một hàng. Dùng bảng này bên dưới các thẻ giá, khi người mua cần xem mỗi gói gồm những gì.

- `plans`: `{ id, name, price, priceLabel?, period?, description?, highlight?, seatPrice?, ctaLabel?, ctaHref? }`. `price: null` hiển thị `priceLabel` thay cho con số (dùng cho "Liên hệ"). Gói được `highlight` có viền nổi và huy hiệu "Recommended".
- `features`: `{ id, label, group? }`, theo đúng thứ tự cần hiển thị. `group` thêm một hàng tiêu đề ở lần đầu nhóm xuất hiện, và tiêu đề không còn hàng nào hiển thị bên dưới sẽ bị ẩn.
- `values`: `values[featureId][planId]` là `true` (dấu tích), `false` hoặc thiếu (dấu gạch), hoặc một chuỗi hiển thị như văn bản. Dấu tích và dấu gạch kèm các chữ "Included" và "Not included" cho trình đọc màn hình.
- `differencesOnly` ẩn các hàng mà mọi gói có cùng giá trị, để những điểm khác biệt thật sự giữa các gói nổi bật lên. Khi không có JavaScript, mọi hàng đều hiển thị. Việc ẩn do component thực hiện, không phải do máy chủ.
- `seats`: `null` ẩn bộ tính. Một con số sẽ hiển thị ô nhập số chỗ và hàng tổng: `price + seatPrice × seats` cho từng gói, định dạng theo `currency` và `locale` (mặc định: locale của ứng dụng). Gói không có `price` hiển thị `priceLabel`; gói không có `seatPrice` không cộng thêm gì cho số chỗ. Số chỗ nhỏ hơn 1 được nâng lên 1.
- Bảng nằm trong một vùng có nhãn, tự cuộn ngang và nhận được focus, nên màn hình hẹp không bao giờ làm cả trang cuộn. Cột đầu tiên luôn nằm trong tầm nhìn khi các gói cuộn.
