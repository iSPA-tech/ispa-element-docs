---
summary: "Panel có tiêu đề và nội dung, mở ra bên cạnh một phần tử khi người dùng rê chuột, bấm hoặc focus vào phần tử đó."
keyboard:
  - "Đóng panel và trả focus về phần tử kích hoạt, trừ khi focus đang ở một ô nhập khác."
  - "Khi trigger là focus: panel mở khi phần tử kích hoạt nhận focus và đóng khi focus rời đi. Khi trigger là click: nếu nhấn Tab vượt quá một trong hai đầu của panel, panel đóng và focus quay về phần tử kích hoạt."
reduced:
  - "Xuất hiện ngay lập tức."
---
# Popover

Bạn đặt phần tử dùng để mở panel vào trong popover. Tiêu đề lấy từ `title` (hoặc slot `title`), còn nội dung đặt trong slot `content`.

```vue
<i-popover v-model="open" trigger="click" placement="bottomRight" title="Columns">
  <i-button>Columns</i-button>
  <template #content>...</template>
</i-popover>
```

Panel có padding 12px, bo góc 8px và không có mũi tên. Tiêu đề dùng chữ đậm cỡ 14px, cách phần nội dung 8px. `v-model` (`v-model:open`) giữ trạng thái mở.

## Hành vi

- `click` là kiểu mặc định. Mỗi cú bấm mở hoặc đóng panel, và panel cũng đóng khi người dùng bấm ra ngoài hoặc nhấn Escape. Khi panel mở, focus chuyển đến ô nhập hoặc nút đầu tiên bên trong.
- `hover` mở panel 0.15 giây sau khi con trỏ đi vào và đóng 0.1 giây sau khi con trỏ rời đi. Panel vẫn mở khi con trỏ nằm trên panel.
- `focus` mở panel khi phần tử kích hoạt nhận focus.
- `overlayClassName` được thêm vào panel. `overlayStyle` và `overlayInnerStyle` là các object chứa thuộc tính CSS, được đặt lên panel với `important`. Ở đây lớp ngoài và lớp trong là cùng một panel, nên khi hai object có thuộc tính trùng nhau thì `overlayInnerStyle` được ưu tiên. `zIndex` không được hỗ trợ, vì panel nằm ở top layer hoặc bên trong dialog.
- Với kiểu `focus`, panel đóng khi focus chuyển từ panel sang phần tử khác, giống như khi focus rời khỏi phần tử kích hoạt.
- Khi người dùng nhấn Escape, focus chỉ quay về phần tử kích hoạt nếu đang ở phần tử đó, ở trong panel hoặc không ở đâu cả. Nhờ vậy, một panel mở bằng con trỏ không lấy mất focus của ô mà người dùng đang gõ. Dropdown cũng hoạt động như vậy.
- Nếu popover nằm trong một dialog đang mở, panel cũng được đặt bên trong dialog đó.

## Lớp expressive

Khi có `data-motion="expressive"`, panel hiện dần và phóng to từ phía phần tử kích hoạt (`animate-pop-in`, 160ms). Điểm gốc của hiệu ứng đi theo `data-placement`, nên khi panel lật lên phía trên, nó lớn dần từ dưới lên. Khi có `data-look="expressive"`, panel có bề mặt kính mờ (`bg-glass`, `backdrop-blur-md`, `inset-ring-glass-line`, `shadow-lift`). Panel không có hiệu ứng khi đóng mà được gỡ ngay, nên không để lại một panel đang mờ dở.
