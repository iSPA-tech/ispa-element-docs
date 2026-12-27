---
summary: "Lưới ảnh thu nhỏ. Bấm vào một ảnh sẽ mở ảnh đầy đủ trong dialog, có nút trước và sau, bộ đếm, chú thích, vuốt và phóng to."
keyboard:
  - "mở ảnh thu nhỏ đang có focus"
  - "Mũi tên trái và phải: chuyển sang ảnh trước hoặc sau. Đến cuối thì quay vòng về đầu."
  - "+ và -: bật hoặc tắt phóng to."
  - "đóng dialog và trả focus về ảnh thu nhỏ"
reduced:
  - "hiện ra ngay lập tức"
  - "đổi ảnh ngay lập tức"
  - "nhảy thẳng đến mức phóng to"
---
# Lightbox

Thư viện ảnh. Mỗi ảnh thu nhỏ là một liên kết thật, trỏ đến ảnh đầy đủ. Nhờ vậy công cụ tìm kiếm đọc được các ảnh, và người truy cập không bật JavaScript vẫn xem được ảnh. Cú bấm kèm Ctrl, Cmd, Shift hoặc Alt được để cho liên kết xử lý. `src` không được phép dùng làm liên kết (`javascript:`, `vbscript:`, `data:`) cho ra ảnh thu nhỏ không có `href`, trừ ảnh `data:image/` thì vẫn giữ: nếu không có `href`, bàn phím không đi tới được ảnh thu nhỏ, và trình duyệt không bao giờ mở địa chỉ loại này thành một trang.

- `items`: mỗi mục có dạng `{ src, thumb?, alt, caption?, width?, height? }`. `thumb` là tệp nhỏ hơn, dùng cho lưới ảnh. `width` và `height` giữ chỗ cho ảnh thu nhỏ. `alt` là văn bản bắt buộc.
- `columns` nhận 2, 3 hoặc 4. Trên điện thoại lưới luôn có 2 cột. `ratio` quyết định tỷ lệ khung của mọi ảnh thu nhỏ, mặc định là `4/3`.
- `modelValue` là chỉ số của ảnh đang mở, hoặc `null` khi đã đóng. Bạn có thể dùng `v-model`.
- Dialog là thẻ `<dialog>` gốc của trình duyệt. Khi dialog mở, nội dung phía sau bị vô hiệu hóa (inert). Nhấn Escape để đóng, và focus quay lại ảnh thu nhỏ đã mở nó. Khi lightbox được mở từ bên trong một modal, Escape chỉ đóng lightbox. Tệp ảnh đầy đủ chỉ được tải khi dialog mở. Ảnh thu nhỏ được tải lười (lazy).
- Phím Trái và Phải, hoặc thao tác vuốt, đổi sang ảnh trước hoặc sau. Đến cuối danh sách thì quay vòng về đầu. Bấm vào ảnh, hoặc nhấn `+` và `-`, để bật hoặc tắt phóng to (gấp đôi). Khi đang phóng to, ảnh đi theo con trỏ; trên màn hình cảm ứng, thao tác kéo sẽ di chuyển ảnh.
- Ảnh đang tải hiện một vòng loading; ảnh bị lỗi hiện `ispa.lightbox.error`. Bộ đếm và chú thích là một vùng live ở chế độ polite.
- Dialog được đặt tên theo chú thích của ảnh đang xem, hoặc theo văn bản alt nếu ảnh không có chú thích. Bộ đếm hiện dạng "2 trên 6".

## Flutter

Nút chuyển sang ảnh trước và ảnh sau hiện từ chiều rộng 600px. Trên điện thoại, người dùng vuốt bằng ngón tay; trình đọc màn hình tìm thấy "Next image" và "Previous image" trong số các thao tác của ảnh.

## Lớp expressive

Khi `data-motion="expressive"`, dialog mờ dần hiện ra và phóng lớn từ 96%, trong 200ms. Ảnh chuyển sang tấm khác bằng cách mờ dần, trong 150ms.
