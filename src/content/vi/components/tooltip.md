---
summary: "Gợi ý ngắn hiện bên cạnh một phần tử khi di chuột vào hoặc khi focus bằng bàn phím."
keyboard:
  - "focus vào phần tử kích hoạt, việc này mở tooltip"
  - "đóng tooltip"
reduced:
  - "hiện ngay lập tức"
---
# Tooltip

Component bao quanh một phần tử. Nó không thêm phần tử nào của riêng nó quanh phần tử đó, nên bố cục trang không đổi.

```vue
<i-tooltip title="Copy the link">
  <i-button aria-label="Copy the link"><template #icon><i-icon icon="content-copy" /></template></i-button>
</i-tooltip>
```

`title` là nội dung văn bản, còn slot `title` nhận markup. Nếu không có cả hai, tooltip không mở. `placement` đặt vị trí theo tên các phía thông thường. Khi không đủ chỗ, tooltip lật sang phía đối diện, và luôn nằm trong viewport. `mouseEnterDelay` tính bằng giây. `open` (`v-model:open`) cho phép điều khiển tooltip từ bên ngoài.

## Hành vi

- Tooltip mở sau khoảng trễ khi con trỏ đi vào phần tử kích hoạt. Khi dùng bàn phím, tooltip mở ngay khi focus.
- Tooltip vẫn mở khi con trỏ nằm trên chính nó, để người dùng có thể chọn văn bản trong đó.
- Tooltip đóng khi con trỏ rời đi, khi mất focus, và khi nhấn Escape. Phím này được dùng hết tại đó: dialog bao quanh phần tử kích hoạt vẫn mở.
- Tooltip chỉ là gợi ý, không phải tên của phần tử. Nút chỉ có biểu tượng vẫn cần `aria-label`.

## Phần tử kích hoạt bị disabled

Nút bị disabled không nhận sự kiện của con trỏ hay focus. Khi phần tử được bao bọc bị disabled, tooltip đặt nó vào một `span` nhận được focus. Nhờ vậy, người dùng vẫn đọc được lý do nút bị disabled khi di chuột hoặc khi dùng bàn phím. Mỗi lần đưa phần tử vào `span` hoặc lấy ra khỏi đó, phần tử được render lại; nếu phần tử đang giữ focus thì `span` nhận focus, và phần tử nhận lại focus khi được bật lại. Nút đang loading tự nhận được cả hai loại sự kiện, nên không có `span`.

## Khả năng truy cập

Khi đang mở, phần tử kích hoạt trỏ đến tooltip bằng `aria-describedby`.

## Lớp expressive

Khi có `data-motion="expressive"`, tooltip hiện dần và phóng to từ điểm neo (`animate-pop-in`, 160ms). Gốc phóng to theo `data-placement`. Tooltip giữ bề mặt đảo màu của nó, không dùng kính. Khi đóng, tooltip không có hiệu ứng.
