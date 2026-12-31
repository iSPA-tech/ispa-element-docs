---
summary: "Gợi ý ngắn hiện bên cạnh một phần tử khi người dùng rê chuột vào hoặc focus bằng bàn phím."
keyboard:
  - "Chuyển focus đến phần tử kích hoạt, và tooltip mở ra."
  - "Đóng tooltip."
reduced:
  - "Hiện ngay lập tức."
---
# Tooltip

Bạn đặt một phần tử vào trong tooltip. Component không chèn thêm thẻ nào quanh phần tử đó, nên layout của trang không đổi.

```vue
<i-tooltip title="Copy the link">
  <i-button aria-label="Copy the link"><template #icon><i-icon icon="content-copy" /></template></i-button>
</i-tooltip>
```

Nội dung lấy từ prop `title`, hoặc từ slot `title` nếu bạn cần markup. Nếu không có cả hai, tooltip không mở. `placement` nhận tên các phía như thường lệ. Khi không đủ chỗ, tooltip lật sang phía đối diện và luôn nằm trong viewport. `mouseEnterDelay` là khoảng trễ trước khi mở, tính bằng giây. Nếu muốn tự quyết định khi nào tooltip mở, bạn dùng `open` (`v-model:open`).

## Hành vi

- Khi con trỏ đi vào phần tử kích hoạt, tooltip mở sau khoảng trễ. Khi phần tử nhận focus từ bàn phím, tooltip mở ngay.
- Tooltip vẫn mở khi con trỏ nằm trên chính nó, để người dùng bôi đen được nội dung.
- Tooltip đóng khi con trỏ rời đi, khi phần tử mất focus hoặc khi người dùng nhấn Escape. Lần nhấn Escape đó chỉ đóng tooltip, còn dialog bao quanh vẫn mở.
- Tooltip chỉ là gợi ý chứ không thay cho tên của phần tử, nên nút chỉ có biểu tượng vẫn cần `aria-label`.

## Phần tử kích hoạt bị disabled

Nút bị disabled không nhận event của con trỏ hay focus. Vì vậy, khi phần tử bên trong bị disabled, tooltip đặt nó vào một `span` nhận được focus, nhờ đó người dùng vẫn rê chuột hoặc dùng bàn phím để đọc được lý do nút bị disabled. Mỗi lần được đưa vào `span` hoặc lấy ra khỏi đó, phần tử được render lại. Nếu lúc đó phần tử đang giữ focus, `span` nhận focus thay, và trả lại khi phần tử hết disabled. Nút đang loading vẫn tự nhận được cả hai loại event nên không cần `span`.

## Khả năng truy cập

Khi tooltip đang mở, phần tử kích hoạt trỏ đến tooltip bằng `aria-describedby`.

## Lớp expressive

Khi có `data-motion="expressive"`, tooltip hiện dần và phóng to từ phía phần tử kích hoạt (`animate-pop-in`, 160ms), với điểm gốc của hiệu ứng đi theo `data-placement`. Tooltip vẫn giữ nền đảo màu chứ không chuyển sang bề mặt kính mờ, và không có hiệu ứng khi đóng.
