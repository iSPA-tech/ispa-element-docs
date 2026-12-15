---
summary: "Điểm trung bình, số lượt đánh giá và một thanh cho từng mức sao, có thể đóng vai trò bộ lọc."
keyboard:
  - "chuyển giữa các hàng sao khi chúng là bộ lọc"
  - "lọc theo mức sao này, hoặc bỏ lọc nếu mức này đang là bộ lọc"
reduced:
  - "0ms"
---
# Rating summary

Khối nằm phía trên danh sách đánh giá: điểm trung bình dưới dạng số lớn, các ngôi sao chỉ đọc (kể cả nửa sao), số lượt đánh giá và năm hàng, từ năm sao xuống một sao, mỗi hàng có một thanh và một con số.

- `average` và `count` là bắt buộc. `distribution` là một đối tượng chứa số lượt đánh giá theo từng mức sao, ví dụ `{ 5: 120, 4: 40, 3: 9, 2: 2, 1: 1 }`; mức nào thiếu được tính là 0. Các số được định dạng theo `locale` (mặc định: ngôn ngữ của ứng dụng), điểm trung bình có một chữ số thập phân.
- Một thanh bằng `count of that level / count`, giới hạn trong khoảng từ 0 đến 1. Khi chưa có đánh giá nào, mọi thanh đều trống. Phân bố không cộng lại đúng bằng `count` vẫn được chấp nhận: nó được hiển thị đúng như đã cho và không bao giờ tràn khỏi thanh nền.
- Nó **không** dùng `progress`: các thanh chỉ để trang trí bên cạnh một con số, và mỗi hàng được đặt tên bằng nhãn và số lượng của nó.
- `filterable` biến mỗi hàng thành một button có `aria-pressed`. Khi nhấn, mức sao đó được chọn (`modelValue`, `update:modelValue`); nhấn lại hàng đang hoạt động sẽ bỏ chọn. Component chỉ báo lại lựa chọn; trang là nơi lọc danh sách.
- `jsonLd` thêm dữ liệu có cấu trúc `AggregateRating`. Dữ liệu chỉ được ghi ra khi `jsonLd` bật, `itemReviewed` (`{ name, type? }`, `type` mặc định là `Product`) được đặt **và** `count` lớn hơn 0.

## Expressive

Với `data-motion="expressive"`, các thanh chuyển mượt sang độ dài mới trong 500ms khi các con số thay đổi. Nếu không bật, chúng được vẽ ngay ở độ dài cuối cùng.
