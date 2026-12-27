---
summary: "Hộp xác nhận nhỏ, mở ngay cạnh phần tử vừa được bấm, có nút OK và Cancel."
keyboard:
  - "Enter hoặc Space trên phần tử kích hoạt: mở hộp xác nhận."
  - "bấm nút đang được focus; focus ban đầu nằm ở OK, hoặc ở Cancel khi hành động mang tính phá hủy"
  - "đóng hộp và trả focus về phần tử kích hoạt"
  - "di chuyển giữa Cancel và OK. Focus luôn nằm bên trong hộp."
reduced:
  - "Hiện ra ngay lập tức."
---
# Popconfirm

Hãy bọc quanh phần tử khởi động một hành động nhỏ, có thể hoàn tác hoặc không. Khi người dùng bấm vào phần tử đó, hộp xác nhận sẽ mở ngay bên cạnh.

```vue
<i-popconfirm title="Delete this tag?" ok-text="Delete" ok-type="danger" @confirm="remove(tag)">
  <i-button variant="danger">Delete</i-button>
</i-popconfirm>
```

`okButtonProps` nhận `{ danger, disabled }`. Khi `disabled` là true, bấm vào phần tử kích hoạt sẽ không mở gì. Hãy dùng `confirm()` (hộp thoại modal) khi câu hỏi cần nhiều hơn một câu.

## Hành vi

- Phần tử kích hoạt giữ nguyên vị trí. Không có phần tử nào được thêm bọc quanh nó.
- Khi hộp mở, focus chuyển đến OK, nên nhấn Enter là xác nhận; với hành động phá hủy (`okType` hoặc `okButtonProps.danger`), focus bắt đầu ở Cancel. Tab di chuyển giữa Cancel và OK.
- Escape, Cancel và bấm ra ngoài đều đóng hộp. Cancel phát `cancel`. Escape và bấm ra ngoài chỉ đóng hộp, không phát event nào khác.
- OK phát `confirm`. Nếu listener trả về một promise, nút OK hiện vòng quay cho đến khi promise xong, rồi popconfirm đóng; khi promise bị reject, lỗi được xử lý, vòng quay dừng và popconfirm vẫn mở. Focus khi đó quay lại nút đã được focus lúc đầu: OK, hoặc Cancel với hành động phá hủy, nên nhấn Enter lần nữa sau một lần xóa thất bại sẽ không xóa lại.
- Khi đóng, focus quay về phần tử kích hoạt, trừ khi hộp bị đóng do bấm ra ngoài trong lúc promise còn đang chờ: người dùng đã chuyển sang việc khác, và focus ở nguyên chỗ của nó.
- Bên trong một dialog, Escape chỉ đóng popconfirm, không đóng dialog.
- Khi nút OK bị disabled, chính panel nhận focus, nên Escape và Tab vẫn hoạt động.

## Lớp expressive

Khi `data-motion="expressive"`, panel mờ dần và phóng to từ điểm neo (`animate-pop-in`, 160ms). Gốc phóng to theo `data-placement`. Vì vậy panel bị lật lên phía trên điểm neo sẽ lớn dần từ phía dưới. Khi `data-look="expressive"`, panel có nền mờ kiểu kính (`bg-glass`, `backdrop-blur-md`, `inset-ring-glass-line`, `shadow-lift`). Panel không có hoạt ảnh khi đóng: nó bị gỡ ngay, nên không còn panel mờ dở dang nào.
