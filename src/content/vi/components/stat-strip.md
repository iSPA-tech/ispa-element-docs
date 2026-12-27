---
summary: "Dải có viền gồm các ô thống kê, ngăn cách bằng đường kẻ mảnh. Dùng cho các trang tổng quan."
---
# Stat strip

Lưới các ô `i-stat-tile` nằm trong một khung chứa. Mỗi ô vẽ cạnh phải và cạnh dưới của nó. Dải sẽ cắt bỏ các cạnh ngoài cùng. Các tile bên trong bỏ viền và bo góc riêng của chúng.

## Số cột

`cols` là số cột tối đa ở breakpoint rộng nhất. Khi có ít tile hơn, số cột bằng số tile (ít nhất là hai), nên không có ô trống nào hiện ra. Giá trị không hợp lệ sẽ hoạt động như 6.

| `cols` | Điện thoại | Từ `sm` | Từ `lg` | Từ `xl` |
|---|---|---|---|---|
| 2 | 2 | 2 | 2 | 2 |
| 3 | 1 | 3 | 3 | 3 |
| 4 | 2 | 2 | 4 | 4 |
| 5 | 2 | 3 | 3 | 5 |
| 6 | 2 | 3 | 3 | 6 |

Với bố cục hai cột trên điện thoại, tile cuối cùng nếu bị lẻ sẽ trải dài cả hai cột.

Các ví dụ nằm cùng với stat tile: `stat-tile/strip`.
