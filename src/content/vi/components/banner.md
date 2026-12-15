---
summary: "Khung dùng chung cho ba loại thông báo: dải ngang trên đầu trang, thông báo đồng ý cookie và cửa sổ nhỏ ở góc. Banner được cố định trên màn hình và ghi nhớ lựa chọn khi người dùng đóng. Component không chứa nội dung pháp lý."
keyboard:
  - "Nhấn Escape để đóng thông báo dạng announcement hoặc popup. Không áp dụng cho consent."
  - "Nhấn Enter hoặc Space để bấm nút đang được focus."
reduced:
  - "Banner hiện ra ngay lập tức."
---
# Banner

Đây là một khung dùng chung cho ba loại thông báo. Nội dung chữ do website cung cấp. Component **không có sẵn nội dung pháp lý**. Vì vậy, một thông báo đồng ý chỉ đáp ứng yêu cầu ở mức độ mà phần chữ và các nút bạn đặt vào có đạt được.

- `variant`: `announcement` là dải ngang ở phía trên. `consent` là thẻ ngang ở phía dưới, có các nút riêng đặt trong slot `actions`. `popup` là thẻ nhỏ ở góc dưới bên phải. `placement` thay đổi vị trí mặc định, với các giá trị `top`, `bottom`, `bottom-start` hoặc `bottom-end`.
- Banner luôn có `position: fixed`, nên không đẩy nội dung trang và không gây xê dịch bố cục. Nếu banner không được che các dòng cuối của trang, hãy thêm padding dưới cho trang.
- HTML từ server có sẵn banner ở trạng thái ẩn. Script của trang chỉ hiện banner sau khi đọc storage của trình duyệt. Nhờ vậy trang vẫn có thể cache, và người đã đóng banner sẽ không thấy nó chớp lên.
- `storageKey` ghi nhớ lựa chọn trong `localStorage`. Nếu để trống, component không lưu gì. `dismissFor` là số ngày banner không hiện lại. Nếu đặt 0, banner được ghi nhớ trong một năm. Nếu storage bị chặn hoặc đã đầy, component bỏ qua lỗi, và banner sẽ hiện lại ở lần truy cập sau.
- `dismissible` thêm một nút đóng. Slot `actions` dành cho các nút riêng của website. Trong Vue, slot nhận hàm `close()`. Trong Blade, markup có thể gọi `close()`.
- `announcement` là một vùng (region) có nhãn. `consent` và `popup` là hộp thoại không modal: chúng không chiếm hay giữ focus. Escape đóng `announcement` và `popup`. Escape không đóng thông báo `consent`, vì người truy cập phải tự chọn bằng các nút.
- `modelValue` cho biết banner đang mở hay không (dùng với `v-model`).

## Hiệu ứng expressive

Với `data-motion="expressive"`, banner trượt vào từ cạnh của nó và hiện dần trong 200ms.
