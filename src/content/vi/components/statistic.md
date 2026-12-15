---
summary: "Một con số kèm tiêu đề, định dạng theo locale. Có thể thêm tiền tố và hậu tố."
reduced:
  - "hiển thị ngay giá trị cuối cùng"
---
# Statistic

Hiển thị một chỉ số. Nếu chỉ số đó nằm trên dashboard và cần thêm xu hướng, đồng hồ đo hoặc liên kết, hãy dùng `i-stat-tile`.

- `value` là số thì được định dạng theo locale của plugin. `precision` cố định số chữ số thập phân. Giá trị không phải số được hiện nguyên văn.
- Khi giá trị thay đổi, con số đếm đến giá trị mới (`i-count`). Lần render đầu tiên không đếm, và khi giảm chuyển động cũng không đếm.
- `prefix` và `suffix` là văn bản đặt cạnh giá trị. Mỗi cái có một slot để đặt biểu tượng hoặc markup.
- `valueStyle` là object style áp lên giá trị.

## Chế độ expressive

Khi có `data-motion="expressive"`, con số bắt đầu từ 0 và đếm lên một lần trong 600ms, lúc nó lần đầu cuộn vào vùng nhìn thấy (IntersectionObserver). Những lần thấy sau nó không đếm lại. Nó cũng không bao giờ đếm khi giảm chuyển động hoặc khi không bật công tắc. Trong lúc đếm, các chữ số trên màn hình bị ẩn với trình đọc màn hình, còn giá trị cuối cùng được đọc từ một bản sao ẩn về mặt hình ảnh.
