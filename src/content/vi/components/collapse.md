---
summary: "Chồng các panel có phần tiêu đề dùng để mở và đóng nội dung."
keyboard:
  - "mở hoặc đóng panel của tiêu đề đang được focus"
  - "di chuyển giữa các tiêu đề và vào phần nội dung đang mở"
reduced:
  - "xoay ngay lập tức"
---
# Collapse

Với mỗi mục, hãy đặt một `i-collapse-panel` vào slot. `key` của panel chính là id của nó, giống `a-collapse-panel`.

```vue
<i-collapse v-model="open" accordion>
  <i-collapse-panel key="a" header="Shipping">...</i-collapse-panel>
  <i-collapse-panel key="b" header="Billing">...</i-collapse-panel>
</i-collapse>
```

## Giá trị

`v-model` giữ các key của những panel đang mở dưới dạng mảng. Một chuỗi hoặc một số được hiểu là một panel đang mở. Các key được so sánh dưới dạng văn bản, và các key được phát ra cũng là văn bản, giống ant-design.

Với `accordion`, tối đa một panel được mở. Khi đó giá trị là một key, hoặc `undefined` khi tất cả đều đóng, và mở một panel sẽ đóng panel đang mở trước đó. Chọn panel đang mở sẽ đóng nó lại.

Nếu không có `v-model`, collapse tự giữ trạng thái và ban đầu ở trạng thái đóng. `update:modelValue` và `change` mang giá trị mới. Nội dung được dựng lần đầu tiên panel mở ra rồi được giữ lại ở dạng ẩn, nên form bên trong vẫn giữ nguyên trạng thái.

## Giao diện

`bordered` (mặc định) vẽ một khung viền duy nhất với phần tiêu đề được tô nền; khi tắt, khung không có viền và giữa các panel có một đường kẻ. `ghost` bỏ khung, màu nền và các đường kẻ.

## Kích thước

ant-design-vue 4.2.6 đọc attribute `size` nhưng không vẽ gì cho nó, nên trang nào đã viết `size="small"` hiện vẫn hiển thị như mặc định. Vì vậy codemod ghi `base` cho mọi giá trị, và trang không bị thay đổi. `xs` và `lg` dành cho các trang mới.

## Bàn phím

Tiêu đề là một button: Enter và Space mở và đóng, còn Tab đi qua mọi tiêu đề. Không có phím mũi tên, giống ant-design.

## Expressive

Với `data-motion="expressive"`, mũi tên xoay theo kiểu lò xo (240ms) và panel mờ dần hiện ra khi mở (160ms). Chiều cao của nội dung không có hiệu ứng: chỉ có độ mờ (opacity) thay đổi.
