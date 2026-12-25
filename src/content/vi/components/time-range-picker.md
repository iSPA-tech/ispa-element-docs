---
summary: "Cặp trường chọn giờ bắt đầu và giờ kết thúc trong ngày, dùng các cột của time picker."
keyboard:
  - "trong trường: mở panel và di chuyển vào đó, đến ngày đã chọn hoặc ngày khả dụng đầu tiên"
  - "trong trường: xác nhận văn bản đã nhập, hoặc mở panel"
  - "đóng panel, giữ nguyên giá trị và quay về trường"
  - "trong trường: đóng panel và đi tiếp. Trong panel: đến điểm dừng kế tiếp hoặc trước đó (từng cột, OK); đi quá điểm dừng cuối hoặc đầu thì panel đóng và focus đi tiếp từ trường"
  - "trong một cột: di chuyển đến tùy chọn trước hoặc sau"
  - "di chuyển đến cột trước hoặc sau"
  - "chọn tùy chọn đang được focus"
reduced:
  - "hiện ra ngay lập tức"
---
# Time range picker

Đây là time picker được dùng hai lần.

- Giá trị là `[start, end]`, với các kiểu giống như time picker.
- **OK** xác nhận giờ bắt đầu và chuyển sang giờ kết thúc. **OK** ở giờ kết thúc sẽ xác nhận cả cặp. Khi dùng bàn phím, **OK** ở giờ bắt đầu chuyển focus sang các cột của giờ kết thúc. Nếu giờ kết thúc nằm trước giờ bắt đầu, hai giờ sẽ được đổi chỗ.
- Có thể gõ tay vào từng trường. Văn bản được đọc khi nhấn Enter và khi rời khỏi trường, kể cả lúc panel đang mở. Một đầu được gõ khi đầu kia còn thiếu sẽ nằm lại trong trường của nó và chưa phải là giá trị: không có event nào được phát và không có gì được gửi đi cho đến khi biết đầu còn lại. Escape không xác nhận văn bản.

## Lớp expressive

Giống time picker.
