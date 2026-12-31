---
summary: "Ô nhập số, có thể đặt giới hạn, bước nhảy, số chữ số thập phân và formatter để thêm đơn vị hoặc phân nhóm chữ số."
keyboard:
  - "Nhấn mũi tên lên hoặc xuống để tăng hoặc giảm một bước, trong phạm vi min và max."
  - "Giữ Shift và nhấn mũi tên lên hoặc xuống để tăng hoặc giảm mười bước."
  - "Đưa số đã gõ vào trong giới hạn, làm tròn, rồi phát pressEnter."
reduced:
  - "Đổi trạng thái ngay lập tức."
  - "Hiện ngay lập tức."
---
# Input number

Ô này dùng để nhập một số. `v-model` giữ số đó, hoặc giữ `null` khi ô trống.

## Gõ

- Trong lúc người dùng gõ, nội dung của ô được giữ nguyên. Hễ nội dung là một số nằm trong `min` và `max`, component báo ngay cho trang bằng `update:modelValue` rồi `change`, cả hai đều mang theo số đó.
- Giá trị được chốt khi người dùng rời khỏi ô hoặc nhấn Enter. Lúc này, số nằm ngoài `min` và `max` được đưa về giới hạn, rồi làm tròn theo `precision`. Nếu nội dung không phải là số, ô quay về giá trị trước đó.
- Trong Vue và React, nếu form được gửi khi focus còn ở trong ô, giá trị cũng được chốt như vậy trước khi gửi, nên dữ liệu gửi đi đúng với những gì ô đang hiển thị. Nếu phải đến lần render sau trang mới có số mới, component chờ lần render đó rồi gửi lại, và trang chỉ nhận một event `submit`. Trang React không nhận số mới thì sẽ nhận `submit` sau một giây.
- Nếu trang đặt giá trị mới trong lúc ô đang có focus (ví dụ khi reset), giá trị đó thay thế nội dung đã gõ, trừ khi nội dung ấy vốn đã là đúng số đó.
- Dấu thập phân là dấu chấm. React Native và Flutter còn đọc được dấu phẩy, vì bàn phím số của điện thoại dùng tiếng Việt chỉ có dấu này. Nội dung có nhiều hơn một dấu thì không đọc được.

## Giới hạn tác động thế nào đến giá trị đã gõ

`min` và `max` tự sửa giá trị chứ không báo lỗi. Số mà người dùng gõ bị thay bằng số khác mà không có thông báo nào, nên cả rule của form lẫn server đều không biết đến số ban đầu:

| Adapter | Trong lúc gõ | Khi rời ô hoặc nhấn Enter | Form được gửi mà không qua hai thao tác trên (`requestSubmit()` trong script) |
|---|---|---|---|
| Vue, React | số ngoài giới hạn không được báo cho trang, giá trị vẫn là số hợp lệ gần nhất trước đó | giá trị thành giới hạn gần nhất và được báo cho trang | giống như khi rời ô |
| React Native, Flutter | như trên | như trên, và cả khi người dùng nhấn một control của package (React Native) hoặc chạm ra ngoài ô (Flutter), trước khi handler của nó chạy | giá trị là số hợp lệ gần nhất trước đó chứ không phải nội dung trong ô. Bạn hãy rời khỏi ô trước (`Keyboard.dismiss()`, `unfocus()`) rồi gửi sau lần render kế tiếp. Số đang gõ dở khi màn hình của nó đóng lại sẽ không được báo ra |
| Blade với Alpine | như trên, đối với `change` và `x-model` | nội dung thành giới hạn gần nhất | gửi đúng nội dung đã gõ |
| Blade không có JavaScript | không xử lý | không xử lý | gửi đúng nội dung đã gõ, vì `min` và `max` chỉ để trình đọc màn hình đọc lên |
| Svelte, Astro, HTML | không xử lý | không xử lý | đây là ô `type="number"` gốc nên trình duyệt chặn lần gửi và nêu lý do, trừ khi form có `novalidate` hoặc nút có `formnovalidate` |

- Với các package ở ba dòng đầu, nếu chính trang đưa vào một giá trị ngoài giới hạn, ô vẫn hiện giá trị đó. Giá trị chỉ bị sửa khi người dùng đi qua ô, kể cả khi họ không gõ gì.
- Nếu muốn rule hoặc server quyết định giá trị nào được phép, bạn hãy bỏ `min` và `max` rồi đưa giới hạn vào rule. Khi đó các nút tăng giảm và phím mũi tên cũng không còn giới hạn.

## Bước nhảy

Phím mũi tên lên và xuống tăng hoặc giảm giá trị theo `step`, nếu giữ Shift thì mỗi lần nhảy mười bước. Người dùng chuột có hai nút tăng giảm với cùng tác dụng. Hai nút này chỉ hiện khi rê chuột vào ô hoặc khi ô có focus, và phím Tab không dừng ở đó. Kết quả luôn giữ đúng số chữ số thập phân của `step` và không bao giờ hiện sai số nhị phân (0.1 + 0.2 là 0.3). Khi ô đang trống, bước đầu tiên đưa giá trị về `min`, còn nếu không có `min` thì đi một bước tính từ số không.

## Định dạng

`precision` cố định số chữ số thập phân được hiển thị. Khi ô không có focus, nội dung hiển thị do `formatter` tạo ra từ giá trị, ví dụ thêm đơn vị hoặc phân nhóm chữ số. Ngược lại, `parser` đổi nội dung người dùng gõ thành số. Nếu có `formatter` mà không có `parser`, người dùng sửa trên số thuần, và khi họ rời ô thì số lại được hiển thị theo `formatter`.

## Kiểu stepper

Với `look="stepper"`, nút trừ, ô nhập và nút cộng nằm trên một hàng có viền chung. Hai nút hình vuông, cao bằng ô nhập và luôn hiện, còn số được căn giữa. Trên điện thoại, bàn phím ảo mở ra ở dạng bàn phím số (`inputmode="numeric"` khi `precision` là 0, còn lại là `decimal`). Nút trừ bị vô hiệu hóa khi giá trị bằng `min`, nút cộng bị vô hiệu hóa khi giá trị bằng `max`. Nếu người dùng gõ một số ngoài giới hạn, số đó vẫn được đưa về giới hạn khi họ rời ô. Chiều rộng mặc định là 144px, và `class="w-full"` làm component lấp đầy một cột 320px ở mọi kích thước. Bạn có thể ẩn cả hai nút bằng `controls="false"`. Phím Tab không dừng ở hai nút này, nên cách dùng bàn phím vẫn như cũ (mũi tên lên và xuống trong ô).

## Trong biểu mẫu

Giống `i-input`, component báo cho form item mỗi khi giá trị thay đổi và khi ô mất focus, qua tùy chọn plugin `formField`. Thông báo lỗi của form item được gắn làm mô tả cho input gốc (`aria-describedby`).

## Kích thước

Component dùng thang kích thước chung của các ô nhập: `xs` 24px, `sm` 28px, `base` 32px (mặc định), `md` 36px, `lg` 40px. Chiều rộng là 90px, trừ khi một class trên phần tử gốc đặt giá trị khác, ví dụ `class="w-full"`.

## Lớp expressive

Khi có `data-motion="expressive"`, viền focus mở rộng dần từ 0 trong `duration-fast` (150ms) thay vì hiện ra ngay. Nếu không bật công tắc này, viền hiện ra như bình thường.
