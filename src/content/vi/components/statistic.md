---
summary: "Một con số kèm tiêu đề, được định dạng theo locale, có thể thêm tiền tố và hậu tố."
reduced:
  - "hiển thị ngay giá trị cuối cùng"
---
# Statistic

Là `a-statistic` của ant-design. Với một chỉ số trên dashboard có xu hướng, đồng hồ đo hoặc liên kết, hãy dùng `i-stat-tile`.

- Một `value` dạng số được định dạng theo locale của plugin; `precision` cố định số chữ số thập phân. Giá trị
  không phải số được hiển thị nguyên trạng.
- Khi giá trị thay đổi, nó đếm đến giá trị mới (`i-count`), không bao giờ ở lần render đầu tiên, và không đếm khi giảm
  chuyển động.
- `prefix` và `suffix` là văn bản đặt cạnh giá trị; mỗi cái có một slot cho biểu tượng hoặc markup.
- `valueStyle` là một đối tượng style cho giá trị, giống ant-design.

## Chế độ expressive

Với `data-motion="expressive"`, con số đứng ở không và đếm lên một lần, trong 600ms, khi lần đầu cuộn vào vùng nhìn thấy (IntersectionObserver). Nó không bao giờ đếm lại ở những lần thấy sau, và không bao giờ đếm khi giảm chuyển động hoặc khi không bật công tắc. Trong lúc đếm, các chữ số trên màn hình bị ẩn khỏi công nghệ hỗ trợ và giá trị cuối cùng được đọc từ một bản sao ẩn về mặt hình ảnh.
