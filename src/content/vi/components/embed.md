---
summary: "Video, bản đồ hoặc trang khác được nhúng trong một khung giữ nguyên kích thước. Video và bản đồ hiện một nút trước; trình phát hoặc bản đồ chỉ tải sau khi khách bấm nút. Ảnh poster nằm trên máy chủ khác thì tải trước đó, và Blade cũng tải sẵn ảnh của video YouTube từ Google, trừ khi trang đặt poster riêng hoặc tắt ảnh này."
keyboard:
  - "ở facade: tải khung và chuyển focus vào trong khung"
reduced:
  - "hiện ngay lập tức"
---
# Embed

Dùng để nhúng video YouTube hoặc Vimeo, bản đồ Google Maps, hoặc bất kỳ trang nào khác. Khi có facade, khung chỉ được tạo sau khi khách bấm nút. Trước đó, chỉ ảnh poster có thể đến từ bên thứ ba: ảnh trên máy chủ khác do trang đặt, hoặc ảnh của video YouTube mà Blade hiện theo mặc định. Không có facade thì khung kết nối đến máy chủ của nó mà không cần khách bấm.

- `src`: địa chỉ cần nhúng. Địa chỉ YouTube ở bất kỳ dạng nào (`watch?v=`, `youtu.be/`, `/live/`, `/shorts/`, `/embed/`) sẽ được đổi thành địa chỉ embed không dùng cookie. Địa chỉ trang Vimeo được đổi thành địa chỉ trình phát của Vimeo. Địa chỉ `google.com/maps/embed` được giữ nguyên. Mọi địa chỉ `https:` khác cũng được giữ nguyên. Địa chỉ dùng giao thức khác, hoặc chuỗi không phải là địa chỉ, sẽ không hiện gì cả. Blade còn từ chối địa chỉ có ký tự điều khiển, có khoảng trắng trong host hoặc có dấu gạch chéo ngược trước phần query, vì PHP đọc những địa chỉ này khác với trình duyệt.
- Khi `src` thay đổi, khung quay lại facade nếu có facade: trình phát hoặc trang của địa chỉ mới chỉ tải sau khi khách bấm. Mọi khung video, cả YouTube lẫn Vimeo, đều được phép tự phát.
- `title`: tên của khung. Mỗi khung đều có tên. Nếu trang không truyền `title`, tên mặc định là chuỗi `ispa.embed.video` với video, `ispa.embed.map` với bản đồ, và `ispa.embed.content` với các trang khác. Vue sẽ báo cảnh báo trong môi trường phát triển.
- `ratio`: `16/9` (mặc định), `4/3`, `1/1`, hoặc `auto`. Với `auto`, chiều cao lấy theo `height`, tính bằng pixel (mặc định 360). Cách này hợp với bản đồ.
- `facade` (mặc định bật cho video và bản đồ, tắt cho các trang khác): khung đầu tiên chỉ hiện ảnh `poster` và một nút. Tên nút lấy từ `ispa.embed.play`, `ispa.embed.show-map` hoặc `ispa.embed.show`, kèm tên khung. Khi khách bấm, khung thật thay vào đúng chỗ đó, focus chuyển vào khung, và với video thì trình phát tự chạy. Nút này là liên kết đến địa chỉ gốc, nên khi không có JavaScript, khách vẫn mở được nội dung.
- Không có facade thì khung được ghi ngay, kèm `loading="lazy"`.
- `poster`: địa chỉ ảnh. Khi không có, facade là một khung trung tính. `youtubePoster` hiện ảnh riêng của video YouTube thay cho khung đó (`i.ytimg.com`, một ảnh thường không có script hay cookie, nhưng vẫn là một request đến Google).
  Trong Blade, mặc định của bản phát hành thì khác: ảnh được hiển thị trừ khi trang chủ động tắt, bằng `:youtube-poster="false"` trên thẻ, hoặc cho mọi embed của cả trang web bằng thiết lập `ispa-element.embed.youtube_poster` = `false` (`config/ispa-element.php`). Thuộc tính trên thẻ được ưu tiên hơn thiết lập. Trong Vue, ảnh bị tắt trừ khi trang đặt `youtubePoster`, và Vue không có thiết lập chung cho cả trang web.
- Nút hiện biểu tượng play với video và biểu tượng mở với mọi trang khác.
- Khung luôn có `title`, `allowfullscreen` và `referrerpolicy="strict-origin-when-cross-origin"`.
- Với bản đồ có tham số `q` trong địa chỉ, component hiện thêm liên kết `ispa.embed.open-map` ngay dưới khung.

## Lớp expressive

Biểu tượng play phóng to nhẹ khi con trỏ nằm trên facade. Khi khách bật giảm chuyển động, biểu tượng không di chuyển.
