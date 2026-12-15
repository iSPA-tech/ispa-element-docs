---
summary: "Các dòng màu xám thay chỗ cho văn bản khi đang tải, được thay bằng nội dung thật khi sẵn sàng."
reduced:
  - "khối tĩnh, không có hiệu ứng lướt sáng"
---
# Skeleton

Khi `loading` là true, nó hiển thị `lines` dòng màu xám (dòng cuối ngắn hơn), kèm một khối avatar tròn phía trước khi đặt `avatar`. Khi `loading` chuyển sang false, nó render slot mặc định thay vào đó, nên một thẻ bao được cả hai trạng thái:

```html
<i-skeleton :loading="pending" :lines="4">
  <article>…</article>
</i-skeleton>
```

Các thuộc tính truyền vào component được áp cho skeleton, không áp cho nội dung trong slot.

Dùng cho nội dung mất hơn một khoảnh khắc để tải và đã biết trước hình dạng. Hãy đặt `lines` khớp với văn bản mà nó thay thế, để trang không bị nhảy khi nội dung đến. Một button đang xử lý có spinner riêng của nó.

## Khả năng truy cập

Skeleton là một vùng status được đánh dấu `aria-busy`, với văn bản ẩn `ispa.skeleton.loading` ("Loading"). Các khối chỉ để trang trí.

## Giảm chuyển động

Hiệu ứng lướt sáng bị tắt và dải gradient bị gỡ, nên các dòng là những khối đơn giản, đứng yên.

## Chuyển từ ant-design

Các trang dùng `a-skeleton` giữ nguyên các props. `paragraph` là đối tượng của ant-design: `{ rows: 4 }` cho bốn dòng cộng thêm dòng tiêu đề, tổng cộng năm, đúng như ant-design vẽ; đặt `title` là false sẽ bỏ dòng tiêu đề. `rows` là số dòng không tính dòng tiêu đề. `active` được chấp nhận nhưng không thay đổi gì: hiệu ứng lướt luôn chạy, trừ khi giảm chuyển động. `lines` được dùng khi không có cái nào trong ba cái trên được đặt.
