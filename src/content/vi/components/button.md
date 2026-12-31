---
summary: "Nút hành động, cũng có thể hiển thị như một liên kết. Có nhiều variant màu, năm kích thước và trạng thái loading."
keyboard:
  - "Nhấn Enter hoặc Space để kích hoạt nút. Khi đang loading, phím không làm gì."
  - "Nhấn Enter để đi theo liên kết khi nút hiện thành liên kết."
reduced:
  - "Nút đổi trạng thái ngay lập tức."
  - "Quy tắc nền của token ép vòng quay xuống 0.01ms, nên vòng xoay không còn trông như đang chuyển động."
  - "Vòng sáng đứng yên."
  - "Dấu tích đổi ngay lập tức."
---
# Button

## Các biến thể

- `default` và `neutral`: nền bề mặt với một viền trong đậm. Đây là hành động phụ thông thường.
- `primary`: nền theo màu thương hiệu. Mỗi view nên chỉ có một nút này.
- `ghost`, `muted`, `secondary`: trong suốt, chỉ hiện nền khi rê chuột vào.
- `success`, `warning`, `danger`, `info` (cũng có `tone-*`): nền màu trạng thái nhạt, với chữ màu tối.
- `gray`, `red`, `yellow`, `green`, `blue`, `indigo`, `purple`, `pink`: các màu thô của bảng màu. Được giữ lại cho những nơi đang dùng sẵn.
- `solid-green`, `solid-cyan`, `solid-yellow`, `solid-indigo` (có nền) và `outline-green`, `outline-cyan` (viền màu, có nền khi rê chuột): được giữ lại cho những nơi đang dùng sẵn.
- `link`: chữ theo màu thương hiệu, không có nền. `text`: chữ có màu đầy đủ, không có viền, nền nhạt hiện ra khi rê chuột. `dashed`: nút trung tính có viền nét đứt.
- Nếu variant không hợp lệ, component hiển thị như `gray` trong Vue và Blade, và như `default` trong React, Svelte và Astro.

`danger` (boolean) là cách để đánh dấu một hành động phá hủy. Nó chuyển nút `primary`, `default`, `dashed`, `ghost`, `text` hoặc `link` sang màu đỏ, theo đúng kiểu của nó: có nền, có viền hoặc chỉ có chữ. `ghost` bỏ nền của nút `primary`, `default` hoặc `dashed`, và giữ lại viền và chữ. Cách này phù hợp khi nút đặt trên nền có màu. Các variant khác bỏ qua cả hai prop này.

### Không còn khuyến nghị: `variant="danger"`

Hãy dùng prop `danger` thay thế. Giá trị này vẫn hoạt động và hiển thị như trước (nền đỏ nhạt với chữ đỏ), không có cảnh báo trên console. Không có cách kết hợp `danger` nào cho ra đúng kiểu nhạt đó; gần nhất là `danger` trên variant `default` (viền và chữ đỏ trên nền bề mặt). `tone-danger` cũng cho kiểu nhạt này và không nằm trong diện không còn khuyến nghị.

## Kích thước

`size` là `xs`, `sm`, `base` (mặc định), `md` hoặc `lg`. Kích thước không hợp lệ được tính là `base`.

## Hình dạng

`shape` là `default` (bo góc), `flat` (không bo góc) hoặc `circle`.

- Nút `circle` chỉ có icon, không có nhãn, là hình tròn đúng nghĩa ở mọi kích thước: rộng bằng cao, icon nằm giữa. Nút vẫn giữ hình tròn khi đang loading. Vì không có chữ, nút cần có tên: `ariaLabel` (hoặc `aria-label`).
- Nút `circle` có nhãn thì có dạng viên thuốc. Nút `block`, tức nút chiếm toàn bộ chiều rộng, cũng vậy.
- "Không có nhãn" được xét theo những gì component nhìn thấy: không có gì trong các slot `left`, `default` và `right` (trong React và Svelte là không có children). Icon đặt trong `icon`; icon viết ở vị trí nhãn được tính là nhãn, chữ ẩn đặt bên cạnh cũng vậy. Trong Svelte, một `{#if}` rỗng cũng được tính là nhãn: hãy viết riêng một nút có nhãn và một nút không có nhãn.
- HTML thuần: CSS không biết được là thiếu chữ, nên trang cần thêm `ispa-button--icon-only` bên cạnh `ispa-button--round`.

## Biểu tượng

Slot `icon`, hoặc prop `icon` với một VNode hay một component (ví dụ `:icon="h(SaveOutlined)"`), nằm trước nhãn. Khi `loading`, vòng xoay thay vào vị trí của biểu tượng.

## Hoàn thành

`done` đánh dấu thao tác đã xong. Một dấu tích thay cho icon, hoặc thay cho vòng xoay. Nút nhận `data-state="done"` và đổi sang màu thành công, theo từng biến thể:

- `primary` và `solid-*`: nền xanh lá đậm.
- `default` và `dashed`: viền và chữ màu xanh lá.
- `ghost`, `text` và `link`: chỉ chữ màu xanh lá.
- Các biến thể còn lại: nền xanh lá nhạt, chữ tối.

Nhãn vẫn giữ nguyên. Sau nhãn, component thêm chữ `Done` ẩn khỏi mắt, chỉ trình đọc màn hình nghe thấy. Nhờ vậy tên của nút cũng nói rõ trạng thái mới. Nút disabled vẫn giữ kiểu disabled.

