---
summary: "Gợi ý ngắn xuất hiện bên cạnh một phần tử khi hover và khi focus bằng bàn phím."
keyboard:
  - "focus vào phần tử kích hoạt, việc này mở tooltip"
  - "đóng tooltip"
reduced:
  - "xuất hiện ngay lập tức"
---
# Tooltip

Bao quanh một phần tử. Tooltip không thêm phần tử nào của riêng nó quanh phần tử đó, nên bố cục không thay đổi.

```vue
<i-tooltip title="Copy the link">
  <i-button aria-label="Copy the link"><template #icon><i-icon icon="content-copy" /></template></i-button>
</i-tooltip>
```

`title` là văn bản; slot `title` nhận markup. Nếu không có cái nào, tooltip không mở. `placement` dùng các tên của ant-design; tooltip lật sang phía đối diện khi không đủ chỗ và luôn nằm trong viewport. `mouseEnterDelay` tính bằng giây. `open` (`v-model:open`) điều khiển nó từ bên ngoài.

## Hành vi

- Mở sau khoảng trễ khi con trỏ đi vào phần tử kích hoạt, và mở ngay lập tức khi focus bằng bàn phím.
- Giữ mở khi con trỏ nằm trên chính tooltip, để có thể chọn văn bản của nó.
- Đóng khi con trỏ rời đi, khi mất focus và khi nhấn Escape.
- Tooltip là một gợi ý, không phải tên: button chỉ có biểu tượng vẫn cần `aria-label`.

## Phần tử kích hoạt bị disabled

Button bị disabled không nhận event của con trỏ hay focus. Khi phần tử được bao bị disabled (hoặc là button đang loading), tooltip đặt nó trong một `span` có thể focus, để có thể đọc lý do nó bị disabled khi hover và bằng bàn phím.

## Khả năng truy cập

Khi đang mở, phần tử kích hoạt trỏ đến tooltip bằng `aria-describedby`.

## Expressive

Với `data-motion="expressive"`, tooltip hiện dần và phóng to từ điểm neo của nó (`animate-pop-in`, 160ms), với gốc phóng to theo `data-placement`. Nó giữ bề mặt đảo màu của mình: không dùng kính. Nó không có hiệu ứng khi đóng.
