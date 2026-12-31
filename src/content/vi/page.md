---
title: iSPA Element
description: Thư viện component mã nguồn mở cho các màn hình làm việc, dùng được với Vue, Laravel Blade, React, HTML thuần, Svelte, Astro, Shopify, Mendix, React Native và Flutter.
---

iSPA Element là thư viện component mã nguồn mở cho Vue, Laravel Blade, React, HTML thuần và một số framework khác. Thư viện miễn phí theo giấy phép MIT và không cần iSPA CMS. Mã nguồn được đăng tại [github.com/iSPA-tech/ispa-element](https://github.com/iSPA-tech/ispa-element). Mọi package dùng chung một bộ design token, contract (bản mô tả hành vi) và công thức kiểu dáng. Nhờ vậy, một component trông và hoạt động giống nhau trong ứng dụng Vue, trong view Laravel và trên trang không dùng framework nào. Package React Native và Flutter theo cùng bộ token và contract đó, với view native.

## Chọn framework của bạn

Mọi package đều theo cùng bộ contract và có cùng số phiên bản, nhưng số component không giống nhau:

| Framework | Component | Mức ưu tiên của dự án |
| --- | --- | --- |
| [Vue](/getting-started/vue) | {% component-count platform="vue" /%}, đủ mọi component | Thứ nhất |
| [Laravel Blade](/getting-started/blade) | {% component-count platform="blade" /%} | Thứ nhất |
| [React](/getting-started/react) | {% component-count platform="react" /%} | Thứ hai |
| [HTML](/getting-started/html) | {% component-count platform="html" /%} | Thứ hai |
| [Alpine.js](/getting-started/blade) | Phần hành vi của các component Blade | Thứ hai |
| [Svelte](/getting-started/svelte) | {% component-count platform="svelte" /%} | Theo nhu cầu của dự án |
| [Astro](/getting-started/astro) | {% component-count platform="astro" /%} | Theo nhu cầu của dự án |
| [Shopify](/getting-started/shopify) | Block cho trình chỉnh sửa theme | Theo nhu cầu của dự án |
| [React Native](/getting-started/react-native) | {% component-count platform="react-native" /%} | Có lộ trình riêng |
| [Flutter](/getting-started/flutter) | {% component-count platform="flutter" /%} | Có lộ trình riêng |

{% quick-links %}

{% quick-link title="Chọn package" icon="lightbulb" href="/getting-started/packages" description="Mỗi package cần gì, có bao nhiêu component và khác nhau ở đâu." /%}

{% quick-link title="Component" icon="plugins" href="/components" description="Toàn bộ component, kèm ví dụ chạy trực tiếp, props, bảng phím và ARIA." /%}

{% quick-link title="Vue" icon="installation" href="/getting-started/vue" description="Đủ mọi component, dùng chung bản build Tailwind của ứng dụng." /%}

{% quick-link title="Blade + Alpine" icon="presets" href="/getting-started/blade" description="Component cho view Laravel. Alpine lo phần hành vi." /%}

{% quick-link title="React và Next.js" icon="installation" href="/getting-started/react" description="Component có CSS dựng sẵn, dùng được trong client và server component." /%}

{% quick-link title="HTML thuần" icon="presets" href="/getting-started/html" description="Một file CSS và một file script, không cần bước build." /%}

{% quick-link title="Astro" icon="installation" href="/getting-started/astro" description="HTML thuần tạo từ server, chỉ kèm phần CSS mà trang cần." /%}

{% quick-link title="Svelte và SvelteKit" icon="installation" href="/getting-started/svelte" description="Component cho Svelte 5, có binding và form action." /%}

{% quick-link title="Shopify" icon="presets" href="/getting-started/shopify" description="26 block cho trình chỉnh sửa giao diện, đặt trong app của bạn." /%}

{% quick-link title="Mendix" icon="presets" href="/getting-started/mendix" description="Pluggable widget cho Studio Pro." /%}

{% quick-link title="React Native" icon="installation" href="/getting-started/react-native" description="Component native cho Android và iOS, có hoặc không có Expo." /%}

{% quick-link title="Flutter" icon="installation" href="/getting-started/flutter" description="Widget cho ứng dụng Material, Cupertino hoặc không dùng cả hai." /%}

{% /quick-links %}

## Dùng thử một ứng dụng hoàn chỉnh

- [Quản lý thư viện](https://element.ispa.tech/showcase/library/): quầy mượn trả sách với phiếu mượn, trả sách, danh mục sách và bạn đọc. Ứng dụng chạy trong trình duyệt với dữ liệu giả định và server giả lập.
- [Danh sách quản trị](https://examples-element.ispa.tech/demo/admin-list/?lang=vi): bộ lọc, bảng, form chỉnh sửa, cùng các tình huống yêu cầu chậm và lỗi. Giao diện có tiếng Anh và tiếng Việt.

Trang [Ứng dụng mẫu](/showcase) giới thiệu từng ứng dụng và mã nguồn.

## Bắt đầu từ một trang chạy được

Ba starter kit dành cho Vue, React và Laravel Blade có sẵn một danh sách nhỏ với tìm kiếm, phân trang, chỉnh sửa trong hộp thoại và đủ các trạng thái tải dữ liệu. Bạn chép về bằng một lệnh:

```bash
npx degit iSPA-tech/element-starters/vue my-app
```

Starter kit chưa có đăng nhập và phân quyền. Xem [Starter kit](/starters).

Để tự xây dựng một trang như vậy từ thư mục trống, hãy làm theo bài hướng dẫn: [Vue](/guides/first-crud-vue), [React](/guides/first-crud-react) hoặc [Laravel Blade](/guides/first-crud-blade).

## Thư viện gồm những gì

Thư viện được xây dựng trước hết cho màn hình quản trị, vì vậy bảng, form, bộ lọc, hộp thoại và thông báo được đầu tư nhiều nhất. Xem [tất cả component](/components).

| Package | Mục đích |
| --- | --- |
| `@ispa-tech/element-vue` | Plugin Vue 3, resolver tự động import và các component. |
| `ispa-tech/element-blade` | Package Composer chứa các component Blade cho Laravel. |
| `@ispa-tech/element-alpine` | Plugin Alpine.js 3: hành vi của các component Blade, cùng các directive reveal và count. |
| `@ispa-tech/element-react` | Component cho React và cho App Router của Next.js. |
| `@ispa-tech/element-html` | Một file CSS và một file script cho trang không dùng framework. |
| `@ispa-tech/element-astro` | Component cho Astro. |
| `@ispa-tech/element-svelte` | Component cho Svelte 5 và SvelteKit. |
| `@ispa-tech/element-react-native` | Component cho ứng dụng React Native trên Android và iOS. |
| `ispa_element` | Bộ widget Flutter, đăng trên pub.dev. |
| `@ispa-tech/element-css` | Kiểu dáng dưới dạng CSS dựng sẵn, cho trang không có Tailwind. |
| `@ispa-tech/element-tokens` | Design token `@theme` cho Tailwind CSS 4: màu có giá trị sáng và tối, màu trạng thái, màu biểu đồ, chuyển động. Chỉ có CSS. |
| `@ispa-tech/element-contracts` | Các contract (trạng thái, bàn phím, ARIA, chuyển động), được kiểm tra theo JSON Schema. Trang của từng component được sinh ra từ các contract này. |
| `@ispa-tech/element-core` | Logic TypeScript không phụ thuộc framework, dùng chung cho các package. |
| `@ispa-tech/element-codemod` | Tìm các component Ant Design Vue trong dự án và viết lại thành iSPA Element. |
| [Theme app extension](/getting-started/shopify) | 26 block cho theme Shopify. |
| [Widget Mendix](/getting-started/mendix) | Pluggable widget cho web app Mendix. |

## Form và dữ liệu luôn chính xác

- **Kết quả đến muộn.** Khi select tìm dữ liệu trên server, kết quả của từ khóa trước không được đưa ra như kết quả của từ khóa mới. Xem [Tìm kiếm trên server](/guides/upgrading#tim-kiem-tren-server).
- **Lưu hai lần.** Khi nút gửi đang ở trạng thái loading, lần bấm thứ hai hoặc phím Enter không gửi thêm yêu cầu. Trong hộp thoại, nút OK giữ trạng thái chờ đến khi promise của bạn kết thúc. Server vẫn cần từ chối những yêu cầu trùng có thể gây hại. Xem [Form và hộp thoại khi đang lưu](/getting-started/vue#form-va-hop-thoai-khi-dang-luu).
- **Bộ gõ.** Phím Enter dùng để kết thúc một từ tiếng Việt hoặc tiếng Trung không đồng thời chọn mục, lưu hay tìm kiếm. Xem [Bộ gõ](/guides/upgrading#bo-go).
- **Lỗi từ server.** Bản Vue đặt lỗi trong phản hồi 422 của Laravel vào đúng trường, bản Blade đọc lỗi từ error bag, còn với React bạn truyền nội dung lỗi vào form item. Xem [Hiển thị lỗi từ server trong form](/guides/server-errors).

## Bàn phím và khả năng truy cập

Ví dụ của từng component web được mở trong Chromium để kiểm tra chỉ bằng bàn phím, bằng axe-core, ở giao diện sáng và tối, ở chiều rộng 375px và khi giảm chuyển động. Safari cài trên máy, iOS và các trình đọc màn hình như VoiceOver chưa nằm trong phần kiểm tra này. Xem [Khả năng truy cập và chuyển động](/guides/accessibility).

## Dành cho coding agent

Package `@ispa-tech/element-contracts` chứa tên props, event và slot của mọi component trên từng adapter web. Skill cho Claude Code và Codex tra cứu các tên đó theo đúng phiên bản đã cài. Nội dung trang này cũng có dưới dạng Markdown và JSON, bắt đầu từ [llms.txt](https://element.ispa.tech/llms.txt). Xem [Sử dụng iSPA Element với AI Agent](/guides/ai-agents).

## Nguyên tắc

- **Contract đi trước.** Mỗi component có một contract liệt kê props, slot, event, bảng phím, thuộc tính ARIA và chuyển động. Một bài test và một cổng kiểm tra trên trình duyệt đối chiếu component với contract đó. Vì vậy các bảng trên trang component khớp với những gì code thực sự làm.
- **Token thay cho theme.** Màu, đường cong và thời lượng là các biến CSS trên web, và là một object theme trong React Native và Flutter. Bạn dùng bảng màu riêng bằng cách gán giá trị cho một vài tên ngữ nghĩa. Xem [Theming](/guides/theming).
- **Đọc được trước khi có JavaScript.** Khi server tạo ra trang, như với Blade, Next.js, Astro và SvelteKit, nội dung đã có trong HTML trước khi script chạy.
- **Mặc định tĩnh.** Lớp expressive, với chuyển động và chiều sâu phong phú hơn, là tùy chọn bạn tự bật. Xem [Lớp expressive](/guides/expressive).
- **Mặc định hỗ trợ truy cập.** Các component web được kiểm tra ở chế độ sáng và tối, ở 375px, chỉ bằng bàn phím, khi giảm chuyển động và bằng axe. Các component native có bài kiểm tra riêng. Xem [Khả năng truy cập và chuyển động](/guides/accessibility).

## Những điều nên biết trước khi chọn

- Các adapter không giống nhau. React, HTML, Svelte và Astro có những component mà phần lớn trang web cần, nhưng chưa có menu, upload hay biểu đồ.
- Blade chưa có biểu đồ. React không có component form tự kiểm tra dữ liệu, mà hiển thị lỗi do thư viện form của dự án cung cấp.
- Số phiên bản được đặt theo ngày tháng, không phải semantic version. Bạn nên ghim đúng một phiên bản và đọc [ghi chú nâng cấp](/guides/upgrading) trước khi đổi.
- Kiểm thử trên trình duyệt chạy bằng Chromium. Với những trang quan trọng, bạn nên mở thử trên Safari và Firefox. Xem [Trình duyệt được hỗ trợ và giới hạn đã biết](/guides/browser-support).
- Component Vue được làm cho ứng dụng chạy trong trình duyệt. Việc render phía server chưa được kiểm thử.

{% callout title="Phiên bản" %}
Số phiên bản đi theo lịch, gồm năm, tháng và thứ tự bản phát hành trong tháng, ví dụ `2026.12.26`. Các package của một bản phát hành có cùng số. Hãy cập nhật chúng cùng lúc.
{% /callout %}

## Mã nguồn mở, giấy phép MIT

Bạn được dùng trong dự án thương mại, chỉnh sửa và phân phối lại. Bạn có thể [báo lỗi](https://github.com/iSPA-tech/ispa-element/issues/new/choose) hoặc đọc [cách đóng góp](https://github.com/iSPA-tech/ispa-element/blob/main/CONTRIBUTING.md).
