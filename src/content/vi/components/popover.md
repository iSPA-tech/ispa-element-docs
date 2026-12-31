---
summary: "Bảng có tiêu đề và nội dung, mở ra bên cạnh một phần tử khi rê chuột, nhấp hoặc focus."
keyboard:
  - "đóng bảng và trả focus về phần tử kích hoạt, trừ khi focus đang ở một trường khác"
  - "Khi trigger là focus: đưa focus vào phần tử kích hoạt sẽ mở bảng, còn rời khỏi phần tử đó sẽ đóng bảng. Khi trigger là click: nhấn Tab vượt quá một trong hai đầu của bảng sẽ đóng bảng và quay về phần tử kích hoạt."
reduced:
  - "xuất hiện ngay lập tức"
---
# Popover

Bọc popover quanh một phần tử. Tiêu đề lấy từ `title` (hoặc slot `title`), còn phần nội dung đặt trong slot `content`.

```vue
<i-popover v-model="open" trigger="click" placement="bottomRight" title="Columns">
  <i-button>Columns</i-button>
  <template #content>...</template>
</i-popover>
```

Padding là 12px và bo góc 8px. Tiêu đề có cỡ chữ 14px, đậm, và cách phần nội dung 8px. Bảng không có mũi tên. `v-model` (`v-model:open`) giữ trạng thái mở.

## Hành vi

- `click` là kiểu mặc định: bảng được bật hoặc tắt, đóng khi nhấp ra ngoài hoặc nhấn Escape, và focus chuyển đến phần tử tương tác đầu tiên trong bảng.
- `hover` mở bảng sau 0.15 giây kể từ khi con trỏ đi vào, và đóng sau 0.1 giây kể từ khi con trỏ rời đi. Con trỏ có thể nằm trên bảng.
- `focus` mở bảng khi phần tử kích hoạt nhận focus.
- `overlayClassName` được thêm vào bảng. `overlayStyle` và `overlayInnerStyle` là các object CSS, được đặt lên bảng với `important`. Lớp ngoài và lớp trong thực ra là cùng một bảng, và style của lớp trong được ưu tiên. `zIndex` không được hỗ trợ, vì bảng nằm ở top layer hoặc bên trong dialog.
- Với `focus`, chuyển focus từ bảng sang phần tử khác sẽ đóng bảng, giống như khi rời khỏi phần tử kích hoạt.
- Escape chỉ trả focus về phần tử kích hoạt khi focus đang ở phần tử kích hoạt, ở trong bảng hoặc không ở đâu cả: bảng được mở bằng con trỏ không lấy focus khỏi trường mà người dùng đang gõ. Dropdown cũng vậy.
- Khi bảng nằm trong một dialog đang mở, bảng được đặt bên trong dialog đó.

## Lớp expressive

Khi `data-motion="expressive"`, bảng mờ dần hiện ra và phóng to từ điểm neo (`animate-pop-in`, 160ms). Gốc phóng to theo `data-placement`, nên bảng bị lật lên phía trên điểm neo sẽ lớn dần từ phía dưới. Khi `data-look="expressive"`, bảng có nền mờ kiểu kính (`bg-glass`, `backdrop-blur-md`, `inset-ring-glass-line`, `shadow-lift`). Bảng không có hiệu ứng khi đóng: nó bị gỡ ngay, nên không để lại bảng mờ dở dang nào.
