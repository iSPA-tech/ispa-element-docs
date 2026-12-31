---
summary: "Nút để người dùng thực hiện một hành động hoặc mở một liên kết, có nhiều variant màu, năm kích thước và trạng thái loading."
keyboard:
  - "Nhấn Enter hoặc Space để kích hoạt nút. Khi nút đang loading, hai phím này không có tác dụng."
  - "Khi nút được render thành liên kết, nhấn Enter để mở liên kết đó."
reduced:
  - "Nút đổi trạng thái ngay lập tức."
  - "Quy tắc nền của token rút thời gian mỗi vòng quay xuống 0.01ms, nên mắt không còn thấy vòng xoay chuyển động."
  - "Vòng sáng đứng yên."
  - "Dấu tích đổi ngay lập tức."
---
# Button

## Các biến thể

- `default` và `neutral`: nền cùng màu bề mặt, viền trong đậm. Đây là kiểu thường dùng cho hành động phụ.
- `primary`: nền theo màu thương hiệu. Mỗi màn hình chỉ nên có một nút kiểu này.
- `ghost`, `muted`, `secondary`: nền trong suốt, chỉ hiện màu khi rê chuột vào.
- `success`, `warning`, `danger`, `info` (cũng có `tone-*`): nền là màu trạng thái ở sắc nhạt, chữ màu tối.
- `gray`, `red`, `yellow`, `green`, `blue`, `indigo`, `purple`, `pink`: lấy thẳng màu từ bảng màu, được giữ lại cho những trang đang dùng.
- `solid-green`, `solid-cyan`, `solid-yellow`, `solid-indigo` (có nền) và `outline-green`, `outline-cyan` (viền màu, có nền khi rê chuột) cũng được giữ lại cho những trang đang dùng.
- `link`: chữ theo màu thương hiệu, không có nền. `text`: chữ cùng màu với văn bản chính, không có viền, nền nhạt hiện ra khi rê chuột. `dashed`: nút trung tính có viền nét đứt.
- Nếu variant không hợp lệ, component hiển thị như `gray` trong Vue và Blade, và như `default` trong React, Svelte và Astro.

Với những hành động như xóa dữ liệu, hãy dùng prop `danger` (boolean). Prop này chuyển nút `primary`, `default`, `dashed`, `ghost`, `text` hoặc `link` sang màu đỏ mà vẫn giữ kiểu của variant, tức là nút có nền, có viền hoặc chỉ có chữ. Còn prop `ghost` bỏ nền của nút `primary`, `default` hoặc `dashed`, chỉ giữ lại viền và chữ, nên hợp với nút đặt trên nền có màu. Các variant khác bỏ qua cả hai prop này.

### Không còn khuyến nghị: `variant="danger"`

Hãy dùng prop `danger` thay thế. Giá trị cũ vẫn hoạt động và hiển thị như trước (nền đỏ nhạt, chữ đỏ), console cũng không có cảnh báo. Prop `danger` không cho ra đúng kiểu nền nhạt đó ở variant nào, gần nhất là khi đi cùng variant `default` (viền và chữ đỏ trên nền bề mặt). Nếu vẫn muốn nền đỏ nhạt, bạn có thể dùng `tone-danger`, giá trị này không bị đánh dấu là không còn khuyến nghị.

## Kích thước

`size` là `xs`, `sm`, `base` (mặc định), `md` hoặc `lg`. Nếu giá trị không hợp lệ, nút dùng `base`.

## Hình dạng

`shape` là `default` (bo góc), `flat` (không bo góc) hoặc `circle`.

