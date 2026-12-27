---
summary: "Header của site, dính ở mép trên cửa sổ. Khi người dùng cuộn xuống, header trượt đi. Khi họ cuộn lên, header hiện lại ngay."
reduced:
  - "hiện ngay lập tức"
---
# Sticky header

Đây là khung cho phần đầu trang của site, gồm logo, menu và các nút bấm. Khung dùng `sticky top-0`, nên khi không có JavaScript, nó vẫn là một header dính bình thường và không có gì nhảy. Header giữ chỗ trong luồng trang ở mọi trạng thái, nên nội dung bên dưới không bao giờ bị xê dịch.

- `hide`: trượt header đi khi người dùng cuộn xuống, và hiện lại khi họ cuộn lên. Mặc định là `true`. Với `false`, header luôn đứng yên.
- Khi header đang hiện, chiều cao của nó được đặt vào `--ispa-header-offset` trên phần tử gốc, dành cho phần tử sticky nằm bên dưới.
- `offset`: khoảng cách tính bằng pixel từ mép trên. Trong khoảng này, header chưa được phép ẩn. Mặc định là 64, nên một lần cuộn ngắn không làm header biến mất.
- `elevate`: khi trang đã được cuộn, header có viền dưới và bóng mờ nhẹ. Mặc định là `true`. Khoảng trống cho viền luôn được giữ sẵn, nên khi viền xuất hiện, nội dung không bị dịch chuyển.
- `as`: thẻ HTML của header. Mặc định là `header`. Bạn cũng có thể dùng `nav` hoặc `div`.
- `data-state` có ba giá trị: `top` khi trang ở đầu, `pinned` khi header đang hiện, và `hidden` khi header đang ẩn.
- Khi focus bàn phím đi vào header, header hiện ngay và giữ nguyên cho đến khi focus còn nằm trong đó. Một `<details>` đang mở, hoặc một điều khiển có `aria-expanded="true"` nằm trong header, cũng giữ header hiện. Nhờ vậy, menu đang mở không bị trượt đi.
