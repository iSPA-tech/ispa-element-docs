---
summary: "Hộp thoại nằm trên trang với tiêu đề, phần thân và các nút OK, Cancel, xây dựng trên phần tử dialog modal gốc của trình duyệt."
keyboard:
  - "phát cancel và yêu cầu đóng, trừ khi keyboard là false"
  - "chuyển giữa các điều khiển của hộp thoại; trang phía sau bị vô hiệu hóa (inert)"
  - "nhấn nút đang được focus, kể cả nút đóng"
reduced:
  - "xuất hiện ngay lập tức"
---
# Modal

Hộp thoại nằm trên trang và chặn trang cho đến khi người dùng trả lời. Nó là một `<dialog>` gốc được mở bằng `showModal()`: nó nằm trong top layer của trình duyệt, nên không cần z-index để quyết định thứ tự hiển thị, trang phía sau bị vô hiệu hóa, và phím Escape đến dưới dạng event `cancel` do component kiểm soát.

```vue
<i-modal v-model="open" title="Rename the tag" :confirm-loading="saving" @ok="save" @cancel="reset">
  <i-input v-model="name" />
</i-modal>
```

Component không bao giờ tự đóng: OK, Cancel, nút đóng, một cú nhấp vào vùng tối và phím Escape phát `ok` hoặc `cancel` (cùng `update:modelValue` với giá trị `false` cho bốn cách hủy); trang là nơi đặt `modelValue`. Đây là cách modal của ant-design hoạt động.

## Hành vi

- Phần thân được render ở lần đầu modal mở và được giữ lại sau đó. Với `destroyOnClose`, nó bị gỡ khi đóng.
- Phím Escape và cú nhấp vào vùng tối sẽ hủy, trừ khi `keyboard` hoặc `maskClosable` là false. Thao tác nhấn bắt đầu bên trong hộp thoại và kết thúc ở vùng tối (kéo chuột qua văn bản) không bị tính là hủy.
- Khi mở, trình duyệt chuyển focus đến điều khiển đầu tiên bên trong; khi đóng, focus quay lại phần tử đã giữ focus trước đó.
- Trang không cuộn phía sau hộp thoại. Các modal lồng nhau khóa trang một lần và chỉ nhả khóa khi modal cuối cùng đóng.
- `afterClose` được phát khi hộp thoại đã đóng xong.
- `footer`: nếu bỏ qua, phần chân gồm Cancel (button mặc định) và OK (primary, xoay khi `confirmLoading`), cách nhau 8px, căn phải. `null` hoặc `false` ẩn nó; slot `footer` thay thế nó.
- `okType="danger"` là button mặc định màu đỏ của ant-design; muốn nút OK tô đặc màu đỏ, hãy dùng `:ok-button-props="{ danger: true }"`.
- `width` là số theo pixel hoặc bất kỳ độ dài CSS nào, kể cả `100%`. Nó không bao giờ vượt quá chiều rộng viewport trừ 32px.
- `wrapClassName` được thêm vào `<dialog>` gốc; `class` và `style` trên component được chuyển đến panel.
- `fullscreen` làm panel lấp đầy viewport: không có chiều rộng, khoảng cách phía trên, margin hay bo góc, là một cột flex mà phần thân chiếm phần chiều cao còn lại và cuộn được, còn phần đầu và phần chân giữ nguyên vị trí.
- `bodyStyle` là một đối tượng các thuộc tính CSS được đặt trên phần tử thân.

## Expressive

Với `data-motion="expressive"`, panel bật ra (`animate-pop-in`, 220ms, hiệu ứng lò xo) và vùng tối hiện dần trong 200ms. Với `data-look="expressive"` không có gì thay đổi. Không có hiệu ứng khi đóng.
