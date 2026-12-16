---
summary: "Mã QR cho một liên kết hoặc một đoạn chữ ngắn. Mã được vẽ bằng một đường SVG nên nét luôn sắc ở mọi kích cỡ. Có thể thêm biểu tượng ở giữa và nút tải về."
keyboard:
  - { keys: [Enter, Space], action: "nhấn nút Tải về" }
---
# QR code

Lấy cảm hứng từ Lucian UX/UI Prompt #478 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#478

Dùng khi khách cần mở một liên kết bằng điện thoại: vé, trang thanh toán qua điện thoại, thẻ Wi-Fi hoặc danh thiếp.

- `value` là bắt buộc. Giá trị được lưu theo UTF-8, nên chữ có dấu tiếng Việt quét lại vẫn đúng.
- `size`: cạnh của mã, tính bằng pixel, mặc định là 160. Mã là vector nên nét luôn sắc ở mọi kích cỡ.
- `ecc`: mức sửa lỗi, có thể là `L`, `M` (mặc định), `Q` hoặc `H`. Khi có `icon`, mức này bị ép thành `H`, vì biểu tượng che phần giữa của mã.
- `icon`: đường dẫn tới một ảnh, được vẽ ở giữa trên một ô vuông cùng màu nền bề mặt. Biểu tượng rộng tối đa 20% chiều rộng của mã.
- `label`: tên mà trình đọc màn hình đọc lên của ảnh. Nếu để trống, component dùng chuỗi `ispa.qr-code.label`.
- `download`: bật nút (chuỗi `ispa.qr-code.download`) để lưu mã thành tệp `qr-code.svg`. Tệp này không có biểu tượng ở giữa.
- `color`: `ink` (mặc định) hoặc `primary` cho các ô tối. Nền luôn là màu trắng, có vùng trống rộng bốn ô quanh mã, ở cả chế độ sáng lẫn tối. Điện thoại đọc mã có ô tối trên nền sáng tốt nhất.
- Mã là một `<svg role="img">` với một `<path>` và `shape-rendering="crispEdges"`. View Blade vẽ sẵn một ô trống đúng kích thước cuối cùng, rồi script vẽ mã vào đó, nên layout không bị đẩy. Trong `<noscript>`, giá trị được hiện dưới dạng chữ.
- Nếu giá trị quá dài để làm mã QR, component không báo lỗi ra ngoài. Thay vào đó, nó hiện một ô vuông có viền với chuỗi `ispa.qr-code.error`, và `data-state` là `error`.
