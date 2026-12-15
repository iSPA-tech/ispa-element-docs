---
summary: "Nút hành động, cũng có thể hiển thị như một liên kết, với các variant màu, năm kích thước và trạng thái loading."
keyboard:
  - "kích hoạt nút"
  - "đi theo liên kết khi nút được hiển thị dưới dạng liên kết"
reduced:
  - "đổi trạng thái ngay lập tức"
  - "quy tắc nền của token ép vòng quay xuống 0.01ms, nên vòng xoay không còn trông như đang chuyển động"
---
# Button

## Các biến thể

- `default` và `neutral`: nền bề mặt với một viền trong đậm. Đây là hành động phụ thông thường.
- `primary`: nền theo màu thương hiệu. Mỗi view chỉ dùng một.
- `ghost`, `muted`, `secondary`: trong suốt cho đến khi hover.
- `success`, `warning`, `danger`, `info` (cũng có `tone-*`): nền trạng thái dịu với chữ màu mực.
- `gray`, `red`, `yellow`, `green`, `blue`, `indigo`, `purple`, `pink`: các màu thô của bảng màu, được giữ lại cho những nơi đang gọi sẵn.
- `link`: chữ theo màu thương hiệu, không có nền. `text`: màu chữ đầy đủ, không có viền, nền dịu khi hover.
  `dashed`: một nút trung tính có viền nét đứt.
- Nếu variant không hợp lệ, component hiển thị như `gray`.

`danger` chuyển nút `primary`, `default`, `dashed`, `ghost`, `text` hoặc `link` sang màu đỏ theo đúng kiểu của nó: có nền, có viền hoặc chỉ chữ. `ghost` bỏ nền của nút `primary`, `default` hoặc `dashed` và giữ lại viền và chữ, dùng trên nền có màu. Các variant khác bỏ qua cả hai prop này.

## Biểu tượng

Slot `icon`, hoặc prop `icon` với một VNode hay một component (`:icon="h(SaveOutlined)"`), nằm trước nhãn. Khi `loading`, vòng xoay thay thế vị trí của biểu tượng.

## Thay thế ant-design-vue

`a-button`: `type` đổi thành `variant`, giữ nguyên tên; một type mà ant-design không biết sẽ thành `default`, giống cách ant-design hiển thị. `htmlType` đổi thành `native-type`. Kích thước: `small` đổi thành `xs` (24px), `large` đổi thành `lg`, và nút không có kích thước sẽ được gán `size="base"` (32px, tương ứng "middle" của ant-design), vì giá trị mặc định của `i-button` là `sm`.

## Phần tử được hiển thị

| Điều kiện | Phần tử |
|---|---|
| không có `to`, `as="button"` | `<button type="nativeType">` |
| `as="a"` | `<a href>` |
| có `to`, hoặc `as="router-link"`, với tùy chọn plugin `router: true` và vue-router đã được cài trong ứng dụng | `RouterLink` |
| có `to`, hoặc `as="router-link"`, trong các trường hợp còn lại | `<a>`; `href` là `to` khi `to` là một chuỗi |

Package không bao giờ import vue-router. Nó dùng component `RouterLink` mà ứng dụng đã đăng ký.

## Disabled và loading

`loading` kéo theo disabled. Nút disabled đặt `aria-disabled="true"`, bỏ qua sự kiện con trỏ và không phát `click`. Nút gốc của trình duyệt còn nhận thêm `disabled`; liên kết nhận `tabindex="-1"`. Khi loading, nút đặt `aria-busy="true"` và một vòng xoay thay thế slot `icon`.

## Focus

Nút không thêm class focus nào. Chỉ báo focus là đường viền outline từ quy tắc nền của token (`:focus-visible`), và nút không bao giờ được xóa nó.

## Slot

Thứ tự bên trong nút: `icon` (hoặc vòng xoay), `left`, `default`, `right`. Nút chỉ có biểu tượng cần có `ariaLabel`.

## Hiệu ứng expressive

Với `data-motion="expressive"`, nút đang bật (không phải `link` hay `text`) co lại còn `scale-[.97]` trong 120ms khi nhấn và nhấc lên 1px khi hover. Với `data-look="expressive"`, các nút `primary` và `solid-*` có `shadow-soft`, và `shadow-lift` khi hover. Nút disabled và loading không có hiệu ứng nào. Không có gì thay đổi nếu không bật các công tắc này.
