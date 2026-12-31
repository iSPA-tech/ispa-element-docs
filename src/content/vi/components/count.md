---
summary: "Số đã được định dạng. Khi giá trị đổi, số chạy đến giá trị mới bằng cách đếm lên, hoặc cuộn từng chữ số như đồng hồ odometer."
reduced:
  - "Hiển thị giá trị cuối cùng ngay lập tức."
  - "Hiển thị các chữ số cuối cùng ngay lập tức."
---
# Count

Component hiển thị `value` đã được định dạng bằng `Intl.NumberFormat`. Nó dùng locale của plugin (`locale()`) và các option trong `format`. Khi giá trị không phải là một số hữu hạn (`null`, `NaN`), component hiển thị `placeholder`.

## Khi nào có hoạt ảnh

- Không bao giờ có hoạt ảnh ở lần render đầu tiên. Giá trị đầu tiên hiện ra đúng như vậy.
- Hoạt ảnh chạy khi `value` đổi từ một số sang một số khác. Nếu có thay đổi mới đến trong lúc đang chạy, hoạt ảnh chuyển sang đích mới và đi tiếp từ số đang hiển thị trên màn hình, không bắt đầu lại từ giá trị cũ và cũng không bao giờ vượt qua đích mới.
- Thay đổi từ hoặc sang `null` diễn ra ngay lập tức.

## Các chế độ

- `countup`: số chạy qua các giá trị ở giữa. Mỗi bước giữ đúng số chữ số thập phân của giá trị cũ và giá trị mới. Vì vậy, số nguyên không bao giờ hiện phần thập phân trong lúc chạy.
- `odometer`: mỗi chữ số là một cột gồm các số từ 0 đến 9, và cột trượt đến chữ số cần hiển thị. Dấu phân tách và dấu âm, dương không di chuyển. Các cột được ghép từ bên phải. Nhờ vậy, khi số dài thêm, chữ số hàng đơn vị vẫn là hàng đơn vị.

## Thời lượng

`duration` là tên một token. Ví dụ `base` sẽ đọc `--transition-duration-base`. Preset calm của trang quản trị đặt 200ms. Với `[data-motion="expressive"]`, thời lượng là 320ms.

## Khả năng truy cập

Khi bật `compact`, số từ một triệu trở lên được rút gọn; số đầy đủ được đọc cho công nghệ hỗ trợ, và hiển thị trong `title` cũng như khi focus hoặc chạm.

Công nghệ hỗ trợ luôn nhận được giá trị cuối cùng đã định dạng. Công nghệ này không bao giờ nhận các số trung gian hay các cột chữ số. Khi đang đếm lên, và luôn luôn ở chế độ `odometer`, văn bản hiển thị có `aria-hidden`. Một phần tử ẩn về mặt hình ảnh sẽ giữ giá trị cuối cùng. Một count ở chế độ đếm lên khi đang nghỉ là văn bản thuần, không có bản sao ẩn. Nhờ vậy, giá trị chỉ được đọc và sao chép một lần.

Component này không phải là một live region. Nếu cần thông báo khi giá trị thay đổi, hãy đặt nó bên trong một live region.

## Giảm chuyển động

Ở cả hai chế độ, giá trị cuối cùng hiển thị ngay lập tức.

## Trên các trang site (Alpine và Blade)

Component Blade render số cuối cùng ở phía server. Directive `x-ispa-count` thực hiện hoạt ảnh. Có một quy tắc khác với component Vue. Nếu một số nằm dưới màn hình khi trang bắt đầu tải, số đó sẽ đếm lên từ 0 khi người dùng cuộn tới nó. Số đã nằm trên màn hình ngay từ đầu thì không đếm. Lý do là nếu đếm, con số mà người truy cập đang đọc sẽ bị thay bằng số 0. Khi bật giảm chuyển động, không có số nào được đếm.

## Lớp expressive

Với `data-motion="expressive"`, số bắt đầu từ 0 và đếm lên một lần duy nhất, trong 600ms, khi lần đầu nó cuộn vào vùng nhìn thấy (IntersectionObserver). Những lần thấy sau đó, số không đếm lại. Số cũng không đếm khi bật giảm chuyển động, hoặc khi không bật công tắc. Trong lúc đếm, các chữ số trên màn hình bị ẩn với trình đọc màn hình. Giá trị cuối cùng được đọc từ một bản sao ẩn về mặt hình ảnh.
