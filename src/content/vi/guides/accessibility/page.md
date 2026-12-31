---
title: Khả năng truy cập và chuyển động
description: Cách iSPA Element được kiểm tra về thao tác bàn phím, ARIA, độ tương phản và giảm chuyển động, trên web và trong ứng dụng điện thoại.
---

Khả năng truy cập là một phần trong contract (bản mô tả cách hoạt động) của mỗi component ngay từ đầu, không phải phần bổ sung về sau. Contract liệt kê bảng phím, role và các thuộc tính ARIA, cùng chuyển động và cách component xử lý khi người dùng bật giảm chuyển động. Bạn xem được những mục này dưới dạng bảng ở trang của từng component, và bộ kiểm tra chất lượng đối chiếu component thật với chính các bảng đó.

Phần lớn trang này nói về các package web, còn [React Native và Flutter](#react-native-va-flutter) có mục riêng.

## Bộ kiểm tra gồm những gì

Các ví dụ của package Vue, Blade, React, HTML và Svelte được mở trên Chromium để kiểm tra các mục sau:

| Kiểm tra | Ý nghĩa |
| --- | --- |
| `light` và `dark` | Component render đúng ở cả hai theme. |
| `375px` | Không có thanh cuộn ngang ở chiều rộng điện thoại. |
| `keyboard` | Dùng được component chỉ bằng bàn phím và luôn nhìn thấy vòng focus. |
| `reduced-motion` | Khi giả lập giảm chuyển động, component kết thúc ở trạng thái cuối. |
| `axe` | axe-core không tìm thấy vi phạm nghiêm trọng nào. |
| `no-console-errors` | Ví dụ không ghi lỗi nào ra console. |

Trong mục Tham chiếu của mỗi trang component có danh sách những mục kiểm tra áp dụng cho component đó.

Với Vue, Blade, React, HTML và Svelte, bộ kiểm tra chạy mỗi khi mã nguồn thay đổi. Riêng các block Shopify được kiểm tra thủ công trước khi phát hành. Component Astro không có lượt kiểm tra riêng mà có một bài test so sánh HTML chúng sinh ra với các ví dụ của bản HTML.

## Bàn phím

Mỗi trang component có một bảng liệt kê các phím và tác dụng của chúng. Ví dụ, `Enter` và `Space` kích hoạt button, còn `ArrowLeft` và `ArrowRight` di chuyển lựa chọn trong segmented control. Một unit test đọc contract, nên nếu ai đó sửa bảng mà không sửa mã nguồn theo, build sẽ báo lỗi.

## Focus

Toàn bộ thư viện chỉ có một quy tắc focus, đặt trong token: `:focus-visible` nhận outline 2px màu `--color-focus`. Component không thêm class focus riêng và không bao giờ được xóa outline. Màu focus đủ tương phản trên cả bề mặt sáng lẫn tối.

## ARIA

Mục Khả năng truy cập của trang component nêu role và các thuộc tính mà component đặt, như `aria-disabled`, `aria-busy` và `aria-label`. Nếu một component có thể chỉ hiển thị icon, trang sẽ ghi rõ là cần có nhãn, ví dụ button chỉ có icon cần `ariaLabel`.

## Độ tương phản

Mọi cặp token văn bản và bề mặt đều được kiểm tra ở cả hai theme: 4.5:1 cho văn bản, và 3:1 cho văn bản cỡ lớn cùng các phần tử không phải văn bản. Nếu dùng bảng màu riêng, bạn hãy kiểm tra lại các cặp của mình theo hướng dẫn ở trang [Theming](/guides/theming).

## Giảm chuyển động

Token có một quy tắc nền: với `prefers-reduced-motion: reduce`, mọi animation và transition chỉ còn 0.01ms, nên mỗi trạng thái đến ngay vị trí cuối mà không có chuyển động. Ngoài ra, bảng Motion trên mỗi trang component ghi cách xử lý giảm chuyển động riêng của component đó, ví dụ "đổi trạng thái ngay lập tức".

[Lớp expressive](/guides/expressive) cũng tuân theo quy tắc này và không thêm chuyển động nào nằm ngoài phạm vi của nó.

## Trình duyệt và trình đọc màn hình

Các mục kiểm tra trên chỉ chạy trên Chromium, nên không thay được việc dùng thử với trình đọc màn hình hoặc trên Safari và Firefox. Bạn nên tự thử những trang quan trọng của mình ở đó.

Trước mỗi lần phát hành, một số nhóm bài test còn chạy trên Firefox và trên WebKit, engine của Safari. Bảng chi tiết có ở trang [Trình duyệt được hỗ trợ và giới hạn đã biết](/guides/browser-support).

## React Native và Flutter

Các bài test render từng component native rồi kiểm tra, không qua trình duyệt và không dùng axe:

| Kiểm tra | React Native | Flutter |
| --- | --- | --- |
| Độ tương phản của chữ, ở chế độ sáng và tối | Có | Có |
| Mỗi component thao tác được đều có tên | Có | Có |
| Vùng chạm 48 x 48 | | Có |
| Chữ lớn gấp đôi trên màn hình rộng 320 | | Có |

Bài test của React Native chạy mỗi khi mã nguồn thay đổi, còn bài test của Flutter được chạy thủ công trước khi phát hành.

Mỗi component cung cấp vai trò, trạng thái và tên của nó cho VoiceOver và TalkBack. Khi người dùng bật giảm chuyển động trên điện thoại, sheet và hộp thoại mở ra ngay lập tức.

Hiện chưa có ai nghe thử toàn bộ component bằng VoiceOver và TalkBack. Vì vậy, với những màn hình quan trọng, bạn nên tự nghe thử trước khi phát hành ứng dụng.

## Trang không có JavaScript

Khi trang do server tạo ra, component đã ở trạng thái cuối ngay trong HTML, nên người dùng đọc được trang trước khi script chạy. Ngoài việc đọc, những gì dùng được thì khác nhau theo từng package:

| Package | Trước khi script chạy, hoặc khi không có script |
| --- | --- |
| Blade | Trang đọc được và form gửi được giá trị. Directive reveal không bao giờ ẩn một phần tử đang hiển thị trên màn hình. |
| HTML, Astro, Svelte | Ô nhập, select và ô ngày là phần tử có sẵn của trình duyệt nên vẫn gửi được giá trị. [Trang HTML](/getting-started/html) liệt kê những gì còn thiếu ở từng loại component. |
| React trong Next.js | Trang đọc được, nhưng ô nhập chỉ phản hồi sau khi React khởi động. Modal và drawer không có trong HTML. |
| Vue | Ứng dụng render trang trong trình duyệt, nên chưa có gì hiển thị trước khi script chạy. Trang có thể được render trước trên server, như với Nuxt, nhưng bảng chọn đang mở và hộp thoại vẫn cần script. |
