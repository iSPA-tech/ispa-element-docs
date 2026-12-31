---
summary: "Ô nhập số có giới hạn, bước nhảy, số thập phân cố định và formatter cho đơn vị hoặc phân nhóm chữ số."
keyboard:
  - "Mũi tên lên hoặc xuống: tăng hoặc giảm một bước, nhưng vẫn nằm trong min và max."
  - "Shift cùng mũi tên lên hoặc xuống: tăng hoặc giảm mười bước."
  - "làm tròn và giới hạn số đã gõ, rồi phát pressEnter"
reduced:
  - "đổi trạng thái ngay lập tức"
  - "hiện ngay lập tức"
---
# Input number

Ô nhập cho một số. `v-model` giữ một số, hoặc `null` khi ô trống.

## Gõ

- Văn bản được giữ nguyên như bạn đã gõ. Khi văn bản là một số nằm trong `min` và `max`, component báo ngay cho trang (`update:modelValue`, rồi `change`). Cả hai event đều mang theo số đó.
- Khi rời khỏi ô, hoặc nhấn Enter, giá trị được chốt. Số sẽ được kéo vào khoảng từ `min` đến `max`, rồi làm tròn theo `precision`. Nếu văn bản không phải là số, ô quay về giá trị trước đó.
- Vue và React: khi submit form trong lúc người dùng vẫn đang ở trong ô, giá trị được chốt trước theo cùng cách, nên dữ liệu gửi đi đúng bằng những gì ô đang hiển thị. Khi trang chỉ có số mới ở lần render sau, lần submit được thực hiện lại sau lần render đó: trang chỉ nhận một `submit`. Trang React không nhận số mới sẽ nhận lần submit sau một giây.
- Nếu trang đặt giá trị mới trong lúc ô đang có focus (ví dụ khi reset), giá trị đó thay thế văn bản đã gõ, trừ khi văn bản đang biểu diễn đúng số đó.
- Dấu thập phân là dấu chấm.

## Giới hạn tác động thế nào đến giá trị đã gõ

`min` và `max` sửa giá trị chứ không báo lỗi. Số đã gõ bị thay mà không có thông báo, nên rule của form và server đều không nhìn thấy số đó:

| Adapter | Trong lúc gõ | Khi rời ô hoặc nhấn Enter | Gửi mà không qua hai thao tác trên (`requestSubmit()` trong script) |
|---|---|---|---|
| Vue, React | số ngoài khoảng không được báo lên; giá trị giữ ở số hợp lệ gần nhất trước đó | giá trị thành giới hạn gần nhất và được báo lên | giống như khi rời ô |
| React Native, Flutter | như trên | như trên | không có form: giá trị hợp lệ gần nhất trước đó, không phải văn bản trong ô |
| Blade với Alpine | tương tự đối với `change` và `x-model` | văn bản thành giới hạn gần nhất | văn bản đúng như đã gõ |
| Blade không có JavaScript | không làm gì | không làm gì | văn bản đúng như đã gõ: `min` và `max` chỉ được công bố cho trình đọc màn hình |
| Svelte, Astro, HTML | không làm gì | không làm gì | ô `type="number"` gốc: trình duyệt chặn lần submit và nêu lý do, trừ khi form có `novalidate` hoặc nút có `formnovalidate` |

- Ở ba dòng đầu, giá trị ngoài giới hạn do trang đưa vào được hiện đúng như vậy, và bị sửa ngay khi người dùng đi qua ô, kể cả khi không gõ gì.
- Muốn để rule hoặc server quyết định giá trị nào được phép, hãy bỏ `min` và `max` rồi đưa giới hạn vào rule. Khi đó các nút tăng giảm và phím mũi tên cũng không còn giới hạn.

## Bước nhảy

Mũi tên lên và xuống tăng hoặc giảm theo `step`. Giữ Shift thì nhảy mười bước. Hai nút tăng giảm hiện khi rê chuột vào ô hoặc khi ô có focus. Bấm vào nút cũng làm được như vậy. Hai nút này không nằm trong thứ tự Tab. Mỗi bước giữ đúng số chữ số thập phân của `step`, và không bao giờ hiện sai số kiểu nhị phân (0.1 + 0.2 là 0.3). Nếu ô đang trống, bước đầu tiên đưa giá trị về `min`. Nếu không có `min`, bước đầu tiên đưa giá trị lên một `step` tính từ số không.

## Định dạng

`precision` cố định số chữ số thập phân được hiển thị. `formatter` đổi giá trị thành văn bản hiển thị khi ô không có focus, ví dụ thêm đơn vị hoặc nhóm chữ số. `parser` làm ngược lại: đổi văn bản bạn gõ thành số. Nếu có `formatter` mà không có `parser`, ô sẽ sửa số thuần. Khi rời ô, số được hiển thị lại theo `formatter`.

## Kiểu stepper

`look="stepper"` hiện một nút trừ, ô nhập và một nút cộng, nằm trong một hàng có viền. Hai nút luôn hiện, có hình vuông và cao bằng ô nhập. Chữ được căn giữa. Trên thiết bị có bàn phím, ô hiện bàn phím số: `inputmode="numeric"` khi `precision` là 0, còn lại là `decimal`. Nút trừ bị khóa ở `min`, nút cộng bị khóa ở `max`. Nếu bạn gõ một giá trị nằm ngoài khoảng, giá trị đó vẫn được kéo về trong khoảng khi bạn rời ô. Chiều rộng mặc định là 144px. Dùng `class="w-full"` để ô lấp đầy cột 320px ở mọi kích thước. `controls="false"` ẩn cả hai nút. Hai nút không nằm trong thứ tự Tab, nên bàn phím hoạt động như cũ (mũi tên lên và xuống trên ô).

## Trong biểu mẫu

Component báo thay đổi và mất focus cho form item, qua tùy chọn plugin `formField`, giống như `i-input`. Thông báo mà form item hiển thị được gắn làm mô tả cho input gốc (`aria-describedby`).

## Kích thước

Các kích thước của control: `xs` 24px, `sm` 28px, `base` 32px (mặc định), `md` 36px, `lg` 40px. Chiều rộng là 90px, trừ khi một class trên phần tử gốc đặt giá trị khác, ví dụ `class="w-full"`.

## Lớp expressive

Khi `data-motion="expressive"`, viền focus mở rộng dần từ 0 trong `duration-fast` (150ms), thay vì hiện ra ngay. Nếu không bật chế độ này thì không có gì thay đổi.
