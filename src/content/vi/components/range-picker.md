---
summary: "Cặp trường chọn ngày bắt đầu và ngày kết thúc từ cùng một lịch, hỗ trợ nhập tay, preset và giờ tùy chọn."
keyboard:
  - "Trong trường: mở panel và di chuyển vào đó, đến ngày đã chọn hoặc ngày khả dụng đầu tiên."
  - "Trong trường: xác nhận văn bản đã nhập, hoặc mở panel."
  - "Đóng panel, giữ nguyên giá trị và quay về trường."
  - "Đóng panel và rời khỏi trường."
  - "Di chuyển một ngày."
  - "Di chuyển một tuần."
  - "Di chuyển một tháng, hoặc một năm khi giữ Shift."
  - "Đến đầu tuần và cuối tuần."
  - "Chọn ngày đang được focus; không thể chọn ngày bị vô hiệu hóa."
reduced:
  - "Hiện ra ngay lập tức."
  - "Đổi ngay lập tức."
---
# Range picker

Là `a-range-picker` của ant-design. Nó dùng chung lịch với date picker, với những điểm khác sau.

- Giá trị là `[start, end]`, cùng các kiểu như date picker (dayjs, chuỗi kèm `valueFormat`, `Date`).
- Chọn ngày đầu tiên sẽ đặt ngày bắt đầu và chuyển sang ngày kết thúc; chọn ngày thứ hai sẽ xác nhận. Nếu ngày thứ hai nằm trước ngày thứ nhất, hai ngày được đổi chỗ, nên ngày bắt đầu không bao giờ sau ngày kết thúc.
- Các ngày nằm giữa ngày bắt đầu và ngày đang dưới con trỏ hoặc focus được hiển thị là khoảng đã chọn trong lúc ngày kết thúc còn đang mở.
- Chỉ một lịch được hiển thị, không phải hai lịch cạnh nhau: vừa với điện thoại, và các nút tháng và năm đưa tới bất kỳ tháng nào. `ranges` của ant-design trở thành `presets`.
- Mỗi trường đều có thể nhập tay; focus sang trường còn lại sẽ đổi đầu mà ngày tiếp theo đặt vào.
- Với `showTime`, khoảng được xác nhận bằng **OK** khi cả hai đầu đều đã có ngày và giờ.

## Expressive

Giống date picker.
