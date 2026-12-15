---
summary: "Tập hợp các radio hoặc các đoạn nút liền nhau, giữ một giá trị duy nhất đã chọn."
keyboard:
  - "đi đến radio kế tiếp đang bật và chọn nó, quay vòng ở hai đầu"
  - "đi đến radio trước đó đang bật và chọn nó, quay vòng ở hai đầu"
  - "vào và rời khỏi nhóm: cả nhóm chỉ là một điểm dừng Tab"
  - "chọn radio đang được focus"
---
# Radio group

`v-model` giữ giá trị đã chọn và giữ nguyên kiểu của nó: số vẫn là số.

- `options`: các giá trị, hoặc `{ label, value, disabled }`. `optionType="button"` hiển thị chúng dưới dạng các đoạn nút liền nhau.
- Hoặc đặt các phần tử `i-radio` hoặc `i-radio-button` vào slot.
- `buttonStyle`: `outline` (mặc định) tô màu viền và chữ của đoạn được chọn, `solid` tô đầy đoạn đó.
- `size` là chiều cao của các đoạn nút, theo thang của control; mặc định là `base` (32px).
- `change` mang một event có `target.value` là giá trị đã chọn, giống nhóm radio của ant-design-vue.

## Bàn phím

Nhóm chỉ là một điểm dừng Tab. Các phím mũi tên đi đến radio kế tiếp hoặc trước đó đang bật và chọn nó, và quay vòng ở hai đầu. Đây là cách trình duyệt xử lý radio gốc; nhóm tự làm việc này để các đoạn nút cũng hoạt động giống như vậy.

Hãy đặt tên cho nhóm bằng `aria-label` hoặc `aria-labelledby`.

## Thay thế ant-design-vue

`a-radio-group`, với `a-radio` và `a-radio-button` bên trong. Kích thước: `small` trở thành `xs`, `middle` trở thành `base`.