- Nút `circle` chỉ có icon mà không có nhãn là một hình tròn ở mọi kích thước, với chiều rộng bằng chiều cao và icon nằm giữa. Khi loading, nút vẫn tròn như vậy. Vì nút không có chữ, bạn cần đặt tên cho nút bằng `ariaLabel` (hoặc `aria-label`).
- Nút `circle` có nhãn thì có dạng viên thuốc. Nút `circle` có thêm `block` cũng vậy, vì khi đó nút chiếm toàn bộ chiều rộng.
- Component coi nút là không có nhãn khi các slot `left`, `default` và `right` đều trống (trong React và Svelte là không có children). Vì vậy bạn hãy đặt icon vào `icon`. Nếu icon nằm ở vị trí của nhãn thì component tính đó là nhãn, và chữ ẩn đặt bên cạnh cũng được tính như vậy. Trong Svelte, ngay cả một `{#if}` rỗng cũng được tính là nhãn, nên hãy viết riêng một nút có nhãn và một nút không có nhãn.
- Với HTML thuần, CSS không thể biết nút thiếu chữ, nên bạn cần thêm `ispa-button--icon-only` bên cạnh `ispa-button--round`.

## Biểu tượng

Bạn đặt biểu tượng trong slot `icon`, hoặc truyền một VNode hay một component cho prop `icon` (ví dụ `:icon="h(SaveOutlined)"`). Biểu tượng nằm trước nhãn, và khi nút `loading` thì vòng xoay hiện ở đúng chỗ đó.

## Hoàn thành

`done` cho người dùng biết thao tác đã xong. Lúc này một dấu tích hiện ra thay cho icon hoặc vòng xoay, còn nút nhận `data-state="done"` và đổi sang màu thành công, tùy theo biến thể:

- `primary` và `solid-*`: nền xanh lá đậm.
- `default` và `dashed`: viền và chữ màu xanh lá.
- `ghost`, `text` và `link`: chỉ chữ màu xanh lá.
- Các biến thể còn lại: nền xanh lá nhạt, chữ tối.

Nhãn của nút không đổi. Component chỉ thêm vào sau nhãn chữ `Done` được ẩn trên màn hình, nhờ đó trình đọc màn hình cũng đọc được trạng thái mới trong tên của nút. Nếu nút đang disabled, nút vẫn giữ giao diện disabled.

- Trang tự đặt `done` rồi tự xóa. Nếu có `doneFor` (tính bằng mili giây, mặc định `0`), sau khoảng thời gian đó nút phát `update:done` với giá trị `false` để yêu cầu xóa. Vì vậy, chỉ cần `v-model:done` cùng `done-for="2000"` là dấu xác nhận hiện lên rồi tự mất sau hai giây.
- Nút không có icon thì rộng vừa bằng nhãn. Khi vòng xoay hoặc dấu tích xuất hiện, nút giãn thêm 22px (icon và khoảng cách) trong thời lượng base rồi co lại sau đó, nên phần tử đứng cạnh cũng bị xê dịch chừng đó. Nút đã có icon thì giữ nguyên chiều rộng ở cả ba trạng thái idle, loading và done, vì vòng xoay và dấu tích hiện ngay tại chỗ của icon.
- Cách hiển thị này chỉ áp dụng khi trang truyền `done` (kể cả `false`) hoặc `doneFor`. Nếu không có cả hai prop, nút hiển thị như trước và vòng xoay hiện ra ngay.
- Khi trang bật hiệu ứng chuyển động expressive, dấu tích phóng to từ 60% trong 150ms. Nếu không bật, dấu tích hiện ra ngay.

## Phần tử được hiển thị

| Điều kiện | Phần tử |
|---|---|
| không có `to` và `href`, `as="button"` | `<button type="nativeType">` |
| `as="a"`, hoặc có `href` mà không có `to` | `<a href>` |
| có `to`, hoặc `as="router-link"`, với tùy chọn plugin `router: true` và vue-router đã được cài trong ứng dụng | `RouterLink` |
| có `to`, hoặc `as="router-link"`, trong các trường hợp còn lại | `<a>`; `href` là `to` khi `to` là chuỗi |

Package không bao giờ import vue-router mà dùng component `RouterLink` do ứng dụng đăng ký.

## Disabled và loading

