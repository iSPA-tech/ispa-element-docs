---
summary: "Điểm trung bình, số lượt đánh giá và một thanh cho mỗi mức sao. Có thể dùng làm bộ lọc."
keyboard:
  - "di chuyển giữa các hàng sao khi chúng là bộ lọc"
  - "lọc theo mức sao này; nhấn lại khi đang lọc để bỏ lọc"
reduced:
  - "0ms"
---
# Rating summary

Khối này nằm phía trên danh sách đánh giá. Gồm điểm trung bình (số lớn), các ngôi sao chỉ đọc (kể cả nửa sao), số lượt đánh giá, và một hàng cho mỗi sao của `max`, từ mức cao nhất xuống một sao, mỗi hàng có một thanh và một con số. Khi chưa có đánh giá nào, chỉ hiện các ngôi sao rỗng và "No reviews yet".

- `average` và `count` mặc định là `0`. `distribution` là một object chứa số lượt đánh giá của từng mức sao, ví dụ `{ 5: 120, 4: 40, 3: 9, 2: 2, 1: 1 }`. Mức nào không có thì tính là 0. Số được định dạng theo `locale` (mặc định là ngôn ngữ của ứng dụng), còn điểm trung bình luôn hiện một chữ số thập phân. Chuỗi số ("70") được tính như số đó.
- `max` đặt số ngôi sao, điểm cao nhất và số hàng (tối đa 100).
- Độ dài mỗi thanh bằng `count of that level / count`, và nằm trong khoảng từ 0 đến 1. Nếu tổng `distribution` không khớp với `count`, component vẫn hiển thị đúng số bạn truyền vào và thanh không bao giờ tràn ra ngoài nền.
- Component này **không** dùng `progress`. Các thanh chỉ là phần trang trí bên cạnh một con số, và mỗi hàng đã có nhãn và số lượng riêng.
- Khi bật `filterable`, mỗi hàng thành một button có `aria-pressed`. Nhấn vào hàng nào thì mức sao đó được chọn (`modelValue`, `update:modelValue`). Nhấn lại hàng đang chọn sẽ bỏ chọn. Hàng được chọn có một dấu kiểm. Component chỉ báo lại lựa chọn, còn trang của bạn là nơi lọc danh sách.
- `jsonLd` thêm dữ liệu có cấu trúc `AggregateRating`. Dữ liệu này chỉ được xuất khi `jsonLd` bật, `itemReviewed` (`{ name, type? }`, `type` mặc định là `Product`) đã được đặt, **và** `count` lớn hơn 0.

## Lớp expressive

Khi có `data-motion="expressive"`, các thanh chuyển sang độ dài mới trong 500ms mỗi khi con số thay đổi. Nếu không bật, thanh được vẽ ngay ở độ dài cuối cùng.
