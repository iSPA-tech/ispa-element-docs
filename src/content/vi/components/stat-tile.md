---
summary: "Con số trên dashboard với nhãn viết hoa chữ đầu câu, giá trị kèm đơn vị mờ, và tùy chọn thêm nhãn xu hướng, thanh đo, huy hiệu và biểu đồ nhỏ."
keyboard:
  - "kích hoạt ô khi nó là một nút"
  - "đi theo liên kết khi ô có đích đến"
reduced:
  - "hiển thị giá trị mới ngay lập tức"
  - "đổi ngay lập tức"
  - "khối tĩnh, không nhấp nháy"
---
# Stat tile

Mặc định là trung tính. Màu sắc chỉ xuất hiện khi con số cần được chú ý: một chấm bên cạnh nhãn cho `warning` và `danger`, chip huy hiệu, phần tô của thanh đo, và `valueTone` trên chính giá trị. Giá trị bằng 0 không bao giờ có chấm hay màu giá trị.

## Phần tử gốc

| Điều kiện | Phần tử |
|---|---|
| có `to`, tùy chọn plugin `router: true`, vue-router đã được cài | `RouterLink` |
| có `to` trong các trường hợp còn lại | `<a>`; `href` là `to` khi `to` là một chuỗi |
| `as="button"`, hoặc có gắn listener click | `<button type="button">` |
| các trường hợp còn lại | `<div>` |

## Giá trị

- Số được định dạng theo locale của plugin (`locale()`).
- `format="currency"` dùng `currency`; `format="percent"` hiển thị tối đa một chữ số thập phân và đơn vị `%`.
- `fractionDigits` chỉ áp dụng cho số thông thường.
- Với `compact`, các giá trị từ một triệu trở lên dùng ký hiệu rút gọn, và `title` giữ giá trị đầy đủ.
- Ký hiệu tiền tệ hoặc `%` được tách ra thành một đơn vị mờ.
- Chuỗi không phải số được hiển thị nguyên trạng.

## Đếm tăng dần

Giá trị đếm đến con số mới khi nó thay đổi (token thời lượng `slow`). Nó không đếm ở lần hiển thị đầu tiên, khi đang loading, với giá trị không phải số, hoặc khi giảm chuyển động. Trong lúc đếm, giá trị đang thấy được đặt `aria-hidden` và một phần tử ẩn về mặt hình ảnh giữ văn bản cuối cùng.

## Xu hướng

`delta` là mức thay đổi tính theo phần trăm. Khi không có nó, mức thay đổi được suy ra từ `previous` nếu `previous` lớn hơn 0. `reverse` đánh dấu việc tăng là xấu; mũi tên vẫn thể hiện hướng thật. Nhãn xu hướng dùng các biểu tượng `arrow-up` và `arrow-down`, mà ứng dụng phải đăng ký.

## Biểu đồ nhỏ

`spark` chỉ vẽ khi có một điểm lớn hơn 0, thông qua component `IChart` mà ứng dụng đã đăng ký (plugin đăng ký sẵn component này). Không có `IChart` thì không vẽ biểu đồ nào. `sparkSlot` chọn ô màu của biểu đồ.

## Trong một dải

Bên trong `i-stat-strip`, ô bỏ viền và bo góc của riêng nó và vẽ các đường mảnh ở cạnh phải và cạnh dưới.

## Hiệu ứng expressive

Với `data-motion="expressive"`, con số đếm một lần từ 0 khi ô lần đầu cuộn vào vùng nhìn thấy (600ms). Giá trị cuối cùng vẫn dành cho trình đọc màn hình trong lúc đếm. Những lần đổi giá trị sau đó đếm như trước.
