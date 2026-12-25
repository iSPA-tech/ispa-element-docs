---
title: Bắt đầu với Shopify
description: Đưa 26 block của iSPA Element vào một app Shopify để người bán thêm vào theme ngay trong trình chỉnh sửa giao diện.
---

Bản dành cho Shopify là một theme app extension gồm 26 block. Người bán thêm block vào bất kỳ theme Online Store 2.0 nào trong trình chỉnh sửa giao diện, ở mục Apps, rồi chỉnh chữ và màu ngay tại đó. Bạn không phải sửa file theme nào, và khi gỡ app thì các block cũng được gỡ theo.

{% callout title="Bạn cần có app riêng" type="warning" %}
Shopify chỉ cài theme app extension khi nó nằm trong một app. Các block này chưa có trên Shopify App Store. Lập trình viên đưa block vào một app rồi cài app đó vào cửa hàng. Các block đã được kiểm tra trên Chromium với các trang của một cửa hàng giả lập, chưa chạy trong cửa hàng thật, nên hãy dùng thử trong development store trước.
{% /callout %}

## Đưa block vào app

Bạn cần [Shopify CLI](https://shopify.dev/docs/api/shopify-cli) và một development store.

1. Tải `element-shopify-<version>.zip` ở mục [releases](https://github.com/iSPA-tech/ispa-element/releases) rồi giải nén. Bên trong có một thư mục tên `element`.
2. Tạo app nếu bạn chưa có, rồi chép thư mục đó vào thư mục `extensions` của app:

```bash
shopify app init
```

3. Chạy app và mở trình chỉnh sửa giao diện của development store. Các block nằm ở Add block, mục Apps:

```bash
shopify app dev
```

4. Đưa block tới các cửa hàng đã cài app:

```bash
shopify app deploy
```

Các block không cần xin quyền truy cập (access scope) và không cần server. Chúng đọc những dữ liệu Shopify đã có trên trang.

## Các block

| Nhóm | Block |
| --- | --- |
| Sản phẩm | Product tabs, Product tags, Rating, Sale badge, Size table, Specifications, Stock |
| Bán hàng | Announcement, Countdown, Discount code, Free shipping bar, Newsletter, Popup, Testimonials |
| Nội dung | Buttons, Card, Divider, Figures, Gallery, Questions and answers, Read more, Steps, Timeline |
| Trang | Breadcrumb, Contact form, QR code |

- Block về sản phẩm lấy sản phẩm của trang đang mở. Ở trang khác, người bán chọn sản phẩm trong phần cài đặt của block.
- Block không có gì để hiện thì không ghi gì ra trang. Ví dụ, Sale badge không xuất hiện khi sản phẩm bán đúng giá.
- **Rating** hiện các metafield `reviews.rating` và `reviews.rating_count` do app đánh giá ghi vào. Block này không thu thập đánh giá.
- **Free shipping bar** tính theo tiền tệ của cửa hàng. Người mua thanh toán bằng tiền tệ khác sẽ không thấy block này.
- **Sale badge** và **Stock** nhận biết được 250 biến thể đầu tiên của sản phẩm.

## Trong theme

- Mỗi block có giao diện sáng, giao diện tối và một màu nhấn. Tiêu đề và các đoạn chữ dài giữ font của theme.
- Biến màu của block nằm ngay trên block, nên block không làm đổi màu của theme và theme cũng không làm đổi màu của block.
- Shopify chỉ nạp file CSS và script của một block ở những trang có block đó.
- Chữ có sẵn tiếng Anh và tiếng Việt, cho cả người mua lẫn người bán. Để thêm một ngôn ngữ, hãy thêm hai file trong `locales` với cùng bộ khóa.

## Giỏ hàng và biến thể

Các block lắng nghe những event tiêu chuẩn của Shopify trên trang bán hàng:

| Event | Phần thay đổi |
| --- | --- |
| `shopify:cart:lines-update`, `shopify:cart:discount-update` | Free shipping bar đọc lại giỏ hàng |
| `shopify:product:select` | Sale badge và Stock hiện biến thể đang chọn |

Nếu theme không phát event `shopify:product:select`, hai block này đọc form của sản phẩm. Nếu theme không phát event nào về giỏ hàng, Free shipping bar hiện số tiền mới ở lần mở trang tiếp theo.
