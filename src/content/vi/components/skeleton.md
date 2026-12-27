---
summary: "Các dòng xám thay cho chữ khi nội dung đang tải. Khi xong, nội dung thật sẽ thay thế chỗ này."
reduced:
  - "khối đứng yên, không có hiệu ứng lướt sáng"
---
# Skeleton

Khi `loading` là true, component hiển thị `lines` dòng xám (dòng cuối ngắn hơn). Nếu đặt `avatar`, trước các dòng sẽ có thêm một khối tròn làm chỗ cho ảnh đại diện. Khi `loading` chuyển sang false, component hiển thị slot mặc định thay thế. Vì vậy, một thẻ bao duy nhất dùng được cho cả hai trạng thái:

```html
<i-skeleton :loading="pending" :lines="4">
  <article>…</article>
</i-skeleton>
```

Các thuộc tính bạn truyền vào component sẽ áp dụng cho skeleton, không áp dụng cho nội dung trong slot.

Dùng skeleton cho nội dung tải lâu hơn một khoảnh khắc và bạn đã biết trước hình dạng của nó. Hãy đặt `lines` khớp với đoạn chữ mà nó thay thế, để trang không bị nhảy khi nội dung đến. Một button đang xử lý sẽ có spinner riêng.

## Khả năng truy cập

Skeleton là một vùng status có `aria-busy`, kèm chữ ẩn `ispa.skeleton.loading` ("Loading"). Các khối xám chỉ để trang trí. Với `silent`, không có status, không có chữ và toàn bộ skeleton có `aria-hidden`: dùng khi có nhiều skeleton mà phần tử cha thông báo việc tải một lần.

## Giảm chuyển động

Tắt hiệu ứng lướt sáng và gỡ dải gradient. Khi đó, các dòng chỉ là những khối đơn giản, đứng yên.
