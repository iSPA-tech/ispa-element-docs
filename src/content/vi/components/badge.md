---
summary: "Nhãn nhỏ dạng viên thuốc mang màu trạng thái, có thể có chấm ở đầu và nút xóa."
keyboard:
  - "chuyển focus đến nút xóa"
  - "xóa"
---
# Badge

## Các biến thể

- `default`: nền bề mặt có viền.
- `secondary`: nền bề mặt chìm.
- `primary`: nền dịu theo màu thương hiệu.
- `success`, `warning`, `danger`, `info`: nền trạng thái dịu với chữ màu mực.

Nếu variant không hợp lệ, component hiển thị như `default`. Các trang truyền vào giá trị lấy từ dữ liệu, nên trường hợp này không bao giờ được gây lỗi.

## Nút xóa

Với `dismissible`, badge kết thúc bằng một nút nhỏ. Khi kích hoạt nút này, component phát `dismiss`, đồng thời phát `click` kèm event: bản 0.x phát `click` từ nút này và các trang đang lắng nghe nó. Badge không tự xóa mình; việc xóa do trang thực hiện trong handler của nó.

Tên của nút là chuỗi `ispa.badge.remove` ("Remove"). Khi nhiều badge đứng cạnh nhau, trình đọc màn hình sẽ đọc nhãn rồi đến "Remove" cho từng badge. Vùng chạm của nút là 24px, lớn hơn hình vẽ 16px.

Listener `click` trên badge không có `dismissible` không bao giờ được gọi, giống bản 0.x. Badge là một nhãn, không phải một nút.

## Kích thước

| Kích thước | Padding | Chữ |
|---|---|---|
| `sm` | `px-2 py-0` | 14px |
| `md` | `px-3 py-0.5` | 14px |
| `lg` | `px-4 py-1` | 16px |

## Thay thế bản 0.x

| Prop của 0.x | 2.x |
|---|---|
| `type` | `variant` (`type` vẫn dùng được) |
| `dismiss` | `dismissible` (`dismiss` vẫn dùng được) |
| `dotClass` | đã bỏ; không có trang nào dùng. Chấm lấy theo màu chữ |

Khi truyền cả prop mới lẫn alias của nó, prop mới được ưu tiên. Màu sắc nay lấy từ các token trạng thái nên đi theo theme; bản 0.x dùng các màu cố định của Tailwind 2.
