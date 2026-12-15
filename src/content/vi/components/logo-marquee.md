---
summary: "Một hàng logo khách hàng hoặc đối tác: mặc định là lưới tĩnh tự xuống dòng, và là vòng lặp chậm không dừng khi bật autoplay, luôn có nút tạm dừng."
keyboard:
  - "tạm dừng hoặc chạy lại vòng lặp"
reduced:
  - "vòng lặp bị tắt và các logo hiển thị dưới dạng lưới tự xuống dòng"
---
# Logo marquee

Logo khách hàng và đối tác trên một hàng. Mặc định rất êm: một lưới căn giữa, tự xuống dòng, hoàn toàn không có chuyển động.

- `autoplay` bật vòng lặp. Mặc định tắt; khi bật, nút tạm dừng luôn được hiển thị, và vòng lặp cũng dừng khi con trỏ nằm trên nó (`pauseOnHover`, mặc định bật) hoặc khi focus nằm bên trong.
- Track được viết hai lần để vòng lặp không cần đo kích thước và không gây dịch chuyển bố cục. Bản sao thứ hai có `aria-hidden` và `inert`, nên trình đọc màn hình và phím Tab chỉ gặp mỗi logo một lần.
- `duration` là số giây cho một vòng đầy đủ (mặc định 40, cố ý để chậm). `direction` là `left` hoặc `right`.
- `label` đặt tên cho vùng này đối với công nghệ hỗ trợ. Hãy đặt văn bản thay thế thực sự cho từng logo trong slot.
- Khi giảm chuyển động, vòng lặp bị tắt, bản sao thứ hai bị ẩn và nút tạm dừng không hiển thị: người truy cập thấy lưới tĩnh.

## Expressive

Không thay đổi: vòng lặp chính là chuyển động, và nó được điều khiển bằng `autoplay`, không phải bằng preset expressive.
