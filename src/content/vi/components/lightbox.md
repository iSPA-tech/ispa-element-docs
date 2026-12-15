---
summary: "Lưới ảnh thu nhỏ, bấm vào sẽ mở ảnh đầy đủ trong một dialog với nút trước và sau, bộ đếm, chú thích, thao tác vuốt và phóng to."
keyboard:
  - "mở ảnh thu nhỏ đang được focus"
  - "ảnh trước hoặc ảnh sau, quay vòng ở hai đầu"
  - "bật hoặc tắt phóng to"
  - "đóng và trả focus về ảnh thu nhỏ"
reduced:
  - "hiện ra ngay lập tức"
  - "đổi ảnh ngay lập tức"
  - "nhảy thẳng đến mức phóng to"
---
# Lightbox

Một thư viện ảnh. Mỗi ảnh thu nhỏ là một liên kết thật đến ảnh đầy đủ, nên công cụ tìm kiếm thấy được các ảnh, và người truy cập không bật JavaScript vẫn xem được ảnh.

- `items`: `{ src, thumb?, alt, caption?, width?, height? }`. `thumb` là một tệp nhỏ hơn dùng cho lưới; `width` và `height` giữ chỗ cho ảnh thu nhỏ. `alt` là văn bản bắt buộc.
- `columns` là 2, 3 hoặc 4 (hai cột trên điện thoại). `ratio` là tỷ lệ khung của mọi ảnh thu nhỏ, mặc định `4/3`.
- `modelValue` là chỉ số của ảnh đang mở, hoặc `null` khi đóng (`v-model` dùng được).
- Dialog là một `<dialog>` gốc: trang phía sau bị vô hiệu hóa (inert), Escape đóng dialog và focus quay lại ảnh thu nhỏ đã mở nó. Tệp ảnh đầy đủ chỉ được tải khi mở; ảnh thu nhỏ được tải lười (lazy).
- Phím Trái và Phải (hoặc thao tác vuốt) đổi ảnh và quay vòng ở hai đầu. Bấm vào ảnh, hoặc nhấn `+` và `-`, sẽ bật hoặc tắt phóng to (2x), và ảnh đi theo con trỏ khi đang phóng to.
- Dialog được đặt tên theo chú thích của ảnh hiện tại, hoặc văn bản alt của ảnh. Bộ đếm hiển thị "2 trên 6".

## Expressive

Với `data-motion="expressive"`, dialog mờ dần hiện ra và phóng lên từ 96% trong 200ms, còn ảnh mờ dần chuyển giữa các ảnh trong 150ms.
