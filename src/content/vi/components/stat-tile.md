---
summary: "Con số trên dashboard, có nhãn viết hoa chữ đầu và giá trị kèm đơn vị mờ. Có thể thêm nhãn xu hướng, thanh đo, huy hiệu và biểu đồ nhỏ."
keyboard:
  - "kích hoạt ô khi nó là một nút"
  - "đi theo liên kết khi ô có đích đến"
reduced:
  - "hiển thị giá trị mới ngay lập tức"
  - "đổi ngay lập tức"
  - "khối tĩnh, không nhấp nháy"
---
# Stat tile

Mặc định, ô có màu trung tính. Màu chỉ xuất hiện khi con số cần được chú ý. Khi đó, một chấm cạnh nhãn báo mức `warning` hoặc `danger`. Màu còn có thể xuất hiện ở chip huy hiệu, phần tô của thanh đo, và `valueTone` áp lên chính giá trị. Giá trị bằng 0 không bao giờ có chấm hay màu riêng.

## Phần tử gốc

| Điều kiện | Phần tử |
|---|---|
| có `to`, tùy chọn plugin `router: true`, và vue-router đã được cài | `RouterLink` |
| có `to` trong các trường hợp còn lại | `<a>`; `href` là `to` khi `to` là một chuỗi không chạy mã (`javascript:`) |
| `as="button"`, hoặc có gắn listener click | `<button type="button">` |
| các trường hợp còn lại | `<div>` |

## Giá trị

- Số được định dạng theo locale của plugin (`locale()`).
- `format="currency"` dùng `currency`. `format="percent"` hiện tối đa một chữ số thập phân và đơn vị `%`.
- `fractionDigits` chỉ áp dụng cho số thông thường.
- Khi bật `compact`, giá trị từ một triệu trở lên dùng ký hiệu rút gọn. `title` giữ giá trị đầy đủ.
- Ký hiệu tiền tệ hoặc `%` được tách ra thành một đơn vị mờ, đặt trước con số khi locale viết nó ở đó.
- `tone` `error` được hiểu là `danger`, còn `processing` được hiểu là `info`. Ô là liên kết hoặc nút sẽ hiện một chevron.
- Chuỗi không phải số được hiện nguyên văn.

## Đếm tăng dần

Khi giá trị thay đổi, con số đếm đến giá trị mới (thời lượng token `slow`). Không đếm ở lần hiển thị đầu tiên, khi đang tải, với giá trị không phải số, hoặc khi giảm chuyển động. Trong lúc đếm, giá trị đang hiện được đặt `aria-hidden`, còn một phần tử ẩn về mặt hình ảnh giữ văn bản cuối cùng.

## Xu hướng

`delta` là mức thay đổi tính theo phần trăm. Nếu không có `delta`, mức thay đổi được tính từ `previous`, miễn là `previous` lớn hơn 0 và có giá trị. Mức thay đổi được làm tròn đến một chữ số thập phân trước, nên thay đổi hiển thị là 0% được coi là trung tính. `reverse` đánh dấu việc tăng là điều xấu, nhưng mũi tên vẫn chỉ đúng hướng thực tế. Nhãn xu hướng dùng biểu tượng `arrow-up` và `arrow-down`. Ứng dụng của bạn phải đăng ký hai biểu tượng này.

## Biểu đồ nhỏ

`spark` chỉ vẽ khi có ít nhất một điểm lớn hơn 0. Biểu đồ được vẽ bằng component `IChart` mà ứng dụng đã đăng ký (plugin đăng ký sẵn component này). Không có `IChart` thì không có biểu đồ nào được vẽ. `sparkSlot` chọn ô màu cho biểu đồ.

## Trong một dải

Khi nằm trong `i-stat-strip`, tile bỏ viền và bo góc riêng, rồi vẽ các đường kẻ mảnh ở cạnh phải và cạnh dưới.

## Lớp expressive

Khi có `data-motion="expressive"`, con số đếm một lần từ 0 lên, trong 600ms, lúc tile lần đầu cuộn vào vùng nhìn thấy. Trong lúc đếm, trình đọc màn hình vẫn đọc được giá trị cuối cùng. Các lần đổi giá trị sau đó đếm như bình thường.
