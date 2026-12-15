---
summary: "Số đã định dạng, tự chạy đến giá trị mới bằng cách đếm lên hoặc cuộn các chữ số như đồng hồ odometer."
reduced:
  - "Hiển thị giá trị cuối cùng ngay lập tức."
  - "Hiển thị các chữ số cuối cùng ngay lập tức."
---
# Count

Hiển thị `value` đã được định dạng bằng `Intl.NumberFormat`, dùng locale của plugin (`locale()`) và các option trong `format`. Khi `value` là `null`, component hiển thị `placeholder`.

## Khi nào có hoạt ảnh

- Không bao giờ ở lần render đầu. Giá trị đầu tiên hiển thị nguyên như vậy.
- Khi `value` đổi từ một số sang một số khác. Thay đổi đến trong lúc đang chạy sẽ đổi đích của hoạt ảnh, tính từ số đang hiển thị; hoạt ảnh không bắt đầu lại từ giá trị cũ và không bao giờ vượt quá đích mới.
- Thay đổi sang hoặc từ `null` diễn ra ngay lập tức.

## Các chế độ

- `countup`: số chạy qua các giá trị ở giữa. Các bước giữ nguyên số chữ số thập phân của giá trị cũ và mới, nên số nguyên không bao giờ hiện phần thập phân trong lúc chạy.
- `odometer`: mỗi chữ số là một cột từ 0 đến 9 trượt đến chữ số của nó. Dấu phân tách và dấu số không di chuyển. Các cột được ghép từ bên phải, nên chữ số hàng đơn vị luôn là hàng đơn vị khi số dài ra.

## Thời lượng

`duration` là tên một token: `base` đọc `--transition-duration-base`. Preset calm của trang quản trị cho 200ms; `[data-motion="expressive"]` cho 320ms.

## Khả năng truy cập

Công nghệ hỗ trợ luôn nhận được giá trị cuối cùng đã định dạng, không bao giờ nhận các số trung gian hay các cột chữ số. Khi đang đếm lên, và luôn luôn ở chế độ `odometer`, văn bản hiển thị có `aria-hidden` và một phần tử ẩn về mặt hình ảnh giữ giá trị cuối cùng. Một count ở chế độ đếm lên khi đang nghỉ là văn bản thuần, không có bản sao ẩn, nên giá trị chỉ được đọc và sao chép một lần.

Component không phải là một live region. Hãy đặt nó bên trong một live region khi cần thông báo sự thay đổi.

## Giảm chuyển động

Giá trị cuối cùng hiển thị ngay lập tức ở cả hai chế độ.

## Trên các trang site (Alpine và Blade)

Component Blade render số cuối cùng ở phía server, còn directive `x-ispa-count` làm số chạy. Có một quy tắc khác với component Vue: số nằm dưới màn hình khi trang bắt đầu sẽ đếm lên từ không khi cuộn vào vùng nhìn thấy. Số đã nằm trên màn hình ngay từ đầu thì không đếm, vì làm vậy sẽ thay giá trị khách đang đọc bằng số không. Khi giảm chuyển động, không có gì được đếm.

## Expressive

Khi có `data-motion="expressive"`, số đứng ở không và đếm lên một lần, trong 600ms, khi lần đầu cuộn vào vùng nhìn thấy (IntersectionObserver). Số không bao giờ đếm lại ở những lần thấy sau, và không bao giờ đếm khi giảm chuyển động hoặc khi không có công tắc. Trong lúc đếm, các chữ số trên màn hình bị ẩn khỏi công nghệ hỗ trợ và giá trị cuối cùng được đọc từ một bản sao ẩn về mặt hình ảnh.
