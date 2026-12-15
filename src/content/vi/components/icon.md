---
summary: "Icon SVG một đường path, được tra theo tên trong registry icon hoặc vẽ từ một path thô."
---
# Icon

Render `SvgIcon` từ `@jamescoyle/vue-icon` (một peer tùy chọn, bắt buộc khi dùng component này) với type `mdi` và class `cms-icon`. Icon lấy màu chữ hiện tại.

## Xác định path

1. `path` được ưu tiên khi có đặt: một path SVG thô cho view box 24 x 24.
2. Nếu không, `icon` được tra trong registry truyền vào plugin: `app.use(IspaElement, { icons })`. Gói không đi kèm bảng icon nào.
3. Tên không tồn tại sẽ quay về mục `reload-alert` của registry nếu ứng dụng đã đăng ký mục này. Nếu không đăng ký mục dự phòng, không có gì được render. Bản build development sẽ cảnh báo một lần cho mỗi tên không tồn tại.
4. `icon` rỗng và không có `path` thì không render gì.

## Kích thước

`size` đặt chiều rộng và chiều cao tính bằng pixel, hoặc một độ dài CSS bất kỳ dưới dạng chuỗi. Mặc định là 24.

## Khả năng truy cập

Icon chỉ mang tính trang trí và không có tên riêng. Hãy đặt cho điều khiển bao quanh nó một nhãn hiển thị hoặc `aria-label`. Các attribute như `aria-hidden` được chuyển xuống `svg`.
