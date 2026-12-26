---
title: Bắt đầu với iSPA Element
description: Thư viện component mã nguồn mở cho giao diện quản trị, website và ứng dụng điện thoại, dùng được với Vue, Laravel, React, Astro, Svelte, Shopify, Mendix, HTML thuần, React Native và Flutter.
---

iSPA Element là thư viện component mã nguồn mở (MIT) dành cho giao diện quản trị, website và ứng dụng điện thoại. Mã nguồn được đăng tại [github.com/iSPA-tech/ispa-element](https://github.com/iSPA-tech/ispa-element). Mọi package dùng chung một bộ design token, contract (bản mô tả hành vi) và công thức kiểu dáng. Nhờ vậy, một component trông và hoạt động giống nhau trong ứng dụng Vue, trong view Laravel và trên trang không dùng framework nào. Package React Native và Flutter theo cùng bộ token và contract đó, với view native.

## Bắt đầu từ đâu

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

## Thư viện gồm những gì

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

## Nguyên tắc

- **Contract đi trước.** Mỗi component có một contract liệt kê props, slot, event, bảng phím, thuộc tính ARIA và chuyển động. Một bài test và một cổng kiểm tra trên trình duyệt đối chiếu component với contract đó. Vì vậy các bảng trên trang component khớp với những gì code thực sự làm.
- **Token thay cho theme.** Màu, đường cong và thời lượng là các biến CSS trên web, và là một object theme trong React Native và Flutter. Bạn dùng bảng màu riêng bằng cách gán giá trị cho một vài tên ngữ nghĩa. Xem [Theming](/guides/theming).
- **Đọc được trước khi có JavaScript.** Khi server tạo ra trang, như với Blade, Next.js, Astro và SvelteKit, nội dung đã có trong HTML trước khi script chạy.
- **Mặc định tĩnh.** Lớp expressive, với chuyển động và chiều sâu phong phú hơn, là tùy chọn bạn tự bật. Xem [Lớp expressive](/guides/expressive).
- **Mặc định hỗ trợ truy cập.** Các component web được kiểm tra ở chế độ sáng và tối, ở 375px, chỉ bằng bàn phím, khi giảm chuyển động và bằng axe. Các component native có bài kiểm tra riêng. Xem [Khả năng truy cập và chuyển động](/guides/accessibility).

{% callout title="Phiên bản" %}
Số phiên bản đi theo lịch, gồm năm, tháng và thứ tự bản phát hành trong tháng, ví dụ `2026.12.12`. Các package của một bản phát hành có cùng số. Hãy cập nhật chúng cùng lúc.
{% /callout %}
