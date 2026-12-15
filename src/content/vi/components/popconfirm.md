---
summary: "Hộp xác nhận nhỏ mở ngay cạnh phần tử vừa được nhấp, có OK và Cancel."
keyboard:
  - "Trên phần tử kích hoạt, mở hộp xác nhận."
  - "Xác nhận; focus nằm ở OK khi hộp mở."
  - "Đóng hộp và trả focus về phần tử kích hoạt."
  - "Di chuyển giữa Cancel và OK; focus luôn nằm bên trong."
reduced:
  - "Hiện ra ngay lập tức."
---
# Popconfirm

Hãy bọc phần tử khởi động một hành động nhỏ, có thể hoàn tác hoặc không. Nhấp vào phần tử đó sẽ mở hộp xác nhận ngay cạnh nó.

```vue
<i-popconfirm title="Delete this tag?" ok-text="Delete" ok-type="danger" @confirm="remove(tag)">
  <i-button variant="danger">Delete</i-button>
</i-popconfirm>
```

Các prop giống của ant-design. `okButtonProps` nhận `{ danger, disabled }`. Với `disabled`, nhấp vào phần tử kích hoạt sẽ không mở gì. Hãy dùng `confirm()` (hộp thoại modal) khi câu hỏi cần nhiều hơn một câu.

## Hành vi

- Phần tử kích hoạt giữ nguyên vị trí: không có phần tử nào được thêm bọc quanh nó.
- Khi hộp mở, focus chuyển đến OK, nên Enter xác nhận. Tab di chuyển giữa Cancel và OK.
- Escape, Cancel và nhấp ra ngoài đều đóng hộp. Cancel phát `cancel`; Escape và nhấp ra ngoài chỉ đóng hộp.
- OK phát `confirm`. Khi listener trả về một promise, OK hiển thị spinner cho đến khi promise hoàn tất, rồi popconfirm đóng; nếu promise bị reject, lỗi được xử lý và popconfirm cũng đóng.
- Khi đóng, focus quay về phần tử kích hoạt.

## Expressive

Khi có `data-motion="expressive"`, panel mờ dần và phóng to từ điểm neo của nó (`animate-pop-in`, 160ms), với gốc phóng to theo `data-placement`, nên panel đã lật lên phía trên điểm neo sẽ lớn dần từ đáy. Khi có `data-look="expressive"`, panel là một bề mặt mờ kiểu kính (`bg-glass`, `backdrop-blur-md`, `inset-ring-glass-line`, `shadow-lift`). Không có hoạt ảnh khi đóng: panel bị gỡ ngay lập tức, nên không còn panel mờ dở dang nào.
