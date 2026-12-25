---
summary: "Đếm ngược tới một mốc thời gian, theo ngày, giờ, phút và giây, cập nhật mỗi giây. Ngày kết thúc được ghi bên dưới để khách không bật JavaScript vẫn thấy."
reduced:
  - "đổi ngay, không chuyển động"
  - "đổi ngay, không chuyển động"
---
# Countdown

Lấy cảm hứng từ Lucian UX/UI Prompt #265 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#265

Dùng cho đợt giảm giá sắp hết, sự kiện sắp bắt đầu hoặc một hạn chót. Mỗi đơn vị thời gian có một ô riêng. Trong ô là số hai chữ số, và tên đơn vị nằm ngay dưới.

- `to` là bắt buộc. Đó là chuỗi ISO 8601 có múi giờ, ví dụ `2027-03-01T00:00:00+07:00`, hoặc số mili giây tính từ epoch. View Blade cũng nhận đối tượng `DateTimeInterface`. Nếu giá trị không phải thời gian, view Blade sẽ báo lỗi. Component Vue thì cảnh báo trong môi trường phát triển và hiện trạng thái đã kết thúc.
- `units`: các ô sẽ hiện. Thứ tự bạn viết không quan trọng, vì các ô luôn hiện từ lớn đến nhỏ. Đơn vị lớn nhất trong danh sách nhận phần dư. Vì vậy với `['hours', 'minutes']`, hai ngày ba giờ sẽ hiện thành 51 giờ.
- `label`: tên mà trình đọc màn hình đọc lên của component. Nếu để trống, component dùng chuỗi `ispa.countdown.label`.
- `showDate`: một dòng chữ nhạt dưới các ô, ghi ngày giờ đích. Đây là thẻ `<time datetime>`, được định dạng bằng `Intl.DateTimeFormat` theo múi giờ của khách. Định dạng theo `locale`; để trống thì dùng ngôn ngữ của ứng dụng. Khi không có JavaScript, dòng này là tất cả những gì khách thấy.
- Mỗi lần cập nhật đều tính lại từ đồng hồ, không trừ đi một giây. Nếu tab nằm nền hàng giờ, khi khách quay lại, thời gian hiện đúng ngay.
- Nếu mốc là lúc này, đã qua, hoặc không hợp lệ, component hiện trạng thái đã kết thúc ngay. Nó không bao giờ hiện số âm hay `NaN`. Các ô được thay bằng chuỗi `ispa.countdown.ended` ở cùng vị trí, và `data-state` là `ended`.
- `finish` chỉ chạy một lần, khi hết giờ lúc trang đang mở. View Blade phát sự kiện `ispa-countdown-finish` trên phần tử gốc.
- Máy chủ hiện `--` trong mọi ô, nên các ô đã có kích thước cuối cùng. Khi script điền số vào, layout không bị nhảy. Số dùng `tabular-nums` để mọi chữ số có cùng độ rộng.
- Các ô bị ẩn khỏi trình đọc màn hình (`aria-hidden`). Thay vào đó, một đoạn chữ chỉ dành cho trình đọc màn hình nói thời gian còn lại bằng lời, ví dụ "2 ngày, 3 giờ còn lại". Đoạn này được cập nhật mỗi phút một lần. Component không dùng live region, vì đọc thông báo mỗi giây sẽ gây ồn. Phần tử gốc là `timer` và không tự thông báo.

## Kiểu flip

`look="flip"` vẽ mỗi đơn vị thời gian thành một thẻ cao hơn. Trong thẻ là hai chữ số dùng `tabular-nums`, có một đường kẻ mảnh ở giữa, và tên đơn vị nằm bên dưới. Thẻ có cùng kích thước trước khi script chạy, sau khi chạy và ở trạng thái đã kết thúc. Nội dung đọc cho trình đọc màn hình không đổi: các thẻ có `aria-hidden`, còn đoạn tóm tắt cho trình đọc màn hình vẫn như cũ.

## Lớp expressive

Khi đặt `data-motion="expressive"`, số thay đổi sẽ trượt lên từ phía dưới, kèm hiệu ứng mờ dần. Với preset calm và khi người dùng bật giảm chuyển động, số chỉ đổi ngay. Với kiểu flip, chỉ chữ số vừa đổi được lật vào, dùng `rotateX` và perspective trong 300ms (chỉ dùng transform và opacity).

Chuỗi phải là một ngày theo ISO 8601 hoặc một chuỗi chữ số (mili giây tính từ epoch). Nếu ngày có kèm giờ, hãy luôn ghi độ lệch múi giờ hoặc `Z`. Nếu thiếu, view Blade đọc nó theo múi giờ của ứng dụng, còn trình duyệt đọc theo múi giờ của từng khách, nên hai bên có thể lệch nhau.
