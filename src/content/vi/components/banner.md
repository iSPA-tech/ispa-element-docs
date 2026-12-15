---
summary: "Khung dùng chung cho dải thông báo, thông báo cookie hoặc đồng ý, và cửa sổ nhỏ ở góc; được cố định theo cửa sổ và ghi nhớ sau khi đóng; component không chứa nội dung pháp lý."
keyboard:
  - "đóng thông báo dạng announcement hoặc popup (không áp dụng cho consent)"
  - "nhấn nút đang được focus"
reduced:
  - "xuất hiện ngay lập tức"
---
# Banner

Một khung dùng chung cho ba loại thông báo. Nội dung chữ do website cung cấp: component **không kèm nội dung pháp lý**, nên một thông báo đồng ý chỉ tuân thủ quy định ở mức mà nội dung chữ và các nút bạn đặt vào đạt được.

- `variant`: `announcement` (dải ngang ở phía trên), `consent` (thẻ ngang ở phía dưới, có các nút riêng trong slot `actions`) hoặc `popup` (thẻ nhỏ ở góc dưới bên phải). `placement` ghi đè vị trí mặc định: `top`, `bottom`, `bottom-start` hoặc `bottom-end`.
- Banner luôn là `position: fixed`, nên không đẩy nội dung trang và không gây xê dịch bố cục. Hãy thêm padding dưới cho trang nếu banner không được che các dòng cuối.
- HTML từ server mang banner ở trạng thái ẩn. Script của trang chỉ hiển thị nó sau khi đọc storage của trình duyệt, nên trang được cache vẫn cache được và người truy cập đã đóng banner sẽ không thấy nó nhấp nháy.
- `storageKey` ghi nhớ lựa chọn trong `localStorage`; để trống nghĩa là không lưu gì. `dismissFor` là số ngày không hiển thị lại (0 là ghi nhớ trong một năm). Nếu storage bị chặn hoặc đầy thì component bỏ qua, và banner chỉ đơn giản hiển thị lại ở lần truy cập sau.
- `dismissible` thêm nút đóng. Slot `actions` dành cho các nút riêng của website; trong Vue, slot nhận `close()`, còn trong Blade, markup có thể gọi `close()`.
- `announcement` là một vùng (region) có nhãn. `consent` và `popup` là các hộp thoại không modal: chúng không bao giờ giữ hay chiếm focus. Escape đóng announcement hoặc popup. Escape không đóng thông báo consent, vì người truy cập phải chọn bằng các nút.
- `modelValue` cho biết banner đang mở hay không (`v-model`).

## Hiệu ứng expressive

Với `data-motion="expressive"`, banner trượt vào từ cạnh của nó và mờ dần hiện ra trong 200ms.
