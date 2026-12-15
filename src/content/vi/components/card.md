---
summary: "Khung có viền, gom nhóm nội dung liên quan dưới một thanh tiêu đề tùy chọn."
---
# Card

```vue
<i-card title="Delivery" size="small">
  <template #extra><a href="#">Edit</a></template>
  ...
</i-card>
```

## Thanh tiêu đề

Thanh tiêu đề hiển thị khi card có `title`, `extra` hoặc một trong hai slot. Tiêu đề chiếm phần không gian còn lại và bị cắt bằng dấu ba chấm; `extra` nằm ở cuối với độ đậm bình thường. Nếu không có cái nào trong số đó, card chỉ có phần thân.
Tiêu đề là văn bản thuần, không phải heading, vì chỉ trang mới biết cấp heading phù hợp: hãy đặt `h2` hoặc `h3` trong slot `title` khi card là một phần của trang.

## Kích thước

`default` và `small` là hai kích thước của card. Chúng quy định chiều cao thanh, padding và cỡ chữ tiêu đề đã nêu trong footprint.

## Loading

Với `loading`, phần thân hiển thị bốn dòng skeleton và card được đánh dấu `aria-busy`. Nội dung không được render cho đến khi loading kết thúc. `bodyStyle` không được hỗ trợ: hãy gán class riêng cho nội dung.

## Expressive

Khi có `data-motion="expressive"`, card nhấc lên 2px lúc hover (`translate`, 100ms). Khi có `data-look="expressive"`, card có bóng đổ nhẹ và bo góc 12px (`--radius-card-x`). Hiệu ứng nào chỉ áp dụng khi có công tắc tương ứng.
