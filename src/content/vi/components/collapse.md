---
summary: "Chồng các panel. Phần tiêu đề của mỗi panel dùng để mở và đóng nội dung."
keyboard:
  - "Nhấn Enter hoặc Space để mở hoặc đóng panel của tiêu đề đang được focus."
  - "Nhấn Tab để di chuyển giữa các tiêu đề, và vào phần nội dung đang mở."
reduced:
  - "Mũi tên xoay ngay lập tức."
---
# Collapse

Với mỗi mục, hãy đặt một `i-collapse-panel` vào slot. `key` của panel chính là id của nó.

```vue
<i-collapse v-model="open" accordion>
  <i-collapse-panel key="a" header="Shipping">...</i-collapse-panel>
  <i-collapse-panel key="b" header="Billing">...</i-collapse-panel>
</i-collapse>
```

## Giá trị

`v-model` giữ các key của những panel đang mở, dưới dạng một mảng. Nếu bạn truyền một chuỗi hoặc một số, component hiểu là một panel đang mở. Các key được so sánh dưới dạng văn bản, và các key được phát ra cũng là văn bản.

Với `accordion`, tối đa một panel được mở tại một thời điểm. Khi đó, giá trị là một key duy nhất. Nếu tất cả đều đóng, giá trị là `undefined`. Mở một panel sẽ đóng panel đang mở trước đó. Nếu trang sửa trực tiếp trên mảng, collapse cũng cập nhật theo. Chọn chính panel đang mở sẽ đóng nó lại.

Nếu không có `v-model`, collapse tự giữ trạng thái của mình, và ban đầu ở trạng thái đóng. `update:modelValue` và `change` mang giá trị mới. Nội dung được dựng ở lần đầu tiên panel mở, và sau đó được giữ lại ở dạng ẩn. Nhờ vậy, form bên trong vẫn giữ nguyên trạng thái.

## Giao diện

`bordered` (mặc định) vẽ một khung có viền duy nhất, với phần tiêu đề được tô nền nhạt. Khi tắt `bordered`, khung không còn viền, và giữa các panel có một đường kẻ. `ghost` bỏ khung, màu nền và các đường kẻ.

## Kích thước

`base` là kích thước mặc định. `xs` và `lg` là hai kích thước còn lại.

## Bàn phím

Tiêu đề là một button. Enter và Space mở và đóng panel. Tab đi qua mọi tiêu đề. Không có phím mũi tên.

## Hiển thị một trường

Khi sự kiện `ispa:reveal` lan lên từ bên trong một panel, panel đó sẽ mở ra. Với `accordion`, các panel khác sẽ đóng lại. Phần tóm tắt lỗi của form phát sự kiện này, nên một liên kết có thể đưa bạn tới trường nằm trong panel đang đóng.

## Lớp expressive

Với `data-motion="expressive"`, mũi tên xoay theo kiểu lò xo (240ms), và panel mờ dần hiện ra khi mở (160ms). Chiều cao của nội dung không có hiệu ứng. Chỉ có độ mờ (opacity) thay đổi.
