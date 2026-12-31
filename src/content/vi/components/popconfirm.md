---
summary: "Hộp xác nhận nhỏ mở ngay cạnh phần tử vừa được bấm, có hai nút OK và Cancel."
keyboard:
  - "Khi focus ở phần tử kích hoạt: mở hộp xác nhận."
  - "Bấm nút đang được focus. Focus bắt đầu ở OK, hoặc ở Cancel khi hành động có tính phá hủy."
  - "Đóng hộp và trả focus về phần tử kích hoạt."
  - "Di chuyển giữa Cancel và OK. Focus luôn nằm bên trong hộp."
reduced:
  - "Hiện ra ngay lập tức."
---
# Popconfirm

Bạn đặt nút thực hiện một hành động nhỏ vào trong popconfirm, dù hành động đó có hoàn tác được hay không. Khi người dùng bấm nút, hộp xác nhận mở ra ngay bên cạnh.

```vue
<i-popconfirm title="Delete this tag?" ok-text="Delete" ok-type="danger" @confirm="remove(tag)">
  <i-button variant="danger">Delete</i-button>
</i-popconfirm>
```

`okButtonProps` nhận `{ danger, disabled }`. Nếu component có `disabled`, bấm vào phần tử kích hoạt không mở hộp nào. Khi câu hỏi dài hơn một câu, bạn nên dùng `confirm()` (hộp thoại modal).

## Hành vi

- Component không bọc thêm phần tử nào quanh phần tử kích hoạt, nên bố cục của trang không đổi.
- Khi hộp mở, focus chuyển đến OK nên người dùng chỉ cần nhấn Enter là xác nhận. Riêng với hành động phá hủy (`okType` hoặc `okButtonProps.danger`), focus bắt đầu ở Cancel. Phím Tab di chuyển giữa Cancel và OK.
- Nhấn Escape, bấm Cancel và bấm ra ngoài đều đóng hộp, nhưng chỉ Cancel phát `cancel`. Hai cách còn lại chỉ đóng hộp.
- OK phát `confirm`. Nếu listener trả về một promise, nút OK hiện vòng xoay cho đến khi promise kết thúc, sau đó popconfirm đóng lại. Khi promise bị reject, component xử lý lần reject đó, vòng xoay dừng và popconfirm vẫn mở. Lúc này focus quay lại nút ban đầu, tức là OK, hoặc Cancel với hành động phá hủy. Nhờ vậy, nếu xóa thất bại mà người dùng nhấn Enter lần nữa, lệnh xóa không bị chạy lại.
- Khi hộp đóng, focus quay về phần tử kích hoạt. Trường hợp ngoại lệ là khi người dùng bấm ra ngoài trong lúc promise còn đang chờ. Họ đã chuyển sang việc khác nên focus ở nguyên chỗ.
- Bên trong một dialog, phím Escape chỉ đóng popconfirm chứ không đóng dialog.
- Khi nút OK bị disabled, chính panel nhận focus, nên phím Escape và Tab vẫn hoạt động.

## Lớp expressive

Khi có `data-motion="expressive"`, panel hiện dần và phóng to từ phía phần tử kích hoạt (`animate-pop-in`, 160ms). Điểm gốc của hiệu ứng đi theo `data-placement`, nên khi panel lật lên phía trên, nó lớn dần từ dưới lên. Khi có `data-look="expressive"`, panel có bề mặt kính mờ (`bg-glass`, `backdrop-blur-md`, `inset-ring-glass-line`, `shadow-lift`). Panel không có hiệu ứng khi đóng mà được gỡ ngay, nên không để lại một panel đang mờ dở.
