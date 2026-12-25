---
summary: "Nút mở bảng chia sẻ của thiết bị. Nếu thiết bị không có bảng này, nút mở một menu gồm các liên kết chia sẻ và mục sao chép liên kết."
keyboard:
  - { keys: [Enter, Space], action: "trên nút: mở bảng chia sẻ, hoặc mở và đóng menu" }
  - { keys: [ArrowDown, ArrowUp], action: "trong menu: chuyển tới mục kế tiếp hoặc mục trước đó" }
  - { keys: [Home, End], action: "trong menu: chuyển tới mục đầu tiên hoặc mục cuối cùng" }
  - { keys: [Escape], action: "đóng menu và đưa focus về nút" }
reduced:
  - "hiện ngay lập tức"
---
# Share button

Lấy cảm hứng từ Lucian UX/UI Prompt #254 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#254

Dùng cho trang bài viết, trang sản phẩm hoặc trang sự kiện. Các liên kết chia sẻ là liên kết thường, trỏ tới địa chỉ chia sẻ công khai của từng dịch vụ. Component không tải script, SDK hay mã theo dõi nào của dịch vụ.

- `url`: trang cần chia sẻ. Nếu để trống, component dùng trang hiện tại: `location.href` trong Vue, `url()->current()` trong Blade.
- `title`: nội dung đi kèm, ví dụ nội dung bài đăng trên X hoặc tiêu đề của email.
- `targets`: các dịch vụ, theo thứ tự: `facebook`, `x`, `linkedin`, `email`. Component không có Zalo. Zalo cần script riêng và một app id để chia sẻ, còn địa chỉ chia sẻ thông thường của Zalo chỉ dẫn tới trang chủ.
- `label`: tên của nút. Nếu để trống, component dùng chuỗi `ispa.share-button.label`.
- `native` (mặc định bật): khi trình duyệt có Web Share API trên trang an toàn, nút mở bảng chia sẻ của thiết bị. Nếu khách đóng bảng (`AbortError`), không có lỗi và không mở menu. Nếu trình duyệt từ chối, menu sẽ mở.
- Khi không có Web Share API (ví dụ Firefox trên máy tính, hoặc trang chạy trên `http:`), nút mở menu. Mỗi dịch vụ có một liên kết, mở ở tab mới với `rel="noopener noreferrer"`. Nếu bật `copy` (mặc định bật), menu có thêm mục sao chép liên kết, được xây dựng trên `copy-button`. Liên kết email mở chương trình thư ngay trong tab hiện tại.
- Menu là phần tử `<details>` trong HTML từ máy chủ, nên các liên kết vẫn chạy khi không có JavaScript. Khi có script, menu còn đóng khi nhấn Escape (focus quay về nút), khi nhấn ra ngoài, khi focus rời khỏi menu và sau khi khách chọn một liên kết (focus quay về nút). Sau khi sao chép, menu vẫn mở để khách thấy dòng thông báo đã sao chép liên kết.
- Phím mũi tên di chuyển giữa các mục. Tab cũng hoạt động. Liên kết là liên kết thường nên không có role menu để trình đọc màn hình thông báo.
- Menu mở ngay dưới nút, bắt đầu từ mép đầu theo chiều đọc. Menu không bao giờ rộng hơn màn hình trừ 32px. Nếu menu sẽ tràn ra ngoài cạnh cửa sổ, nó mở từ mép cuối (`data-side="end"`).

## Chuyển động

Menu hiện dần. Với chế độ giảm chuyển động, menu hiện ngay lập tức.
