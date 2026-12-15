---
summary: "Một thanh chia thành các phần có nhãn, cho biết đã dùng bao nhiêu trên một hạn mức. Có chú giải, và có dòng cảnh báo bằng lời khi sắp hoặc đã chạm giới hạn."
reduced:
  - "đứng yên, không có hiệu ứng"
---
# Usage meter

Lấy cảm hứng từ Lucian UX/UI Prompt #299 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#299

Dùng cho hạn mức của gói dịch vụ, như dung lượng, số tài khoản hoặc số email gửi mỗi tháng. Một thanh chứa các phần nằm cạnh nhau (ảnh, tài liệu, bản sao lưu). Chú giải nêu tên từng phần kèm giá trị. Dòng tiêu đề cho biết đã dùng bao nhiêu.

- `segments`: danh sách dạng `[{ label, value, color? }]`. `color` là một trong các giá trị `primary`, `info`, `success`, `warning`, `danger` và `neutral`. Đoạn không có màu sẽ theo trạng thái: primary, rồi warning, rồi danger. Giá trị không phải số dương được tính là 0.
- `max`: giới hạn. Mỗi đoạn rộng bằng phần của nó trong `max`. Nếu tổng các đoạn lớn hơn `max`, hoặc `max` bằng 0, thanh sẽ đầy. Khi đó độ rộng các đoạn tính theo tỉ lệ trên tổng, nên thanh không bao giờ vượt 100%.
- `unit`: đơn vị, viết sau các con số. Ví dụ: "12 GB trên 50 GB đã dùng". `locale` là thẻ BCP 47 dùng để định dạng số. Để trống thì thanh dùng ngôn ngữ của ứng dụng.
- `label`: tên của thanh đo, hiện ở bên trái dòng tiêu đề.
- Trạng thái được tính từ tổng. `normal` là bình thường. `warning` xuất hiện khi tổng đạt `warnAt`. `warnAt` là một tỉ lệ của `max`, từ 0 đến 1, mặc định là 0.8. `danger` xuất hiện khi chạm giới hạn. Khi ở trạng thái warning hoặc danger, thanh thêm một dòng có biểu tượng và chữ: "Almost at the limit" (Sắp chạm giới hạn) hoặc "Limit reached" (Đã chạm giới hạn). Nhờ vậy trạng thái không chỉ dựa vào màu.
- Thanh là một `role="meter"` có tên lấy từ label. Giá trị của nó là lượng đã dùng, tối đa bằng `max`. Văn bản giá trị gồm dòng "đã dùng" và chữ trạng thái. Chú giải nằm ngoài meter để trình đọc màn hình vẫn đọc được.

## Chế độ biểu cảm

Khi đặt `data-motion="expressive"`, các đoạn sẽ dài ra từ cạnh bắt đầu trong 500ms, ngay khi thanh xuất hiện lần đầu.
