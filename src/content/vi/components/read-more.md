---
summary: "Một đoạn văn bị cắt còn một số dòng, kèm một nút để hiện phần còn lại và thu lại."
keyboard:
  - { keys: [Enter, Space], action: "hiện phần còn lại của văn bản, hoặc thu lại" }
reduced: []
---
# Read more

Lấy cảm hứng từ Lucian UX/UI Prompt #235 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#235

Dùng cho mô tả, đánh giá hoặc tiểu sử có thể dài. Đặt văn bản thuần vào slot mặc định.

- `lines`: số dòng hiện khi đang thu gọn (mặc định là 3). Việc cắt dùng `line-clamp`, nên cuối đoạn có dấu ba chấm.
- `moreLabel` và `lessLabel`: chữ trên nút. Nếu để trống, component dùng chuỗi `ispa.read-more.more` và `ispa.read-more.less`.
- Nút chỉ xuất hiện khi văn bản bị cắt. Nếu văn bản vừa với `lines`, không có nút và không có gì thay đổi. Component đo lại khi khung đổi kích thước và khi font web tải xong. Nhờ vậy, khi đổi kích thước cửa sổ hoặc font tải chậm, nút được thêm hoặc bỏ mà không cần tải lại trang.
- Nút có `aria-expanded` và `aria-controls` trỏ tới văn bản. Khi bấm, focus vẫn nằm trên nút.
- Máy chủ ghi sẵn phần văn bản đã cắt, với hàng chứa nút đã có sẵn nhưng nút đang ẩn. Hàng giữ nguyên chiều cao cho tới khi script đo xong, nên nút xuất hiện mà không đẩy đoạn văn bên dưới xuống. Nếu không có JavaScript, view Blade hiện toàn bộ văn bản, vì khi đó không có nút để mở.
- Chiều cao thay đổi ngay, không có hiệu ứng.
- Không đặt liên kết hay nút bấm trong văn bản. Khi văn bản đang bị cắt, liên kết nằm ở dòng bị ẩn vẫn nằm trong thứ tự Tab.
