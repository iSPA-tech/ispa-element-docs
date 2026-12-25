---
summary: "Nhãn nhỏ dạng viên thuốc, mang màu trạng thái. Có thể có một chấm ở đầu và một nút xóa."
keyboard:
  - "Nhấn Tab để chuyển focus đến nút xóa."
  - "Nhấn Enter hoặc Space để xóa."
---
# Badge

## Các biến thể

- `default`: nền bề mặt có viền.
- `secondary`: nền bề mặt chìm.
- `primary`: nền màu thương hiệu nhạt.
- `success`, `warning`, `danger`, `info`: nền màu trạng thái nhạt, với chữ màu tối.
- `none`: không có màu, dành cho class của trang. Class đó đặt màu nền và màu chữ, cùng với viền nếu cần có viền.

Khi không có `variant` (và không có tên cũ `type`), badge là `default`. Variant hoặc size không hợp lệ sẽ hiển thị như giá trị mặc định, kể cả một tên như `constructor` mà mọi object của ngôn ngữ đều có. Các trang thường lấy giá trị từ dữ liệu, nên trường hợp này không được làm component bị lỗi.

## Nút xóa

Khi bật `dismissible`, cuối badge có một nút nhỏ. Khi người dùng bấm nút này, component phát `dismiss`, đồng thời phát `click` kèm sự kiện. Bản 0.x cũng phát `click` từ nút này, và nhiều trang vẫn đang lắng nghe sự kiện đó. Badge không tự xóa chính nó. Trang sẽ xóa badge trong handler của mình.

Tên của nút là chuỗi `ispa.badge.remove` ("Remove"). Khi có nhiều badge đứng cạnh nhau, trình đọc màn hình sẽ đọc nhãn, rồi đọc "Remove" cho từng badge. Vùng bấm của nút rộng 24px, lớn hơn hình vẽ 16px.

Trong các component adapter (Vue, React), `click` chỉ là event của nút xóa: bấm vào nhãn không phát event này, và listener `click` trên badge không có `dismissible` sẽ không bao giờ được gọi, giống như ở bản 0.x. Badge là một nhãn, không phải một nút. Trong Blade không có component event: nút phát `dismiss` có bubble, còn listener `click` đặt trên thẻ là listener của trình duyệt, nên nó nhận cú bấm ở bất kỳ đâu trên badge. Hãy dùng `dismiss` cho nút ở mọi adapter.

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

Khi bạn truyền cả prop mới lẫn alias của nó, prop mới sẽ được ưu tiên, kể cả khi giá trị của nó là `default`. Màu sắc giờ lấy từ các token trạng thái, nên đi theo theme. Bản 0.x dùng các màu cố định của Tailwind 2.