- Trang đặt `done`, rồi xóa nó đi khi cần. `doneFor` (tính bằng mili giây, mặc định `0`) khiến nút tự phát `update:done` với giá trị `false` sau khoảng thời gian đó. Vì vậy `v-model:done` cùng `done-for="2000"` tạo ra một thông báo xác nhận chỉ hiện trong vài giây.
- Nút không có icon thì rộng vừa bằng nhãn. Khi hiện vòng xoay hoặc dấu tích, nút giãn thêm 22px (icon và khoảng cách) theo thời lượng base, sau đó co lại, nên phần tử đứng cạnh cũng dịch chuyển chừng đó. Nút có icon riêng thì giữ nguyên chiều rộng ở cả ba trạng thái idle, loading và done, vì vòng xoay và dấu tích hiện ngay tại chỗ của icon.
- Cách này áp dụng khi trang truyền `done` (kể cả `false`) hoặc `doneFor`. Nếu không truyền cả hai prop, nút hiển thị như trước và vòng xoay hiện ra ngay.
- Dấu tích phóng to từ 60% trong 150ms khi bật hiệu ứng expressive. Nếu không, dấu tích hiện ngay.

## Phần tử được hiển thị

| Điều kiện | Phần tử |
|---|---|
| không có `to` và `href`, `as="button"` | `<button type="nativeType">` |
| `as="a"`, hoặc có `href` mà không có `to` | `<a href>` |
| có `to`, hoặc `as="router-link"`, với tùy chọn plugin `router: true` và vue-router đã được cài trong ứng dụng | `RouterLink` |
| có `to`, hoặc `as="router-link"`, trong các trường hợp còn lại | `<a>`; `href` là `to` khi `to` là chuỗi |

Package không bao giờ import vue-router. Nó dùng component `RouterLink` mà ứng dụng đã đăng ký.

## Disabled và loading

Nút disabled và nút đang loading đều đặt `aria-disabled="true"`, không phát `click`, không đi theo liên kết và không submit form, kể cả khi người dùng nhấn Enter trong một field của form. Một nút submit đang loading còn chặn event `submit` của chính form chứa nó, nên form không bị gửi lại qua một nút submit khác hoặc qua `requestSubmit()`. Cú click bật `loading` vẫn submit form. Nút có `formnovalidate` cũng bị chặn; `form.submit()` trong script không phát event nào và không bị chặn (bảng "Các cách gửi form" trong `form.md`). Hai trạng thái khác nhau ở focus:

- `disabled`: nút bỏ qua con trỏ. Nút HTML gốc còn nhận thuộc tính `disabled`, còn liên kết nhận `tabindex="-1"`, nên cả hai đều không nhận focus.
- `loading`: không có `disabled` và không có `tabindex`. Người vừa bấm nút vẫn giữ focus trong khi thao tác đang chạy, trình đọc màn hình có thể báo là nút đang bận, và tooltip trên nút vẫn mở được. Nút đặt `aria-busy="true"`, và một vòng xoay thay thế slot `icon`. Nút đang loading giữ nguyên màu và chỉ ngừng phản hồi con trỏ.

Khi có cả hai, `disabled` quyết định focus. Adapter phải tự chặn cú click, trước mọi listener khác trên nút. Trong Blade, plugin Alpine làm việc này cho cả trang.

Nút chỉ có thể chặn những gì xảy ra sau khi `loading` đã bật. Hai lần gọi `requestSubmit()` trong cùng một task, trước khi trang bật `loading`, đều đến được handler submit, nên một handler chỉ được chạy một lần cần tự giữ cờ riêng:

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

Nút không thêm class focus nào. Chỉ báo focus là đường viền outline từ quy tắc nền của token (`:focus-visible`). Nút không bao giờ được xóa đường viền này.

## Slot

Thứ tự các phần bên trong nút là: `icon` (hoặc vòng xoay), `left`, `default`, `right`. Nút chỉ có biểu tượng cần có `ariaLabel`.

## Hiệu ứng glow

`glow` dành cho nút kêu gọi hành động. Khi nút đang bật, một vòng sáng mỏng nằm ngay bên ngoài nút. Vòng sáng được vẽ bởi một lớp nằm sau nút và lớn hơn nút, nên nhãn và vùng bấm của nút giữ nguyên kích thước. Vòng sáng chỉ mang tính trang trí, nên được ẩn khỏi trình đọc màn hình (`aria-hidden`). Nút `link`, `text`, nút disabled và nút loading không có vòng sáng.

Vòng sáng cần `data-look="expressive"`. Khi bật thêm `data-motion="expressive"`, vòng sáng xoay chậm, mỗi vòng mất 4 giây, và chỉ xoay theo thuộc tính `rotate`. Khi người dùng bật giảm chuyển động, vòng sáng đứng yên. Nếu không bật hai công tắc này, nút trông y như khi không có option `glow`. Nếu phần tử cha có `overflow: hidden`, phần cha sẽ cắt mất 3px mà vòng sáng chiếm bên ngoài nút.

## Lớp expressive

Với `data-motion="expressive"`, nút đang bật (trừ `link` và `text`) co lại còn `scale-[.97]` trong 120ms khi nhấn, và nhấc lên 1px khi rê chuột. Với `data-look="expressive"`, các nút `primary` và `solid-*` có `shadow-soft`, và có `shadow-lift` khi rê chuột. Nút disabled và nút loading không có hiệu ứng nào. Nếu không bật các công tắc này, mọi thứ giữ nguyên.
