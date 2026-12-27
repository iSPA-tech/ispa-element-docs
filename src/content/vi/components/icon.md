---
summary: "Icon SVG một path, lấy theo tên trong registry icon hoặc vẽ từ một path thô."
---
# Icon

Component render một `svg` có một path và class `cms-icon`. Icon có màu theo màu chữ hiện tại.

## Cách xác định path

1. Nếu có `path`, component dùng path đó trước. Đây là path SVG thô, vẽ trên khung view box 24 x 24.
2. Nếu không có `path`, component tra `icon` trong registry được truyền khi cài plugin: `app.use(IspaElement, { icons })`. Gói không đi kèm sẵn bảng icon nào.
3. Nếu tên không có trong registry, component dùng mục `reload-alert` khi ứng dụng đã đăng ký mục đó. Nếu không có mục dự phòng, không có gì được render. Ở bản development, component cảnh báo một lần cho mỗi tên không tồn tại. Bản production không render gì cho tên không tồn tại.
4. Nếu `icon` rỗng và cũng không có `path`, component không render gì.

## Kích thước

`size` đặt chiều rộng và chiều cao, tính bằng pixel. Bạn cũng có thể truyền một độ dài CSS dạng chuỗi. Mặc định là 24.

## Khả năng truy cập

Icon chỉ để trang trí và được ẩn khỏi công nghệ hỗ trợ (`aria-hidden`). Hãy đặt cho control bao quanh nó một nhãn hiển thị, hoặc một `aria-label`. Khi không có chữ nào bên cạnh icon nói lên ý nghĩa của nó, hãy đặt `label`: khi đó thẻ `svg` có `role="img"` và mang tên đó.
