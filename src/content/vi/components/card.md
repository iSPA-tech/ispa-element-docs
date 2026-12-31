---
summary: "Khung có viền để gom nhóm nội dung liên quan. Khung có thể có một thanh tiêu đề ở trên."
reduced:
  - "Vệt sáng không hiển thị."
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

Tiêu đề là văn bản thuần chứ không phải heading, vì chỉ trang mới biết cấp heading nào là phù hợp. Khi card là một phần của trang, hãy đặt `h2` hoặc `h3` vào slot `title`.

## Kích thước

`default` và `small` là hai kích thước của card. Hai kích thước này quy định chiều cao thanh, padding và cỡ chữ tiêu đề, như đã nêu trong footprint.

## Loading

Khi có `loading`, phần thân hiển thị bốn dòng skeleton, và card được đánh dấu `aria-busy`. Nội dung chỉ được render sau khi loading kết thúc. `bodyStyle` không được hỗ trợ. Hãy gán class riêng cho phần nội dung.

## Hiệu ứng spotlight

Với `spotlight`, một vệt sáng mềm đi theo con trỏ chuột trên card. Vệt sáng là một vòng tròn mờ màu thương hiệu, nằm sau nội dung. Ngoài ra có một đường sáng mỏng ở mép trong của card, sáng nhất ở gần con trỏ. Vệt sáng hiện dần khi con trỏ nằm trên card. Card có spotlight sẽ cắt mọi phần vẽ thêm theo mép bo tròn của nó.

Vệt sáng chỉ hiện khi bật `data-motion="expressive"`, trên thiết bị có chuột hoặc bàn di chuột (`hover: hover` và `pointer: fine`). Vệt sáng không bao giờ hiện khi người dùng bật giảm chuyển động. Trên màn hình cảm ứng, hoặc khi không bật công tắc chuyển động, card trông y như khi không có option này. Vị trí con trỏ được lưu trong `--x` và `--y` trên card.

## Flutter

`ICard` còn nhận `onPressed`, biến cả card thành một nút (nút nằm bên trong card vẫn nhận cú bấm của riêng nó), `padding` để thay khoảng cách quanh nội dung, và `color` để thay màu bề mặt.

## Lớp expressive

Với `data-motion="expressive"`, card nhấc lên 2px khi rê chuột (`translate`, 100ms). Với `data-look="expressive"`, card có bóng đổ nhẹ và bo góc 12px (`--radius-card-x`). Mỗi hiệu ứng chỉ áp dụng khi bật đúng công tắc của nó.
