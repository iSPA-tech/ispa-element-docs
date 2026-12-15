---
title: Bắt đầu với iSPA Element
description: Thư viện component mã nguồn mở cho giao diện quản trị, với adapter Vue và Blade + Alpine cùng chạy theo một bộ contract (hợp đồng hành vi).
---

iSPA Element là thư viện component mã nguồn mở (MIT) dành cho giao diện quản trị, được công bố tại [github.com/iSPA-tech/ispa-element](https://github.com/iSPA-tech/ispa-element). Một bộ design token, contract (hợp đồng hành vi) và quy tắc chuyển động điều khiển hai adapter: adapter Vue 3 (`<i-button>`) và adapter Blade + Alpine cho Laravel (`<x-ispa::button>`). Cả hai cùng render ra markup và các class Tailwind giống nhau.

## Bắt đầu từ đâu

{% quick-links %}

{% quick-link title="Vue" icon="installation" href="/getting-started/vue" description="Cài adapter Vue 3, các token và dòng source của Tailwind." /%}

{% quick-link title="Blade + Alpine" icon="presets" href="/getting-started/blade" description="Dùng các component trong view Laravel, với Alpine xử lý hành vi." /%}

{% quick-link title="Chỉ dùng token" icon="theming" href="/getting-started/tokens" description="Lấy các design token mà không cần component nào." /%}

{% quick-link title="Component" icon="plugins" href="/components" description="Toàn bộ component, kèm ví dụ trực tiếp, props, bảng phím và ARIA." /%}

{% /quick-links %}

## Thư viện gồm những gì

| Package | Mục đích |
| --- | --- |
| `@ispa-tech/element-tokens` | Design token `@theme` cho Tailwind CSS 4: màu có giá trị sáng và tối, màu trạng thái, màu biểu đồ, chuyển động. Chỉ có CSS. |
| `@ispa-tech/element-contracts` | Các contract (trạng thái, bàn phím, ARIA, chuyển động) được kiểm tra theo JSON Schema. Các trang này được sinh ra từ chúng. |
| `@ispa-tech/element-core` | Logic TypeScript không phụ thuộc framework, dùng chung cho các adapter. |
| `@ispa-tech/element-vue` | Plugin Vue 3, resolver tự động import và các component. |
| `@ispa-tech/element-alpine` | Plugin Alpine.js 3: hành vi của các component Blade, cùng các directive reveal và count. |
| `ispa-tech/element-blade` | Package Composer chứa các component Blade. |
| `@ispa-tech/element-codemod` | Chuyển một ứng dụng Vue từ Ant Design Vue sang iSPA Element. |

## Nguyên tắc

- **Contract đi trước.** Mỗi component có một contract liệt kê props, slot, event, bảng phím, thuộc tính ARIA và chuyển động. Một bài test và một cổng kiểm tra trên trình duyệt đối chiếu component với contract đó, nên các bảng trên trang component phản ánh đúng những gì code làm.
- **Token, không phải theme.** Màu sắc, đường cong và thời lượng là các biến `@theme` của Tailwind. Mỗi site ánh xạ bảng màu riêng bằng cách đặt một vài tên ngữ nghĩa.
- **Đọc được trước khi có JavaScript.** Các component Blade render trạng thái cuối ngay trên server. Trang hoạt động được trước khi Alpine khởi động.
- **Mặc định điềm tĩnh.** Lớp expressive, với chuyển động và chiều sâu phong phú hơn, là tùy chọn bật thêm. Xem [Lớp expressive](/guides/expressive).
- **Mặc định hỗ trợ truy cập.** Mọi component đều được kiểm tra ở chế độ sáng và tối, ở 375px, chỉ bằng bàn phím, khi giảm chuyển động và bằng axe. Xem [Khả năng truy cập và chuyển động](/guides/accessibility).

{% callout title="Phiên bản" %}
Các bản phát hành dùng phiên bản theo lịch (`YYYY.M.N`, ví dụ `2026.12.0`). Khi chưa có bản ổn định, hãy cài bản prerelease từ dist-tag `next`.
{% /callout %}
