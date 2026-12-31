---
title: Trình duyệt được hỗ trợ và giới hạn đã biết
description: Các package web cần trình duyệt nào, phần nào đã được kiểm thử trên trình duyệt nào, phần nào chưa ai kiểm thử, và những gì thư viện chưa làm được.
---

Trang này nói về phiên bản 2026.12.27. Nội dung được chia thành ba phần riêng: những gì package cần, những gì đã được kiểm thử và những gì chưa.

## Yêu cầu của các package

| Package | Trình duyệt |
| --- | --- |
| React, HTML thuần, Astro, Svelte và CSS dựng sẵn | Chrome 114, Firefox 128, Safari 17 trở lên |
| Vue và Blade | Tối thiểu [các trình duyệt mà Tailwind CSS 4 hỗ trợ](https://tailwindcss.com/docs/compatibility) |

Đây là các phiên bản thấp nhất mà mã nguồn hướng đến. Đây không phải là danh sách trình duyệt đã được dùng để thử mọi component.

Với collapse HTML thuần có các panel dùng chung `name`, mỗi lúc chỉ một panel mở từ Chrome 120, Firefox 130 và Safari 17.2. Ở các bản cũ hơn, nhiều panel có thể cùng mở.

## Những gì đã được kiểm thử

Các bài test chạy tự động. Firefox và WebKit là các bản build của công cụ kiểm thử Playwright. WebKit là engine của Safari, không phải chính trình duyệt Safari.

| Nội dung kiểm thử | Chromium | Firefox | WebKit |
| --- | --- | --- | --- |
| Mọi ví dụ của Vue, React, Blade, HTML và Svelte: sáng và tối, 375 px, bàn phím, giảm chuyển động, axe | Sau mỗi thay đổi | Không | Không |
| Những gì trường và form gửi đi, chẳng hạn ngày gõ tay, phản hồi đến muộn và gửi hai lần | Sau mỗi thay đổi | Trước khi phát hành | Trước khi phát hành |
| Các hộp thoại chồng lên nhau: focus, Tab, Escape | Sau mỗi thay đổi | Trước khi phát hành | Trước khi phát hành |

Các lần chạy trên Firefox và WebKit phát hiện một điểm khác biệt: thao tác Shift+Tab trong Firefox, được mô tả ở phần dưới. Sáu trường hợp ở dòng thứ hai, chẳng hạn các trường hợp về bộ nhớ đệm trang, chỉ chạy trên Chromium.

Các [starter kit](/starters), các ứng dụng trong trang [Ứng dụng mẫu](/showcase) và các bài hướng dẫn của trang tài liệu này chỉ được thử trên Chromium.

## Những gì chưa được kiểm thử

- Safari cài trên máy, và mọi trình duyệt trên iPhone hoặc iPad.
- Trình đọc màn hình, chẳng hạn VoiceOver và NVDA.
- Bàn phím và bộ gõ của hệ điều hành, chẳng hạn Telex, UniKey và Gboard. Các bài test chỉ mô phỏng event của chúng.
- Trình quản lý mật khẩu và tính năng tự điền của trình duyệt. Các phần này cũng chỉ được mô phỏng.
- Ứng dụng Nuxt. Component chỉ được thử với bộ render server của Vue.

"Chưa được kiểm thử" không có nghĩa là "bị lỗi". Hãy thử những trang quan trọng trên trình duyệt và thiết bị mà người dùng của bạn sử dụng, và [báo lại những gì bạn phát hiện](https://github.com/iSPA-tech/ispa-element/issues/new/choose).

## Giới hạn đã biết

**Trình duyệt**

- Trong Firefox, khi nhấn Shift+Tab từ điều khiển đầu tiên của hộp thoại trên cùng, focus rời hộp thoại một bước và chuyển đến thanh công cụ của trình duyệt. Thẻ `<dialog>` gốc cũng hoạt động như vậy. Focus không đi vào trang phía sau.

**Component**

- Chỉ Vue có đủ mọi component. React, HTML thuần, Astro và Svelte chưa có menu, dropdown, upload và biểu đồ. Blade chưa có biểu đồ. Mỗi [trang component](/components) ghi rõ các nền tảng có component đó.
- React không có component form để kiểm tra các trường. `IFormItem` hiện thông báo mà bạn truyền vào, xem [Hiển thị lỗi từ server trong form](/guides/server-errors#react).
- Select có thể lấy tùy chọn từ server trong lúc người dùng gõ ở Vue và React, nhưng chưa làm được ở Blade, HTML, Svelte và Astro.
- Date picker chỉ đọc được đúng định dạng mà nó hiện, xem [Ngày và giờ](/guides/dates).
- Chiều rộng của một cột trong bảng là một con số dùng chung cho mọi chiều rộng màn hình.

**Form**

- Button đang ở trạng thái xử lý và `send-once` chặn phần lớn trường hợp gửi hai lần. Lệnh `form.submit()` trong script không bị chặn. Ở những chỗ mà dữ liệu trùng gây hại, server phải từ chối yêu cầu trùng.
- Trong Vue, nếu script gửi form khi người dùng đang gõ dở một từ bằng bộ gõ, form gửi nội dung có trước từ đó.

**Dự án**

- CSS dựng sẵn không qua được bước build của Tailwind CSS 3, xem [Xử lý sự cố](/guides/troubleshooting#tailwind-css-3-dung-o).
- Số phiên bản được đặt theo ngày tháng, không phải semantic version. Trang [Nâng cấp](/guides/upgrading) liệt kê những gì thay đổi.
