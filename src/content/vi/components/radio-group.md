---
summary: "Nhóm lựa chọn mà người dùng chỉ chọn được một giá trị, hiển thị dưới dạng radio hoặc các nút nối liền nhau."
keyboard:
  - "Nhấn mũi tên xuống hoặc phải để chuyển đến radio khả dụng kế tiếp và chọn nó. Đến cuối thì quay vòng về đầu."
  - "Nhấn mũi tên lên hoặc trái để chuyển đến radio khả dụng trước đó và chọn nó. Đến đầu thì quay vòng về cuối."
  - "Nhấn Tab để vào hoặc rời nhóm. Cả nhóm chỉ là một điểm dừng Tab."
  - "Nhấn Space để chọn radio đang có focus."
---
# Radio group

`v-model` giữ giá trị đã chọn và không đổi kiểu dữ liệu, nên số vẫn là số.

- `options`: danh sách giá trị, hoặc các object `{ label, value, disabled }`. Nếu muốn các lựa chọn hiện thành những nút nối liền nhau, bạn đặt `optionType="button"`.
- Bạn cũng có thể đặt các phần tử `i-radio` hoặc `i-radio-button` vào slot.
- `buttonStyle`: `outline` (mặc định) tô màu viền và chữ của nút đang chọn, còn `solid` tô màu cả nền.
- `size` là chiều cao của các nút, theo thang kích thước chung của các ô nhập. Mặc định là `base` (32px).
- `optionType="card"`: mỗi lựa chọn hiện thành một thẻ có viền, gồm một chấm radio và nhãn in đậm. Mỗi lựa chọn có thể có thêm `description` nằm dưới nhãn và `extra`, một đoạn chữ ngắn căn phải như giá tiền. Thẻ đang chọn có viền màu chính. Cả thẻ là nhãn nên người dùng bấm vào đâu cũng chọn được, còn bên trong vẫn là radio gốc nên bàn phím và form hoạt động như với radio thường.
- `cols`: số cột thẻ khi màn hình rộng từ 640px trở lên. Dưới 640px, các thẻ xếp thành một cột. Prop này chỉ có tác dụng với `card`.
- `change` mang theo một event có `target.value` là giá trị đã chọn.

## Bàn phím

Cả nhóm chỉ là một điểm dừng Tab. Các phím mũi tên chuyển đến radio khả dụng kế tiếp hoặc trước đó rồi chọn luôn, và quay vòng khi đến cuối hoặc đầu danh sách. Trình duyệt vốn làm như vậy với radio gốc, nhưng ở đây nhóm tự xử lý để các nút nối liền nhau cũng hoạt động giống hệt.

Hãy đặt tên cho nhóm bằng `aria-label` hoặc `aria-labelledby`.
