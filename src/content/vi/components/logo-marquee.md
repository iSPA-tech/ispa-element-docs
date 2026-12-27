---
summary: "Một hàng logo khách hàng hoặc đối tác. Mặc định là lưới tĩnh, tự xuống dòng. Khi bật autoplay, logo chạy thành vòng lặp chậm và luôn có nút tạm dừng."
keyboard:
  - "tạm dừng hoặc chạy lại vòng lặp"
reduced:
  - "Vòng lặp bị tắt. Các logo hiện thành lưới tự xuống dòng."
---
# Logo marquee

Logo khách hàng và đối tác xếp trên một hàng. Mặc định component rất êm: một lưới căn giữa, tự xuống dòng, không có chuyển động nào.

- Nút tạm dừng đổi tên theo trạng thái (tạm dừng hoặc chạy); nút không có `aria-pressed`.
- `autoplay` bật vòng lặp. Mặc định thì tắt. Khi bật, nút tạm dừng luôn hiện. Vòng lặp cũng dừng khi con trỏ nằm trên nó (`pauseOnHover`, mặc định bật), hoặc khi một control bên trong đang có focus hiển thị.
- Danh sách logo được viết hai lần, để vòng lặp không gây dịch chuyển bố cục; trong mỗi bản sao, các logo lặp lại cho đến khi tập logo rộng ít nhất bằng dải chạy. Bản sao thứ hai và các logo lặp lại có `aria-hidden` và `inert`. Nhờ vậy trình đọc màn hình và phím Tab chỉ gặp mỗi logo một lần.
- `duration` là số giây để chạy hết một vòng, mặc định là 40 giây. Mặc định chậm như vậy là có chủ đích. `direction` nhận `left` hoặc `right`.
- `label` đặt tên cho vùng này, để trình đọc màn hình đọc được. Hãy đặt văn bản thay thế thực sự cho từng logo trong slot.
- Khi người dùng bật chế độ giảm chuyển động, vòng lặp bị tắt, bản sao thứ hai bị ẩn và nút tạm dừng không hiện. Người truy cập chỉ thấy lưới tĩnh.

## Lớp expressive

Không có gì thay đổi. Vòng lặp chính là chuyển động, và nó được điều khiển bằng `autoplay`, không phải bằng preset expressive.