Nút disabled và nút đang loading đều có `aria-disabled="true"`, không phát `click`, không mở liên kết và không gửi form, kể cả khi người dùng nhấn Enter trong một ô nhập của form. Nút submit đang loading còn chặn luôn event `submit` của form chứa nó, nên form không bị gửi lại qua một nút submit khác hoặc qua `requestSubmit()`. Riêng cú bấm làm `loading` bật lên thì vẫn gửi form như bình thường. Nút có `formnovalidate` cũng bị chặn, còn `form.submit()` trong script thì không, vì lệnh này không phát event nào (xem bảng "Các cách gửi form" trong `form.md`). Hai trạng thái khác nhau ở cách xử lý focus:

- `disabled`: nút không phản ứng với con trỏ. Thẻ button có thêm thuộc tính `disabled`, còn liên kết có `tabindex="-1"`, nên cả hai đều không nhận focus.
- `loading`: nút không có `disabled` và cũng không có `tabindex`. Nhờ vậy, focus vẫn ở trên nút vừa bấm trong lúc tác vụ đang chạy, trình đọc màn hình có thể báo là nút đang bận, và tooltip trên nút vẫn mở được. Nút đặt `aria-busy="true"` và hiện vòng xoay thay cho slot `icon`. Màu của nút không đổi, nút chỉ ngừng phản hồi con trỏ.

Khi có cả hai, focus được xử lý theo `disabled`. Adapter phải tự chặn cú click trước mọi listener khác trên nút. Trong Blade, plugin Alpine làm việc này cho cả trang.

Nút chỉ chặn được những gì xảy ra sau khi `loading` đã bật. Nếu `requestSubmit()` được gọi hai lần trong cùng một task, trước khi trang kịp bật `loading`, thì cả hai lần đều đến handler submit. Vì vậy, handler nào chỉ được phép chạy một lần thì cần tự giữ một biến cờ:

```ts
let saving = false
async function onSubmit() {
  if (saving) return
  saving = true
  try {
    await save()
  } finally {
    saving = false
  }
}
```

## Focus

Nút không có class riêng cho focus. Khi nhận focus, nút hiện đường outline lấy từ quy tắc nền của token (`:focus-visible`), và adapter không bao giờ được xóa đường này.

## Slot

Bên trong nút, các phần xếp theo thứ tự `icon` (hoặc vòng xoay), `left`, `default`, `right`. Nút chỉ có biểu tượng thì cần `ariaLabel`.

## Hiệu ứng glow

`glow` dành cho nút kêu gọi hành động (call to action). Prop này thêm một vòng sáng mỏng sát bên ngoài nút khi nút không bị disabled. Vòng sáng nằm ở một lớp phía sau, lớn hơn nút, nên nhãn và vùng bấm vẫn giữ nguyên kích thước. Vì chỉ để trang trí, vòng sáng được ẩn khỏi trình đọc màn hình (`aria-hidden`). Nút `link`, `text`, nút disabled và nút loading không có vòng sáng.

Vòng sáng chỉ hiện khi có `data-look="expressive"`. Nếu bật thêm `data-motion="expressive"`, vòng sáng xoay chậm, mỗi vòng mất 4 giây, và chỉ thuộc tính `rotate` thay đổi. Khi người dùng chọn giảm chuyển động, vòng sáng đứng yên. Nếu không bật hai công tắc này, nút trông y như khi không có `glow`. Bạn cũng cần để ý phần tử cha có `overflow: hidden`, vì phần tử này sẽ cắt mất 3px mà vòng sáng chiếm bên ngoài nút.

## Lớp expressive

Với `data-motion="expressive"`, nút (trừ `link` và `text`) co lại còn `scale-[.97]` trong 120ms khi nhấn và nhấc lên 1px khi rê chuột. Với `data-look="expressive"`, các nút `primary` và `solid-*` có bóng `shadow-soft`, chuyển thành `shadow-lift` khi rê chuột. Nút disabled và nút loading không có hiệu ứng nào. Nếu không bật các công tắc này, nút không thay đổi.
