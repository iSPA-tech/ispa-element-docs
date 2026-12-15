---
summary: "Thanh bốn đoạn và danh sách kiểm tra cho người dùng biết mật khẩu họ đang gõ mạnh đến đâu. Thanh không bao giờ chặn việc gửi form."
reduced:
  - "hiện ngay lập tức"
---
# Password strength

Lấy cảm hứng từ Lucian UX/UI Prompt #036 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#036

Đặt thanh này dưới ô nhập mật khẩu. Thanh chỉ cho người dùng biết mức độ mạnh yếu. Nó không khoá nút gửi và không từ chối giá trị nào. Máy chủ vẫn là bên áp dụng chính sách mật khẩu.

- `value`: mật khẩu cần đánh giá (Vue). Nếu dùng prop `for`, bạn truyền id của ô nhập thay thế. Khi đó thanh theo dõi những gì người dùng gõ vào ô đó. Trong Blade, cách này dùng Alpine và lắng nghe sự kiện `input`. Đặt `id` cho thanh, rồi trỏ `aria-describedby` của ô nhập về id đó.
- `minLength`: số ký tự tối thiểu cho quy tắc độ dài (mặc định là 8).
- `rules`: danh sách id các dòng cần hiện, lấy từ `length`, `lower`, `upper`, `number` và `symbol` (mặc định là cả năm). Mức độ luôn được tính theo đủ năm quy tắc, dù bạn chỉ hiện một vài dòng.
- Mức độ: khi giá trị trống, thanh không hiện mức nào và cả bốn đoạn đều rỗng. Khi có giá trị, mức bằng số quy tắc đã đạt trừ đi một, từ 1 (Weak) đến 4 (Strong). Nếu chưa đạt quy tắc độ dài thì mức không bao giờ vượt quá Weak. Các đoạn được tô đến mức đó, theo màu danger, warning, warning và success.
- Chữ mức độ nằm trong một vùng live có chế độ polite. Vùng này trống khi giá trị trống, nên trình đọc màn hình sẽ đọc lên khi mức thay đổi. Mỗi quy tắc có một biểu tượng và một chữ ẩn khỏi màn hình, là "met" (đạt) hoặc "not met" (chưa đạt). Màu không phải là tín hiệu duy nhất.
- Chữ cái được xét theo dạng hoa và dạng thường của chính nó, nên chữ có dấu tiếng Việt vẫn được tính là chữ cái. Giá trị chỉ có dấu cách sẽ không được tính là chữ cái, số hay ký hiệu.
