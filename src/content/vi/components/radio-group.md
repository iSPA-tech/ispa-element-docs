---
summary: "Tập hợp các radio hoặc các đoạn nút liền nhau, giữ một giá trị đã chọn duy nhất."
keyboard:
  - "Mũi tên xuống hoặc phải: chuyển đến radio kế tiếp đang bật và chọn nó. Đến cuối thì quay vòng về đầu."
  - "Mũi tên lên hoặc trái: chuyển đến radio trước đó đang bật và chọn nó. Đến đầu thì quay vòng về cuối."
  - "Tab: vào hoặc rời nhóm. Cả nhóm chỉ là một điểm dừng Tab."
  - "Space: chọn radio đang có focus."
---
# Radio group

`v-model` giữ giá trị đã chọn và giữ nguyên kiểu của nó. Số vẫn là số.

- `options`: danh sách giá trị, hoặc các object `{ label, value, disabled }`. Đặt `optionType="button"` để hiện chúng dưới dạng các đoạn nút liền nhau.
- Hoặc đặt các phần tử `i-radio` hoặc `i-radio-button` vào slot.
- `buttonStyle`: `outline` (mặc định) tô viền và chữ của đoạn đang chọn. `solid` tô đầy đoạn đó.
- `size` là chiều cao của các đoạn nút, theo thang kích thước của control. Mặc định là `base` (32px).
- `optionType="card"`: mỗi lựa chọn hiện thành một thẻ có viền, kèm một chấm radio. Nhãn in đậm, và `description` nằm bên dưới. Mỗi lựa chọn có thể có thêm `description` và `extra`. `extra` là một đoạn chữ ngắn căn phải, ví dụ như giá tiền. Thẻ đang chọn có viền vòng màu chính. Cả thẻ là nhãn, nên bấm vào đâu cũng chọn được. Radio bên trong là radio gốc, nên bàn phím và form hoạt động như với radio thường.
- `cols`: số cột thẻ khi màn hình rộng từ 640px trở lên. Dưới 640px, các thẻ xếp thành một cột. Prop này chỉ có tác dụng với `card`.
- `change` mang một event có `target.value` là giá trị đã chọn.

## Bàn phím

Cả nhóm chỉ là một điểm dừng Tab. Các phím mũi tên chuyển đến radio kế tiếp hoặc trước đó đang bật, rồi chọn nó. Đến cuối hoặc đầu danh sách thì quay vòng. Trình duyệt làm việc này với radio gốc. Nhóm tự xử lý để các đoạn nút cũng hoạt động giống như vậy.

Hãy đặt tên cho nhóm bằng `aria-label` hoặc `aria-labelledby`.
