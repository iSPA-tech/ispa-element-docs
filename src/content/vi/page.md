---
title: Bắt đầu với iSPA Element
description: Thư viện component mã nguồn mở cho giao diện quản trị. Có adapter cho Vue và Blade + Alpine, cả hai chạy theo cùng một bộ contract (bản mô tả hành vi).
---

iSPA Element là thư viện component mã nguồn mở (MIT) dành cho giao diện quản trị. Mã nguồn được đăng tại [github.com/iSPA-tech/ispa-element](https://github.com/iSPA-tech/ispa-element). Thư viện có một bộ design token, các contract (bản mô tả hành vi) và quy tắc chuyển động dùng chung. Bộ này điều khiển hai adapter: adapter Vue 3 (`<i-button>`) và adapter Blade + Alpine cho Laravel (`<x-ispa::button>`). Hai adapter render ra cùng markup và cùng class Tailwind.

## Bắt đầu từ đâu

{% quick-links %}

{% quick-link title="Vue" icon="installation" href="/getting-started/vue" description="Cài adapter Vue 3, các token và dòng source của Tailwind." /%}

{% quick-link title="Blade + Alpine" icon="presets" href="/getting-started/blade" description="Dùng component trong view Laravel. Alpine lo phần hành vi." /%}

{% quick-link title="Chỉ dùng token" icon="theming" href="/getting-started/tokens" description="Lấy design token mà không cần component nào." /%}

{% quick-link title="Component" icon="plugins" href="/components" description="Toàn bộ component, kèm ví dụ chạy trực tiếp, props, bảng phím và ARIA." /%}

{% /quick-links %}

## Thư viện gồm những gì

| Package | Mục đích |
| --- | --- |
| `@ispa-tech/element-tokens` | Design token `@theme` cho Tailwind CSS 4: màu có giá trị sáng và tối, màu trạng thái, màu biểu đồ, chuyển động. Chỉ có CSS. |
| `@ispa-tech/element-contracts` | Các contract (trạng thái, bàn phím, ARIA, chuyển động), được kiểm tra theo JSON Schema. Các trang này được sinh ra từ chúng. |
| `@ispa-tech/element-core` | Logic TypeScript không phụ thuộc framework, dùng chung cho các adapter. |
| `@ispa-tech/element-vue` | Plugin Vue 3, resolver tự động import và các component. |
| `@ispa-tech/element-alpine` | Plugin Alpine.js 3: hành vi của các component Blade, cùng các directive reveal và count. |
| `ispa-tech/element-blade` | Package Composer chứa các component Blade. |

## Nguyên tắc

- **Contract đi trước.** Mỗi component có một contract. Contract liệt kê props, slot, event, bảng phím, thuộc tính ARIA và chuyển động. Một bài test và một cổng kiểm tra trên trình duyệt đối chiếu component với contract đó. Vì vậy các bảng trên trang component khớp với những gì code thực sự làm.
- **Token, không phải theme.** Màu, đường cong và thời lượng là các biến `@theme` của Tailwind. Mỗi site tự đặt bảng màu riêng bằng cách gán giá trị cho một vài tên ngữ nghĩa.
- **Đọc được trước khi có JavaScript.** Component Blade render trạng thái cuối ngay trên server. Trang dùng được ngay cả trước khi Alpine khởi động.
- **Mặc định tĩnh.** Lớp expressive, với chuyển động và chiều sâu phong phú hơn, là tùy chọn bạn tự bật. Xem [Lớp expressive](/guides/expressive).
- **Mặc định hỗ trợ truy cập.** Mọi component được kiểm tra ở chế độ sáng và tối, ở 375px, chỉ bằng bàn phím, khi giảm chuyển động và bằng axe. Xem [Khả năng truy cập và chuyển động](/guides/accessibility).

{% callout title="Phiên bản" %}
Các bản phát hành dùng số phiên bản theo lịch (`YYYY.M.N`, ví dụ `2026.12.0`). Khi chưa có bản ổn định, hãy cài bản prerelease từ dist-tag `next`.
{% /callout %}
