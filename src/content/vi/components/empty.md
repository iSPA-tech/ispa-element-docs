---
summary: "Phần giữ chỗ cho danh sách hoặc panel không có nội dung, gồm biểu tượng, tiêu đề, một đoạn giải thích ngắn và một hành động."
---
# Empty

Hãy cho biết còn thiếu gì và người dùng có thể làm gì.

- `title`: nơi này chứa gì khi không trống, hoặc không có kết quả nào khớp. Nếu không đặt, chuỗi `ispa.empty.title` ("Nothing here yet") sẽ được hiển thị.
- `description`: một câu giải thích vì sao trống hoặc nên làm gì tiếp theo.
- slot `action`: một hành động chính, chẳng hạn "Add a post" hoặc "Clear filters". Nhiều hơn một hành động sẽ làm phân tán sự chú ý.
- `icon`: tên lấy từ registry biểu tượng. Ứng dụng phải đăng ký biểu tượng mặc định, `inbox-outline`.

Biểu tượng chỉ để trang trí. Tiêu đề là một đoạn văn, không phải heading: trạng thái trống nằm trong một section vốn đã có heading.

Với màn hình dùng lần đầu, hãy gọi tên đối tượng ("No posts yet") và đề nghị tạo mới. Với kết quả tìm kiếm trống, hãy nói rõ điều đó ("No posts match these filters") và đề nghị xóa bộ lọc; "Nothing here yet" sẽ không phù hợp trong trường hợp này.

## Expressive

Với `data-motion="expressive"`, trạng thái trống hiện dần và phóng to vào vị trí (`animate-pop-in`, 240ms). Bản Blade tương ứng làm giống vậy.
