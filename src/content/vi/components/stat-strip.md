---
summary: "Một dải có viền gồm các ô thống kê ngăn cách bằng đường kẻ mảnh, dùng cho các trang tổng quan."
---
# Stat strip

Một lưới các ô `i-stat-tile` trong một khung chứa. Mỗi ô vẽ cạnh phải và cạnh dưới của nó; dải này cắt bỏ các cạnh ngoài cùng. Các tile bên trong bỏ viền và bo góc của riêng chúng.

## Số cột

`cols` là số cột ở breakpoint rộng nhất. Hãy đặt khớp với số tile để không có ô trống nào xuất hiện. Giá trị không hợp lệ hoạt động như 6.

| `cols` | Điện thoại | Từ `sm` | Từ `lg` | Từ `xl` |
|---|---|---|---|---|
| 2 | 2 | 2 | 2 | 2 |
| 3 | 1 | 3 | 3 | 3 |
| 4 | 2 | 2 | 4 | 4 |
| 5 | 2 | 3 | 3 | 5 |
| 6 | 2 | 3 | 3 | 6 |

Với bố cục hai cột trên điện thoại, tile cuối cùng nếu nằm lẻ sẽ trải dài cả hai cột.

Các ví dụ nằm cùng với stat tile: `stat-tile/strip`.
