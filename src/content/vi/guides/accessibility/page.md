---
title: Khả năng truy cập và chuyển động
description: Cách iSPA Element được kiểm tra về thao tác bàn phím, ARIA, độ tương phản và giảm chuyển động, trên web và trong ứng dụng điện thoại.
---

Khả năng truy cập là một phần của contract (bản mô tả hành vi) của mỗi component, không phải việc làm thêm sau cùng. Một contract liệt kê bảng phím, role và thuộc tính ARIA. Nó cũng liệt kê chuyển động và cách xử lý khi người dùng bật giảm chuyển động. Các trang component trình bày những mục này dưới dạng bảng. Cổng kiểm tra chất lượng sẽ đối chiếu component thật với các bảng đó.

Phần lớn trang này nói về các package web. [React Native và Flutter](#react-native-va-flutter) có mục riêng.

## Cổng kiểm tra làm gì

Các ví dụ của package Vue, Blade, React, HTML và Svelte được mở trên Chromium và kiểm tra các mục sau:

| Kiểm tra | Ý nghĩa |
| --- | --- |
| `light` và `dark` | Component render đúng ở cả hai theme. |
| `375px` | Không có thanh cuộn ngang ở chiều rộng điện thoại. |
| `keyboard` | Có thể thao tác component chỉ bằng bàn phím. Vòng focus nhìn thấy được. |
| `reduced-motion` | Khi giả lập giảm chuyển động, component kết thúc ở trạng thái cuối. |
| `axe` | axe-core không tìm thấy vi phạm nghiêm trọng nào. |
| `no-console-errors` | Ví dụ không ghi lỗi nào ra console. |

Danh sách trên mỗi trang component, trong mục Tham chiếu, cho biết những mục kiểm tra nào áp dụng cho component đó.

Với Vue, Blade, React, HTML và Svelte, các bài kiểm tra chạy mỗi khi code thay đổi. Với các block Shopify, chúng được chạy thủ công trước khi phát hành. Component Astro không có lượt kiểm tra riêng: một bài test so sánh những gì chúng ghi ra với các ví dụ HTML.

## Bàn phím

Bảng bàn phím trên mọi trang component liệt kê các phím và tác dụng của chúng. Ví dụ, `Enter` và `Space` kích hoạt một button. `ArrowLeft` và `ArrowRight` di chuyển lựa chọn trong một segmented control. Một unit test đọc contract. Nếu bảng thay đổi mà code không đổi theo, build sẽ lỗi.

## Focus

Chỉ có một quy tắc focus, đặt trong token: `:focus-visible` nhận outline 2px màu `--color-focus`. Component không thêm class focus riêng, và không bao giờ được xóa outline. Màu focus đủ tương phản trên cả bề mặt sáng lẫn tối.

## ARIA

Mục Khả năng truy cập của trang component nêu role và các thuộc tính mà component đặt, như `aria-disabled`, `aria-busy` và `aria-label`. Với component có thể chỉ có icon, trang sẽ ghi rõ là cần có nhãn. Ví dụ, button chỉ có icon cần `ariaLabel`.

## Độ tương phản

Mọi cặp token văn bản và bề mặt đều được kiểm tra ở cả hai theme: 4.5:1 cho văn bản, và 3:1 cho văn bản cỡ lớn cùng các phần tử không phải văn bản. Nếu bạn ánh xạ bảng màu riêng, hãy kiểm tra lại các cặp của bạn. Xem [Theming](/guides/theming).

## Giảm chuyển động

Token có một quy tắc nền. Với `prefers-reduced-motion: reduce`, mọi animation và transition chỉ còn 0.01ms. Nhờ vậy mỗi trạng thái kết thúc ngay ở vị trí cuối, không có chuyển động. Bảng Motion trên mỗi trang component ghi cách xử lý giảm chuyển động riêng của component đó. Ví dụ: "đổi trạng thái ngay lập tức".

[Lớp expressive](/guides/expressive) cũng tuân theo quy tắc này. Lớp này không thêm chuyển động nào nằm ngoài phạm vi giới hạn đó.

## Trình duyệt và trình đọc màn hình

Các mục kiểm tra trên chỉ chạy trên Chromium. Chúng không thay thế việc dùng thử với trình đọc màn hình, hoặc trên Safari và Firefox. Với những trang quan trọng, bạn nên thử thêm ở những nơi đó.

Một số nhóm bài test còn chạy trên Firefox và trên WebKit, engine của Safari, trước mỗi lần phát hành. Trang [Trình duyệt được hỗ trợ và giới hạn đã biết](/guides/browser-support) có bảng chi tiết.

## React Native và Flutter

Các bài test vẽ từng component native rồi kiểm tra, không qua trình duyệt và không dùng axe:

| Kiểm tra | React Native | Flutter |
| --- | --- | --- |
| Độ tương phản của chữ, ở chế độ sáng và tối | Có | Có |
| Mỗi component thao tác được đều có tên | Có | Có |
| Vùng chạm 48 x 48 | | Có |
| Chữ lớn gấp đôi trên màn hình rộng 320 | | Có |

Bài test của React Native chạy mỗi khi code thay đổi. Bài test của Flutter được chạy thủ công trước khi phát hành.

Component cho VoiceOver và TalkBack biết vai trò, trạng thái và tên của nó. Khi người dùng bật giảm chuyển động trên điện thoại, sheet và hộp thoại mở ra ngay.

Hiện chưa có lượt nghe thử toàn bộ component bằng VoiceOver và TalkBack. Với những màn hình quan trọng, bạn nên nghe thử trước khi phát hành ứng dụng.

## Trang không có JavaScript

Khi server tạo ra trang, component đã ở trạng thái cuối ngay trong HTML, và người dùng đọc được trang trước khi script chạy. Những gì hoạt động được ngoài việc đọc thì khác nhau theo package:

| Package | Trước khi script chạy, hoặc khi không có script |
| --- | --- |
| Blade | Trang đọc được và form gửi được giá trị. Directive reveal không bao giờ ẩn một phần tử đã hiện trên màn hình. |
| HTML, Astro, Svelte | Ô nhập, select và ô ngày là phần tử có sẵn của trình duyệt và vẫn gửi giá trị. [Trang HTML](/getting-started/html) liệt kê những gì còn thiếu ở từng loại component. |
| React trong Next.js | Trang đọc được. Ô nhập phản hồi sau khi React khởi động. Modal và drawer không có trong HTML. |
| Vue | Ứng dụng dựng trang trên trình duyệt, nên chưa có gì hiện ra trước khi script chạy. Server có thể dựng trang trước, như với Nuxt; bảng chọn đang mở và hộp thoại vẫn cần script. |
