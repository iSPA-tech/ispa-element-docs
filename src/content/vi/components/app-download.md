---
summary: "Liên kết tới App Store và Google Play cho ứng dụng di động, dạng nút chữ thuần mà site có thể thay bằng huy hiệu (badge) của cửa hàng. Trên màn hình rộng có thêm mã QR tùy chọn."
keyboard:
  - { keys: [Tab], action: "chuyển từ liên kết này sang liên kết kia" }
  - { keys: [Enter], action: "mở trang của cửa hàng" }
---
# App download

Lấy cảm hứng từ Lucian UX/UI Prompt #393 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#393

Dùng cho site có ứng dụng di động: một chỗ chứa hai liên kết tới cửa hàng và một mã để quét từ máy tính.

- `ios` là địa chỉ trên App Store, `android` là địa chỉ trên Google Play. Nếu để trống, liên kết đó không được vẽ.
- `appName` dùng trong tên mà trình đọc màn hình đọc lên của liên kết. Ví dụ, một liên kết có tên "Download on the App Store, Sổ Tay Công Giáo". Nhóm được đặt tên theo chuỗi `ispa.app-download.label` ("Download {app}"). Nếu không có `appName`, nhóm dùng chuỗi `ispa.app-download.label-default` ("Download the app").
- Các liên kết không có logo của Apple hay Google. Mỗi liên kết là một nút chữ. Trang có thể đặt huy hiệu riêng vào slot `ios` hoặc `android`. Huy hiệu này thay chữ bên trong cùng liên kết, và chữ hoặc `alt` của ảnh huy hiệu sẽ đặt tên cho liên kết. Trong Blade, các slot có tên `ios-badge` và `android-badge`, vì `ios` và `android` là tên thuộc tính địa chỉ ở đó.
- Trước khi script chạy, cả hai liên kết có cùng một giao diện trung tính. Khi script đã đọc được nền tảng của người dùng, liên kết của nền tảng đó chuyển sang giao diện chính. Chỉ có màu sắc đổi. Thứ tự, kích thước và vị trí không đổi, nên không có gì bị nhảy. Nền tảng được lấy từ gợi ý về nền tảng của trình duyệt và user agent. Một iPad gửi user agent giống máy tính để bàn vẫn được nhận ra nhờ số điểm chạm.
- `qr` là địa chỉ được mã hóa trong mã QR. Khi có giá trị, một mã QR (120px, lấy từ `qr-code`) cùng chú thích `ispa.app-download.scan` hiện từ breakpoint `md` trở lên. Dưới mức đó, khối này bị ẩn chỉ bằng CSS, nên điện thoại không bao giờ vẽ một mã để quét chính nó.
- `size`: `sm` (liên kết cao 44px), `base` (cao 48px, mặc định) hoặc `lg` (cao 56px). Trên màn hình hẹp, các liên kết xếp chồng lên nhau.

## Lớp expressive

Không có lớp expressive. Chỉ có preset calm.
