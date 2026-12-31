---
title: Trình duyệt được hỗ trợ và giới hạn đã biết
description: Các package web cần trình duyệt nào, phần nào đã được kiểm thử và trên trình duyệt nào, phần nào chưa ai kiểm thử, và những gì thư viện chưa làm được.
---

Nội dung trang này áp dụng cho phiên bản 2026.12.28 và tách riêng ba phần: trình duyệt mà package cần, những gì đã được kiểm thử và những gì chưa.

## Yêu cầu của các package

| Package | Trình duyệt |
| --- | --- |
| React, HTML thuần, Astro, Svelte và CSS đã biên dịch sẵn | Chrome 114, Firefox 128, Safari 17 trở lên |
| Vue và Blade | Tối thiểu [các trình duyệt mà Tailwind CSS 4 hỗ trợ](https://tailwindcss.com/docs/compatibility) |

Đây là các phiên bản thấp nhất mà mã nguồn nhắm đến, không có nghĩa là mọi component đều đã được thử trên những trình duyệt này.

Với collapse HTML thuần có các panel dùng chung `name`, từ Chrome 120, Firefox 130 và Safari 17.2 trở đi, mỗi lúc chỉ có một panel mở. Ở các bản cũ hơn, nhiều panel có thể cùng mở.

## Những gì đã được kiểm thử

Các bài test đều chạy tự động. Firefox và WebKit ở đây là các bản build đi kèm công cụ kiểm thử Playwright, trong đó WebKit là engine của Safari chứ không phải chính trình duyệt Safari.

| Nội dung kiểm thử | Chromium | Firefox | WebKit |
| --- | --- | --- | --- |
| Mọi ví dụ của Vue, React, Blade, HTML và Svelte: sáng và tối, 375 px, bàn phím, giảm chuyển động, axe | Sau mỗi thay đổi | Không | Không |
| Dữ liệu mà ô nhập và form gửi đi, chẳng hạn ngày gõ tay, phản hồi đến muộn và gửi hai lần | Sau mỗi thay đổi | Trước khi phát hành | Trước khi phát hành |
| Các hộp thoại chồng lên nhau: focus, Tab, Escape | Sau mỗi thay đổi | Trước khi phát hành | Trước khi phát hành |
| Bảng trong một khung hẹp, và form hook của React | Sau mỗi thay đổi | Trước khi phát hành | Trước khi phát hành |

Các lần chạy trên Firefox và WebKit cho thấy một điểm khác biệt là thao tác Shift+Tab trong Firefox, được mô tả ở phần dưới. Sáu trường hợp thuộc dòng thứ hai, chẳng hạn các trường hợp về bộ nhớ đệm trang, chỉ chạy trên Chromium.

Các [starter kit](/starters), các ứng dụng ở trang [Ứng dụng mẫu](/showcase) và các bài hướng dẫn trong tài liệu này mới chỉ được thử trên Chromium. Riêng bài hướng dẫn với [HTML thuần](/guides/first-crud-html) có trang hoàn chỉnh đã được thử thêm trên Firefox và WebKit.

## Những gì chưa được kiểm thử

- Safari cài trên máy, và mọi trình duyệt trên iPhone hoặc iPad.
- Trình đọc màn hình, chẳng hạn VoiceOver và NVDA.
- Bàn phím và bộ gõ của hệ điều hành, chẳng hạn Telex, UniKey và Gboard. Các bài test chỉ giả lập event của chúng.
- Trình quản lý mật khẩu và tính năng tự điền của trình duyệt. Các phần này cũng chỉ được giả lập.
- Package React Native và Flutter trên điện thoại thật. Chúng mới được thử trên simulator.
- Ứng dụng Nuxt. Component mới chỉ được thử với bộ render trên server của Vue.

"Chưa được kiểm thử" không có nghĩa là "bị lỗi". Bạn hãy thử những trang quan trọng trên trình duyệt và thiết bị mà người dùng của mình sử dụng, rồi [báo lại những gì phát hiện được](https://github.com/iSPA-tech/ispa-element/issues/new/choose).

## Giới hạn đã biết

**Trình duyệt**

- Trong Firefox, nếu nhấn Shift+Tab khi đang ở phần tử đầu tiên nhận focus của hộp thoại trên cùng, focus sẽ rời hộp thoại một bước và chuyển đến thanh công cụ của trình duyệt. Thẻ `<dialog>` gốc cũng hoạt động như vậy. Focus không đi vào trang phía sau.

**Component**

- Chỉ Vue có đủ mọi component. React, HTML thuần, Astro và Svelte chưa có menu, dropdown, upload và biểu đồ, còn Blade chưa có biểu đồ. Mỗi [trang component](/components) ghi rõ component đó có trên những nền tảng nào.
- Bản React có hook `useIspaForm` cho form nhưng không có component form, xem [Form trong React](/guides/react-form). HTML, Svelte và Astro kiểm tra các trường bằng những gì trình duyệt có sẵn.
- Ở Vue, React và Blade, select có thể lấy lựa chọn từ server trong lúc người dùng gõ. HTML, Svelte và Astro chưa làm được điều này.
- Date picker chỉ đọc được đúng định dạng mà nó hiển thị, trừ khi bạn khai báo thêm định dạng khác, việc mà Vue, React và Blade làm được. Xem [Ngày và giờ](/guides/dates#cac-dinh-dang-khac-khi-go).
- Mỗi cột trong bảng chỉ có một con số chiều rộng, dùng chung cho mọi kích thước màn hình. Ở Vue, React và Blade, bảng hẹp có thể [xếp dọc hoặc thu gọn cột](/guides/responsive-table), còn ở các package khác thì bảng cuộn ngang.
- Livewire chưa được hỗ trợ chính thức. Trong một component Livewire, select hoặc switch cần có `wire:ignore`, xem [giới hạn nêu trong hướng dẫn cho Laravel](/guides/existing-laravel#gioi-han-da-biet).

**Form**

- Button đang ở trạng thái loading và `send-once` chặn được phần lớn trường hợp gửi hai lần, nhưng không chặn được lệnh `form.submit()` trong script. Ở những chỗ mà dữ liệu trùng gây hại, server phải tự từ chối yêu cầu trùng.
- Trong Vue, nếu script gửi form khi người dùng đang gõ dở một từ bằng bộ gõ, form sẽ gửi nội dung có trước từ đó.

**Dự án**

- Package Vue và Blade cần Tailwind CSS 4.2. CSS đã biên dịch sẵn thì dùng được cả bên cạnh Tailwind CSS 3, xem [Phiên bản Tailwind](/guides/existing-project#phien-ban-tailwind).
- Ở Vue, style của component do bước build Tailwind của bạn tạo ra cho cả package. Vue không có entry mang style của từng component như `/styled` của [React](/getting-started/react#chi-nap-phan-style-ban-dung).
- Số phiên bản gồm năm, tháng và số thứ tự, không theo semantic version. Những gì thay đổi được liệt kê ở trang [Nâng cấp](/guides/upgrading).
