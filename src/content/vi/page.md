---
title: iSPA Element
description: Thư viện component mã nguồn mở cho các màn hình làm việc, dùng được với Vue, Laravel Blade, React, HTML thuần, Svelte, Astro, Shopify, Mendix, React Native và Flutter.
---

iSPA Element là thư viện component mã nguồn mở, dùng được với Vue, Laravel Blade, React, HTML thuần và một số framework khác. Thư viện miễn phí theo giấy phép MIT, và bạn không cần có iSPA CMS để sử dụng. Mã nguồn nằm tại [github.com/iSPA-tech/ispa-element](https://github.com/iSPA-tech/ispa-element). Các package dùng chung một bộ design token, contract (bản mô tả cách hoạt động) và công thức kiểu dáng, nên một component có giao diện và cách hoạt động như nhau dù bạn dùng Vue, Laravel hay không dùng framework nào. Package React Native và Flutter cũng theo bộ token và contract này, nhưng hiển thị bằng view native.

## Chọn framework của bạn

Thư viện có {% component-count platform="vue" /%} component. Vue có đủ tất cả, còn mỗi package khác có một phần trong số đó. Các package tuân theo cùng một bộ contract và luôn có chung số phiên bản:

| Framework | Component | Mức ưu tiên của dự án |
| --- | --- | --- |
| [Vue](/getting-started/vue) | {% component-count platform="vue" /%}, đủ mọi component | Thứ nhất |
| [Laravel Blade](/getting-started/blade) | {% component-count platform="blade" /%} | Thứ nhất |
| [React](/getting-started/react) | {% component-count platform="react" /%} | Thứ hai |
| [HTML](/getting-started/html) | {% component-count platform="html" /%} | Thứ hai |
| [Alpine.js](/getting-started/blade) | Plugin xử lý thao tác cho các component Blade | Thứ hai |
| [Svelte](/getting-started/svelte) | {% component-count platform="svelte" /%} | Bổ sung khi có dự án cần đến |
| [Astro](/getting-started/astro) | {% component-count platform="astro" /%} | Bổ sung khi có dự án cần đến |
| [Shopify](/getting-started/shopify) | Block cho trình chỉnh sửa theme | Bổ sung khi có dự án cần đến |
| [React Native](/getting-started/react-native) | {% component-count platform="react-native" /%} | Phát triển theo tiến độ riêng |
| [Flutter](/getting-started/flutter) | {% component-count platform="flutter" /%} | Phát triển theo tiến độ riêng |

Với Mendix, thư viện có [bộ widget cho Studio Pro](/getting-started/mendix). Nếu chưa biết đọc từ đâu, bạn hãy mở trang [Bắt đầu từ đâu](/getting-started/where-to-begin). Trang này chỉ rõ lối đi cho dự án Laravel có sẵn, dự án Vue mới, ứng dụng React và trang không dùng framework.

## Dùng thử một ứng dụng hoàn chỉnh

- [Quản lý thư viện](/showcase/library), làm bằng Vue: quầy mượn trả với phiếu mượn, trả sách, danh mục sách và bạn đọc.
- [Quản lý dự án và công việc](/showcase/projects), làm bằng React: công việc của một nhóm nhỏ, xem dưới dạng danh sách hoặc bảng cột.
- [Đăng ký khóa học](/showcase/courses), làm bằng Laravel Blade: khóa học, học viên, giới hạn số chỗ và danh sách chờ. Ứng dụng này cần server nên bạn phải chạy trên máy của mình.
- [Danh sách quản trị](https://examples-element.ispa.tech/demo/admin-list/?lang=vi), làm bằng Vue: một trang có bộ lọc, bảng và form chỉnh sửa, có tiếng Anh và tiếng Việt.

Dữ liệu trong các ứng dụng đều là giả định. Trang [Ứng dụng mẫu](/showcase) giới thiệu chi tiết từng ứng dụng và nơi lấy mã nguồn.

## Bắt đầu từ một trang chạy được

Có ba starter kit, dành cho Vue, React và Laravel Blade. Mỗi bộ là một trang danh sách nhỏ đã có tìm kiếm, phân trang, chỉnh sửa trong hộp thoại và đủ các trạng thái khi tải dữ liệu. Bạn chỉ cần một lệnh để tải mã nguồn về:

```bash
npx degit iSPA-tech/element-starters/vue my-app
```

Starter kit không có sẵn đăng nhập và phân quyền. Xem thêm ở trang [Starter kit](/starters).

Nếu muốn tự làm một trang như vậy từ thư mục trống, bạn có bài hướng dẫn cho [Vue](/guides/first-crud-vue), [React](/guides/first-crud-react), [Laravel Blade](/guides/first-crud-blade) và [HTML thuần](/guides/first-crud-html). Nếu dự án đã có sẵn nhiều trang, hãy đọc [Dùng trong dự án có CSS riêng](/guides/existing-project) hoặc [Thêm vào dự án Laravel có sẵn](/guides/existing-laravel). Khi chỉ cần một màn hình, bạn có thể chép từ [Mẫu giao diện](/patterns).

## Thư viện gồm những gì

Thư viện ra đời để phục vụ màn hình quản trị, nên phần được đầu tư nhiều nhất là bảng, form, bộ lọc, hộp thoại và thông báo. Xem [tất cả component](/components).

| Package | Mục đích |
| --- | --- |
| `@ispa-tech/element-vue` | Plugin Vue 3, resolver tự động import và các component. |
| `ispa-tech/element-blade` | Package Composer chứa các component Blade cho Laravel. |
| `@ispa-tech/element-alpine` | Plugin Alpine.js 3 xử lý thao tác cho các component Blade, kèm hai directive reveal và count. |
| `@ispa-tech/element-react` | Component cho React và cho App Router của Next.js. |
| `@ispa-tech/element-html` | Một file CSS và một file script cho trang không dùng framework. |
| `@ispa-tech/element-astro` | Component cho Astro. |
| `@ispa-tech/element-svelte` | Component cho Svelte 5 và SvelteKit. |
| `@ispa-tech/element-react-native` | Component cho ứng dụng React Native trên Android và iOS. |
| `ispa_element` | Bộ widget Flutter, đăng trên pub.dev. |
| `@ispa-tech/element-css` | CSS đã biên dịch sẵn, cho trang không dùng Tailwind. |
| `@ispa-tech/element-tokens` | Design token `@theme` cho Tailwind CSS 4: màu có giá trị sáng và tối, màu trạng thái, màu biểu đồ, chuyển động. Chỉ có CSS. |
| `@ispa-tech/element-contracts` | Các contract (trạng thái, bàn phím, ARIA, chuyển động), được kiểm tra theo JSON Schema. Trang của từng component được sinh ra từ các contract này. |
| `@ispa-tech/element-core` | Logic TypeScript không phụ thuộc framework, dùng chung cho các package. |
| `@ispa-tech/element-codemod` | Tìm các component Ant Design Vue trong dự án và viết lại thành iSPA Element. |
| [Theme app extension](/getting-started/shopify) | 26 block cho theme Shopify. |
| [Widget Mendix](/getting-started/mendix) | Pluggable widget cho web app Mendix. |

## Form và dữ liệu luôn chính xác

- **Kết quả tìm kiếm về muộn.** Với select tìm dữ liệu trên server, kết quả của từ khóa cũ nếu về muộn sẽ không bị hiển thị nhầm thành kết quả của từ khóa mới. Xem [Tìm kiếm trên server](/guides/upgrading#tim-kiem-tren-server).
- **Bấm lưu hai lần.** Khi nút gửi đang ở trạng thái loading, bấm thêm lần nữa hoặc nhấn Enter đều không gửi thêm yêu cầu. Trong hộp thoại, nút OK giữ trạng thái chờ cho đến khi promise của bạn hoàn tất. Dù vậy, server vẫn phải tự từ chối những yêu cầu trùng có thể gây hại. Xem [Form và hộp thoại khi đang lưu](/getting-started/vue#form-va-hop-thoai-khi-dang-luu).
- **Bộ gõ.** Khi người dùng nhấn Enter để chốt một từ tiếng Việt hoặc tiếng Trung, component không hiểu nhầm đó là lệnh chọn mục, lưu hay tìm kiếm. Xem [Bộ gõ](/guides/upgrading#bo-go).
- **Lỗi do server trả về.** Bản Vue đưa từng lỗi trong phản hồi 422 của Laravel về đúng trường, bản Blade lấy lỗi từ error bag, còn với React bạn truyền nội dung lỗi vào form item. Xem [Hiển thị lỗi từ server trong form](/guides/server-errors).

## Bàn phím và khả năng truy cập

Ví dụ của từng component web được mở trong Chromium để kiểm tra: chỉ dùng bàn phím, quét bằng axe-core, xem ở giao diện sáng và tối, thu trang về 375px và bật chế độ giảm chuyển động. Phần chưa được kiểm tra gồm Safari cài trên máy, iOS và các trình đọc màn hình như VoiceOver. Xem [Khả năng truy cập và chuyển động](/guides/accessibility).

## Dành cho coding agent

Package `@ispa-tech/element-contracts` chứa tên prop, event và slot của mọi component trên từng adapter web. Skill cho Claude Code và Codex dựa vào đó để tra tên theo đúng phiên bản bạn đang cài. Trang này cũng có bản Markdown và JSON, bắt đầu từ [llms.txt](https://element.ispa.tech/llms.txt). Xem [Sử dụng iSPA Element với AI Agent](/guides/ai-agents).

## Nguyên tắc

- **Viết contract trước, viết mã sau.** Contract của một component liệt kê prop, slot, event, các phím dùng được, thuộc tính ARIA và chuyển động. Mỗi component đều được đối chiếu với contract bằng test và bằng một lượt kiểm tra trên trình duyệt, vì vậy các bảng ở trang component phản ánh đúng những gì mã nguồn làm.
- **Đổi giao diện bằng token.** Màu sắc, đường cong chuyển động và thời lượng là các biến CSS trên web, còn trong React Native và Flutter là một object theme. Để dùng bảng màu riêng, bạn chỉ cần gán lại giá trị cho một số token ngữ nghĩa. Xem [Theming](/guides/theming).
- **Đọc được khi JavaScript chưa chạy.** Nếu trang do server tạo ra, như với Blade, Next.js, Astro và SvelteKit, nội dung đã nằm sẵn trong HTML trước khi script chạy.
- **Ít hiệu ứng theo mặc định.** Lớp expressive có chuyển động và chiều sâu phong phú hơn, nhưng chỉ hoạt động khi bạn chủ động bật. Xem [Lớp expressive](/guides/expressive).
- **Có sẵn hỗ trợ truy cập.** Component web được kiểm tra ở giao diện sáng và tối, ở 375px, khi chỉ dùng bàn phím, khi giảm chuyển động và bằng axe. Component native có bộ kiểm tra riêng. Xem [Khả năng truy cập và chuyển động](/guides/accessibility).

## Những điều nên biết trước khi chọn

- Mọi component đều đang ở giai đoạn beta. Component đã được phát hành và kiểm tra, nhưng tên gọi và cách hoạt động vẫn có thể thay đổi giữa các phiên bản. Xem [Tình trạng và hỗ trợ](/support).
- Số component ở mỗi package một khác. React, HTML, Svelte và Astro có đủ những component mà phần lớn các trang cần, nhưng chưa có menu, upload hay biểu đồ.
- Bản Blade chưa có biểu đồ. Bản React có hook cho form nhưng không có component form. Bảng chuyển sang dạng xếp dọc trên điện thoại chỉ có ở Vue, React và Blade.
- Số phiên bản gồm năm, tháng và số thứ tự, không theo semantic version. Bạn nên cài cố định một phiên bản và đọc [ghi chú nâng cấp](/guides/upgrading) trước khi đổi sang bản khác.
- Việc kiểm thử tự động chỉ chạy trên Chromium. Bạn nên mở thử các trang quan trọng của mình trên Safari và Firefox. Xem [Trình duyệt được hỗ trợ và giới hạn đã biết](/guides/browser-support).
- Từ bản 2026.12.27, component Vue đã render được trên server, nhưng chưa có ứng dụng Nuxt nào được thử.

Các package trong cùng một lần phát hành có chung số phiên bản. Khi nâng cấp, hãy đổi tất cả cùng lúc.

## Mã nguồn mở, giấy phép MIT

Bạn được dùng thư viện trong dự án thương mại, được chỉnh sửa và phân phối lại. Nếu muốn tham gia, bạn có thể [báo lỗi](https://github.com/iSPA-tech/ispa-element/issues/new/choose) hoặc đọc [cách đóng góp](https://github.com/iSPA-tech/ispa-element/blob/main/CONTRIBUTING.md).
