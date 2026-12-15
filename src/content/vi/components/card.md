---
summary: "Khung có viền để gom nhóm nội dung liên quan. Khung có thể có một thanh tiêu đề ở trên."
---
# Card

```vue
<i-card title="Delivery" size="small">
  <template #extra><a href="#">Edit</a></template>
  ...
</i-card>
```

## Thanh tiêu đề

Thanh tiêu đề hiển thị khi card có `title`, `extra` hoặc một trong hai slot. Tiêu đề chiếm phần không gian còn lại và bị cắt bằng dấu ba chấm. `extra` nằm ở cuối thanh, với chữ đậm bình thường. Nếu card không có cái nào trong số này, card chỉ có phần thân.

Tiêu đề là văn bản thuần, không phải heading. Lý do là chỉ trang mới biết cấp heading nào là phù hợp. Khi card là một phần của trang, hãy đặt `h2` hoặc `h3` vào slot `title`.

## Kích thước

`default` và `small` là hai kích thước của card. Hai kích thước này quy định chiều cao thanh, padding và cỡ chữ tiêu đề, như đã nêu trong footprint.

## Loading

Khi có `loading`, phần thân hiển thị bốn dòng skeleton, và card được đánh dấu `aria-busy`. Nội dung chỉ được render sau khi loading kết thúc. `bodyStyle` không được hỗ trợ. Hãy gán class riêng cho phần nội dung.

## Hiệu ứng expressive

Với `data-motion="expressive"`, card nhấc lên 2px khi rê chuột (`translate`, 100ms). Với `data-look="expressive"`, card có bóng đổ nhẹ và bo góc 12px (`--radius-card-x`). Mỗi hiệu ứng chỉ áp dụng khi bật đúng công tắc của nó.
