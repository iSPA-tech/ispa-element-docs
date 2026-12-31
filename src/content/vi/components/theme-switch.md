---
summary: "Chọn chế độ sáng, tối hoặc theo hệ thống, và trình duyệt sẽ nhớ lựa chọn. Hoặc dùng một nút để đổi qua lại giữa sáng và tối."
keyboard:
  - "dạng segmented: chọn chế độ kế tiếp và chuyển focus tới chế độ đó"
  - "dạng segmented: chọn chế độ trước đó và chuyển focus tới chế độ đó"
  - "dạng segmented: chọn chế độ đầu tiên"
  - "dạng segmented: chọn chế độ cuối cùng"
  - "dạng segmented: chọn chế độ đang có focus. Dạng toggle: chuyển giữa sáng và tối"
  - "dạng segmented: vào nhóm tại chế độ đã chọn, rồi rời khỏi nhóm"
reduced:
  - "đổi màu ngay, không có chuyển động"
  - "giao diện đổi ngay, không có hiệu ứng vòng tròn"
---
# Theme switch

Dùng ở phần đầu hoặc chân trang của một trang công khai.

- `variant="segmented"` (mặc định): ba nút biểu tượng trong một `radiogroup`, có tên là `label` ("Theme"). Ba lựa chọn là Light, Dark và System. Mỗi nút có tên của nó trong `aria-label` và `title`.
- `variant="toggle"`: một nút duy nhất, có tên `label: Dark`. Nút có `aria-pressed` khi đang hiện giao diện tối. Khi nhấn, nút chuyển sang sáng hoặc tối, tùy giao diện nào đang không hiện. Sau đó lựa chọn được cố định, không còn là `system`.
- Lựa chọn được lưu trong `localStorage['ispa.theme']` với giá trị `light`, `dark` hoặc `system` (mặc định). Component đặt giao diện đã xác định lên `<html data-theme="light|dark">`. Các token của chế độ tối nhận biết `data-theme="dark"`.
- Với `system`, trang theo dõi hệ điều hành khi đang mở, và tự đổi khi hệ điều hành đổi. Đó không phải là lựa chọn của người dùng, nên không có gì được lưu.
- Lựa chọn ở một tab được hiển thị ở các tab khác đang mở của trang web, vì chúng dùng chung giá trị đã lưu. `change` chỉ được phát ở tab nơi người dùng chọn.
- Chỉ trang có công tắc giao diện, hoặc đã gọi `watchTheme`, mới làm theo tab khác. `watchTheme` đồng thời áp dụng lựa chọn đó; callback chỉ được thông báo.
- Nhiều công tắc trên cùng trang (đầu trang và chân trang) luôn đồng bộ: mỗi công tắc theo `applyTheme` và `showTheme` (hàm này không lưu) qua event `ispa-theme` của window.
- Sự kiện `change` (Vue) mang lựa chọn, và prop `onChange` trong React cũng vậy. Blade phát `change` trên phần tử gốc, với lựa chọn trong `detail`.
- Nếu trình duyệt chặn lưu trữ, component vẫn đổi giao diện nhưng không nhớ lựa chọn.

## Hiển thị lần đầu

Component chỉ đổi giao diện khi người dùng nhấn; nhấn vào lựa chọn đã được đánh dấu sẽ áp dụng lựa chọn đó nếu trang chưa có. Để áp dụng giao diện đã lưu trước lần vẽ đầu tiên, và tránh việc khách đã chọn chế độ tối lại thấy màn hình nháy sáng, hãy làm như sau:

- Blade: đặt `<x-ispa::theme-head />` trong `<head>`, trước stylesheet. Thẻ này in ra một script nội tuyến (dưới 400 byte), chỉ đặt `data-theme`. Nếu dùng Content-Security-Policy, hãy truyền nonce: `<x-ispa::theme-head nonce="{{ $nonce }}" />`.
- Vue: gọi `applyTheme(readTheme())` trong file entry của ứng dụng, trước `mount`. Cả hai hàm đến từ `@ispa-tech/element-vue`, kể từ 2026.12.26. Với bản phát hành cũ hơn, hãy import chúng từ `@ispa-tech/element-core` và thêm package đó vào dependencies của chính bạn ở cùng phiên bản.
- React: gọi cùng hai hàm này từ `@ispa-tech/element-react` trong file entry của ứng dụng, trước `render`. Trang do server vẽ thì cần một script trong `<head>` thay cho cách này.

## Lớp expressive

Với `data-motion="expressive"`, khi trình duyệt có `document.startViewTransition` và hệ điều hành không yêu cầu giảm chuyển động, giao diện mới sẽ lan ra từ tâm nút vừa nhấn, dạng một vòng tròn (400ms). Nếu không, giao diện đổi ngay.
