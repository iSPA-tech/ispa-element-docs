---
summary: "Bảng so sánh các gói theo từng tính năng. Có công tắc chỉ hiện điểm khác biệt và bộ tính số chỗ (seat) tùy chọn."
keyboard:
  - "đến vùng cuộn, công tắc, ô nhập số chỗ và các nút của gói"
  - "Mũi tên trái, phải, lên và xuống: cuộn vùng đang có focus."
  - "bật hoặc tắt \"Show differences only\""
---
# Plan compare

Component này là một bảng HTML thật, mỗi gói một cột và mỗi tính năng một hàng. Hãy đặt bảng này bên dưới các thẻ giá, khi người mua cần xem mỗi gói bao gồm những gì.

- `plans`: `{ id, name, price, priceLabel?, period?, description?, highlight?, seatPrice?, ctaLabel?, ctaHref? }`. Khi `price: null`, component hiện `priceLabel` thay cho con số, ví dụ để ghi "Liên hệ". Gói có `highlight` sẽ có viền nổi và huy hiệu "Recommended". `id` là chuỗi hoặc số, còn `price` và `seatPrice` có thể là chuỗi số ("29.00"), đúng như cách API trả về. Giá tròn không có phần thập phân, mọi giá khác có hai chữ số thập phân. `ctaHref` có thể chạy mã (`javascript:`) bị loại bỏ, cùng với nút của nó.
- `features`: `{ id, label, group? }`, theo đúng thứ tự cần hiện. `group` thêm một hàng tiêu đề ở lần đầu nhóm đó xuất hiện. Nếu một tiêu đề không còn hàng nào hiện bên dưới, tiêu đề đó cũng bị ẩn.
- `values`: `values[featureId][planId]` có thể là `true` (dấu tích), `false` hoặc không có giá trị (dấu gạch), hoặc một chuỗi hay một số sẽ hiện dưới dạng văn bản. Dấu tích và dấu gạch đi kèm các chữ "Included" và "Not included" để trình đọc màn hình đọc được.
- `differencesOnly` ẩn các hàng mà mọi gói đều có cùng giá trị. Nhờ vậy những điểm khác biệt thật sự giữa các gói sẽ nổi bật. Khi không có JavaScript, mọi hàng đều hiện, vì việc ẩn hàng do component làm chứ không phải do server.
- `seats`: `null` ẩn bộ tính. Nếu đặt một con số, bộ tính sẽ hiện ô nhập số chỗ và một hàng tổng. Với mỗi gói, tổng là `price + seatPrice × seats`, định dạng theo `currency` và `locale` (mặc định là locale của ứng dụng). Gói không có `price` sẽ hiện `priceLabel`. Gói không có `seatPrice` không cộng thêm gì theo số chỗ. Số chỗ nhỏ hơn 1 sẽ được nâng lên 1.
- Khi đang tính số chỗ, phần đầu cột của gói hiện giá cho mỗi chỗ và hàng tổng cho biết tổng được tính cho bao nhiêu chỗ.
- Dưới breakpoint `sm`, khi script đã chạy, mỗi lần chỉ so sánh một gói, được chọn trong ô chọn "Plan".
- Bảng nằm trong một vùng có nhãn, tự cuộn ngang và có thể nhận focus. Nhờ vậy trên màn hình hẹp, cả trang không bị cuộn theo. Cột đầu tiên luôn hiện trong khung nhìn khi các gói được cuộn.
