---
summary: "Khung giữ chỗ khi danh sách hoặc panel chưa có nội dung. Gồm biểu tượng, tiêu đề, một đoạn giải thích ngắn và một hành động."
---
# Empty

Nội dung của khung cần nói rõ đang thiếu gì và người dùng có thể làm gì tiếp theo.

- `title`: tiêu đề, cho biết khi có dữ liệu thì nơi này sẽ chứa gì, hoặc báo rằng không có kết quả nào khớp. Nếu không đặt, component hiện chuỗi `ispa.empty.title` ("Nothing here yet").
- `description`: một câu giải thích vì sao đang trống, hoặc nên làm gì tiếp.
- slot `action`: một hành động chính, ví dụ "Add a post" hoặc "Clear filters". Nếu có nhiều hơn một hành động, người dùng sẽ khó biết nên bấm cái nào.
- `icon`: tên lấy từ registry icon. Icon mặc định `inbox-outline` được vẽ mà không cần đăng ký trong Vue, React, Svelte và Astro, và ứng dụng đăng ký một icon dưới tên đó sẽ dùng icon của riêng mình. Blade đọc icon này từ `config('ispa-element.icons')`, file cấu hình này đã có sẵn icon đó.

Icon chỉ để trang trí. Tiêu đề là một đoạn văn, không phải heading, vì trạng thái trống nằm trong một section đã có heading sẵn.

Với màn hình dùng lần đầu, hãy gọi đúng tên đối tượng ("No posts yet") và mời người dùng tạo mới. Với kết quả tìm kiếm trống, hãy nói rõ là không có gì khớp ("No posts match these filters") và mời xóa bộ lọc. Dùng "Nothing here yet" trong trường hợp này là không đúng.

## Lớp expressive

Khi `data-motion="expressive"`, trạng thái trống hiện dần và phóng to ra từ vị trí của nó (`animate-pop-in`, 240ms). Bản Blade cũng làm như vậy.
