---
summary: "Bảng có tiêu đề và nội dung, mở ra bên cạnh một phần tử khi rê chuột, nhấp hoặc focus."
keyboard:
  - "Escape: đóng bảng và trả focus về phần tử kích hoạt."
  - "Khi trigger là focus: đưa focus vào phần tử kích hoạt sẽ mở bảng, còn rời khỏi phần tử đó sẽ đóng bảng."
reduced:
  - "xuất hiện ngay lập tức"
---
# Popover

Bọc quanh một phần tử. `title` (hoặc slot `title`) là tiêu đề. Slot `content` là phần nội dung.

```vue
<i-popover v-model="open" trigger="click" placement="bottomRight" title="Columns">
  <i-button>Columns</i-button>
  <template #content>...</template>
</i-popover>
```

Padding là 12px và bo góc 8px. Tiêu đề có cỡ chữ 14px, đậm, và cách phần nội dung 8px. Bảng không có mũi tên. `v-model` (`v-model:open`) giữ trạng thái mở.

## Hành vi

- `hover` là kiểu mặc định. Bảng mở sau 0.1 giây kể từ khi con trỏ đi vào, và đóng sau 0.1 giây kể từ khi con trỏ rời đi. Con trỏ có thể nằm trên bảng.
- `click` bật hoặc tắt bảng. Bảng đóng khi nhấp ra ngoài hoặc nhấn Escape.
- `focus` mở bảng khi phần tử kích hoạt nhận focus.
- `overlayClassName` được thêm vào bảng. `overlayStyle` và `overlayInnerStyle` là các object CSS, được đặt lên bảng với `important`. Lớp ngoài và lớp trong thực ra là cùng một bảng, và style của lớp trong được ưu tiên. `zIndex` không được hỗ trợ, vì bảng nằm ở top layer hoặc bên trong dialog.
- Khi bảng nằm trong một dialog đang mở, bảng được đặt bên trong dialog đó.

## Chế độ expressive

Khi `data-motion="expressive"`, bảng mờ dần hiện ra và phóng to từ điểm neo (`animate-pop-in`, 160ms). Gốc phóng to theo `data-placement`, nên bảng bị lật lên phía trên điểm neo sẽ lớn dần từ phía dưới. Khi `data-look="expressive"`, bảng có nền mờ kiểu kính (`bg-glass`, `backdrop-blur-md`, `inset-ring-glass-line`, `shadow-lift`). Bảng không có hiệu ứng khi đóng: nó bị gỡ ngay, nên không để lại bảng mờ dở dang nào.
