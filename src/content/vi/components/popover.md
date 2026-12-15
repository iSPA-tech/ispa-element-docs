---
summary: "Bảng có tiêu đề và nội dung, mở ra bên cạnh một phần tử khi hover, click hoặc focus."
keyboard:
  - "đóng bảng và trả focus về phần tử kích hoạt"
  - "với trigger focus, việc focus vào phần tử kích hoạt sẽ mở bảng và việc rời đi sẽ đóng bảng"
reduced:
  - "xuất hiện ngay lập tức"
---
# Popover

Bọc quanh một phần tử. `title` (hoặc slot `title`) là tiêu đề; slot `content` là phần nội dung.

```vue
<i-popover v-model="open" trigger="click" placement="bottomRight" title="Columns">
  <i-button>Columns</i-button>
  <template #content>...</template>
</i-popover>
```

Padding là 12px, bo góc 8px, tiêu đề cỡ 14px đậm vừa với khoảng cách 8px bên dưới, và bảng không có mũi tên. `v-model` (`v-model:open`) giữ trạng thái mở.

## Hành vi

- `hover` (mặc định) mở bảng sau 0.1 giây kể từ khi con trỏ đi vào và đóng sau 0.1 giây kể từ khi con trỏ rời đi; con trỏ được phép dừng trên bảng. `click` bật tắt bảng và đóng khi click ra ngoài hoặc nhấn Escape. `focus` mở bảng khi nhận focus.
- `overlayClassName` được thêm vào bảng. `overlayStyle` và `overlayInnerStyle` là các đối tượng thuộc tính CSS được đặt lên bảng với `important`; lớp ngoài và lớp trong của ant-design ở đây là một bảng duy nhất, và style của lớp trong được ưu tiên. `zIndex` không được hỗ trợ: bảng nằm ở top layer hoặc bên trong hộp thoại.
- Bên trong một hộp thoại đang mở, bảng được đặt bên trong hộp thoại đó.

## Hiệu ứng expressive

Với `data-motion="expressive"`, bảng mờ dần hiện ra và phóng to từ điểm neo của nó (`animate-pop-in`, 160ms), với gốc co giãn đi theo `data-placement`, nên một bảng bị lật lên phía trên điểm neo sẽ lớn dần từ phía dưới. Với `data-look="expressive"`, bảng là một bề mặt mờ kiểu kính (`bg-glass`, `backdrop-blur-md`, `inset-ring-glass-line`, `shadow-lift`). Bảng không có hiệu ứng thoát: khi đóng, nó bị gỡ ngay lập tức, nên không để lại một bảng mờ dở.
