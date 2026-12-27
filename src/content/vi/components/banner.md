---
summary: "Khung dùng chung cho ba loại thông báo: dải ngang trên đầu trang, thông báo đồng ý cookie và cửa sổ nhỏ ở góc. Banner được cố định trên màn hình và ghi nhớ lựa chọn khi người dùng đóng. Component không chứa nội dung pháp lý."
keyboard:
  - "Khi focus nằm trong banner, nhấn Escape để đóng thông báo dạng announcement hoặc popup. Không áp dụng cho consent."
  - "Nhấn Enter hoặc Space để bấm nút đang được focus."
reduced:
  - "Banner hiện ra ngay lập tức."
  - "Các thông báo đổi ngay lập tức."
---
# Banner

Đây là một khung dùng chung cho ba loại thông báo. Nội dung chữ do website cung cấp. Component **không có sẵn nội dung pháp lý**. Vì vậy, một thông báo đồng ý chỉ đáp ứng yêu cầu ở mức độ mà phần chữ và các nút bạn đặt vào có đạt được.

- `variant`: `announcement` là dải ngang ở phía trên. `consent` là thẻ ngang ở phía dưới, có các nút riêng đặt trong slot `actions`. `popup` là thẻ nhỏ ở góc dưới bên phải. `placement` thay đổi vị trí mặc định, với các giá trị `top`, `bottom`, `bottom-start` hoặc `bottom-end`.
- Banner luôn có `position: fixed`, nên không đẩy nội dung trang và không gây xê dịch bố cục. Nếu banner không được che các dòng cuối của trang, hãy thêm padding dưới cho trang.
- HTML từ server có sẵn banner ở trạng thái ẩn. Script của trang chỉ hiện banner sau khi đọc storage của trình duyệt. Nhờ vậy trang vẫn có thể cache, và người đã đóng banner sẽ không thấy nó chớp lên.
- `storageKey` ghi nhớ lựa chọn trong `localStorage`. Nếu để trống, component không lưu gì. `dismissFor` là số ngày banner không hiện lại. Nếu đặt 0, banner được ghi nhớ trong một năm. Nếu storage bị chặn hoặc đã đầy, component bỏ qua lỗi, và banner sẽ hiện lại ở lần truy cập sau.
- `dismissible` thêm một nút đóng. Thông báo `consent` không có nút đóng, trừ khi trang tự đặt `dismissible`. Slot `actions` dành cho các nút riêng của website. Trong Vue, slot nhận hàm `close()`. Trong Blade, markup có thể gọi `close()`.
- `announcement` là một vùng (region) có nhãn. `consent` và `popup` là hộp thoại không modal: chúng không chiếm hay giữ focus. Escape đóng `announcement` và `popup` khi focus nằm trong banner. Khi focus ở nơi khác trên trang, phím này dành cho việc khác (một dialog, một danh sách) và không được lưu trạng thái đã đóng. Escape không đóng thông báo `consent`, vì người truy cập phải tự chọn bằng các nút.
- `modelValue` cho biết banner đang mở hay không (dùng với `v-model`). Trong Blade, `:model-value="false"` giữ banner ở trạng thái đóng.

Khi banner đang hiện, chiều cao của nó được đặt lên phần tử gốc của trang (`--ispa-banner-top` hoặc `--ispa-banner-bottom`), nên các phần tử fixed và sticky khác ở cùng cạnh sẽ xếp sau nó. Khi banner đóng trong lúc focus đang nằm bên trong, focus quay về nơi nó đã đến từ đó.

## Thông báo xoay vòng

`messages` là danh sách chuỗi văn bản thuần. Blade nhận nó như một mảng prop. Nội dung được escape, nên không được chứa markup. Danh sách này thay cho slot mặc định. Nếu chỉ có một tin, tin đó hiện như bình thường. Nếu có hai tin trở lên, các tin đổi lần lượt sau mỗi `interval` mili giây (mặc định `5000`, tối thiểu `1000`). Lúc này banner có thêm nút trước, nút sau và nút tạm dừng.

- Tất cả thông báo nằm trong cùng một ô lưới. Nhờ vậy banner cao bằng tin dài nhất và không nhảy khi tin đổi. Chỉ tin hiện tại được nhìn thấy và được đọc. Các tin khác có `visibility: hidden`.
- Việc luân phiên tạm dừng khi con trỏ chuột nằm trên banner, khi focus nằm trong banner, và khi trang chạy ở nền. Khi các trạng thái này kết thúc, bộ đếm chạy lại đủ một khoảng `interval`. Nút tạm dừng giữ tin ở yên cho đến khi người dùng bấm lại. Nhãn nút đổi giữa Pause và Play (WCAG 2.2.2).
- Khi bật giảm chuyển động, thông báo không tự đổi và nút tạm dừng không hiện. Nút trước và nút sau vẫn hoạt động, nên các tin trở thành một danh sách chuyển bằng tay. Nếu người dùng bật giảm chuyển động khi trang đang mở, thông báo hiện tại được giữ nguyên cho đến khi họ tắt cài đặt.
- Khi banner tự luân phiên, không có vùng live nào. Khi người dùng bấm nút trước hoặc nút sau, một vùng live lịch sự (polite) đọc tin mới đúng một lần.
- Banner đã đóng thì không luân phiên nữa.

## Lớp expressive

Với `data-motion="expressive"`, banner trượt vào từ cạnh của nó và hiện dần trong 200ms. Thông báo xoay vòng chuyển bằng `opacity` trong 200ms. Nếu không có lớp này, tin đổi ngay lập tức.
