---
title: Bắt đầu với Shopify
description: Đưa 26 block của iSPA Element vào một app Shopify để người bán thêm vào theme ngay trong trình chỉnh sửa giao diện.
---

Bản dành cho Shopify là một theme app extension gồm 26 block. Trong trình chỉnh sửa giao diện, người bán vào mục Apps để thêm block vào bất kỳ theme Online Store 2.0 nào, rồi chỉnh chữ và màu ngay tại đó. Bạn không phải sửa file nào của theme, và khi gỡ app thì các block cũng được gỡ theo.

{% callout title="Bạn cần có app riêng" type="warning" %}
Shopify chỉ cài được theme app extension khi nó nằm trong một app, mà các block này chưa có trên Shopify App Store. Vì vậy, cần có lập trình viên đưa block vào một app rồi cài app đó vào cửa hàng. Các block mới được kiểm tra trên Chromium với các trang của một cửa hàng giả lập, chưa chạy trong cửa hàng thật, nên bạn hãy dùng thử trong development store trước.
{% /callout %}

## Đưa block vào app

Bạn cần [Shopify CLI](https://shopify.dev/docs/api/shopify-cli) và một development store.

1. Tải `element-shopify-<version>.zip` ở mục [releases](https://github.com/iSPA-tech/ispa-element/releases) rồi giải nén. Bên trong có thư mục `element`.
2. Tạo app nếu bạn chưa có, sau đó chép thư mục này vào thư mục `extensions` của app:

```bash
shopify app init
```

3. Chạy app và mở trình chỉnh sửa giao diện của development store. Các block nằm ở Add block, mục Apps:

```bash
shopify app dev
```

4. Deploy app để những cửa hàng đã cài app nhận được các block:

```bash
shopify app deploy
```

Các block không cần xin quyền truy cập (access scope) và không cần server, vì chỉ đọc những dữ liệu Shopify đã có trên trang.

## Các block

| Nhóm | Block |
| --- | --- |
| Sản phẩm | Product tabs, Product tags, Rating, Sale badge, Size table, Specifications, Stock |
| Bán hàng | Announcement, Countdown, Discount code, Free shipping bar, Newsletter, Popup, Testimonials |
| Nội dung | Buttons, Card, Divider, Figures, Gallery, Questions and answers, Read more, Steps, Timeline |
| Trang | Breadcrumb, Contact form, QR code |

- Block về sản phẩm tự lấy sản phẩm của trang đang mở. Khi đặt block ở trang khác, người bán chọn sản phẩm trong phần cài đặt của block.
- Nếu không có gì để hiển thị, block sẽ không xuất hiện trên trang. Ví dụ, Sale badge không hiện khi sản phẩm bán đúng giá.
- **Rating** hiển thị các metafield `reviews.rating` và `reviews.rating_count` do app đánh giá ghi vào, còn bản thân block không thu thập đánh giá.
- **Free shipping bar** tính theo tiền tệ của cửa hàng, nên người mua thanh toán bằng tiền tệ khác sẽ không thấy block này.
- **Sale badge** và **Stock** chỉ nhận biết được 250 biến thể đầu tiên của sản phẩm.

## Trong theme

- Mỗi block có giao diện sáng, giao diện tối và một màu nhấn. Tiêu đề và các đoạn chữ dài vẫn dùng font của theme.
- Biến màu được đặt ngay trên từng block, nên màu của block và màu của theme không ảnh hưởng lẫn nhau.
- Shopify chỉ nạp file CSS và script của một block ở những trang có block đó.
- Các dòng chữ có sẵn tiếng Anh và tiếng Việt, cho cả người mua lẫn người bán. Muốn có thêm ngôn ngữ khác, bạn tạo thêm hai file trong `locales` với cùng bộ khóa.

## Giỏ hàng và biến thể

Các block lắng nghe những event tiêu chuẩn của Shopify trên trang bán hàng:

| Event | Phần thay đổi |
| --- | --- |
| `shopify:cart:lines-update`, `shopify:cart:discount-update` | Free shipping bar đọc lại giỏ hàng |
| `shopify:product:select` | Sale badge và Stock hiển thị theo biến thể đang chọn |

Nếu theme không phát event `shopify:product:select`, Sale badge và Stock sẽ đọc form của sản phẩm để biết biến thể đang chọn. Còn nếu theme không phát event nào về giỏ hàng, phải đến lần mở trang tiếp theo Free shipping bar mới hiện số tiền mới.
