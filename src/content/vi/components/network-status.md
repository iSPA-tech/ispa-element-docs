---
summary: "Một thanh nhỏ báo khi kết nối bị mất, và báo trong một lúc khi kết nối trở lại."
keyboard: []
reduced:
  - "hiện ngay lập tức"
---
# Network status

Lấy cảm hứng từ Lucian UX/UI Prompt #091 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#091

Đặt component một lần trong layout của trang có lưu dữ liệu, ví dụ trang quản trị hoặc form. Component dùng sự kiện `online` và `offline` của trình duyệt, và đọc `navigator.onLine` khi trang tải.

- `placement`: `bottom` (mặc định) hoặc `top`. Thanh được cố định ở vị trí này. Trên màn hình rộng, thanh có một dòng. Trên màn hình hẹp, thanh rộng bằng chiều rộng màn hình trừ 16px. Khi thanh ở dưới, nó tránh vùng an toàn của thiết bị.
- Khi tải trang lúc đang online: không có gì hiện và không có gì được đọc. Phần tử `role="status"` đã có sẵn trong trang, nên lần thay đổi đầu tiên sẽ được trình đọc màn hình đọc lên.
- Khi offline: thanh hiện `ispa.network-status.offline`, và `data-state` là `offline`. Thanh vẫn hiện cho tới khi kết nối trở lại.
- Khi trở lại online sau khi đã offline: thanh hiện `ispa.network-status.online` trong 3 giây, `data-state` là `restored`, rồi biến mất. Nếu mất kết nối lại trong 3 giây đó, thanh hiện ngay nội dung offline.
- Thanh không bao giờ nhận focus và không có gì để bấm, nên không chắn đường đi bằng bàn phím. Chữ tự xuống dòng ở 320px và khi chữ được phóng to 200%.
- Trình duyệt chỉ cho biết máy có kết nối mạng, chứ không cho biết máy chủ có truy cập được hay không. Vì vậy nội dung thông báo nói dữ liệu "có thể" không được lưu.

## Chuyển động

Thanh trượt vào từ mép và hiện dần. Preset calm dùng chuyển động tương tự. Với chế độ giảm chuyển động, thanh hiện ngay lập tức.
