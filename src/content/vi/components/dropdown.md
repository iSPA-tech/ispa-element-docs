---
summary: "Menu hoặc panel khác mở ra bên cạnh một phần tử khi hover, nhấp hoặc nhấp chuột phải."
keyboard:
  - "trên phần tử kích hoạt, mở panel và chuyển focus đến mục menu khả dụng đầu tiên"
  - "trên phần tử kích hoạt khi panel đang mở, chuyển focus vào menu"
  - "đóng panel và trả focus về phần tử kích hoạt"
  - "đóng panel và chuyển focus sang phần tử tiếp theo"
reduced:
  - "hiện ngay lập tức"
---
# Dropdown

Bọc quanh phần tử mở panel. Slot `overlay` chứa một `i-menu`; menu nhận giao diện dropdown
(padding 4px, bo góc 8px, đổ bóng, mục có padding 5px 12px với chiều cao dòng 22px).

```vue
<i-dropdown :trigger="['click']" placement="bottomRight">
  <i-button>Actions</i-button>
  <template #overlay>
    <i-menu @click="({ key }) => run(key)">
      <i-menu-item key="edit">Edit</i-menu-item>
      <i-menu-divider />
      <i-menu-item key="remove" danger>Delete</i-menu-item>
    </i-menu>
  </template>
</i-dropdown>
```

`trigger` nhận một tên hoặc một mảng tên. `v-model` (là `v-model:open` trong ant-design) giữ trạng thái mở; khi được
bind thì dropdown ở chế độ controlled. Dropdown không thêm phần tử nào bao quanh phần tử kích hoạt.

## Hành vi

- Hover mở panel sau 0,15 giây và đóng sau 0,1 giây kể từ khi con trỏ rời khỏi phần tử kích hoạt và panel. Con trỏ có thể
  dừng trên panel.
- Nhấp để bật/tắt. Nhấp chuột phải (`contextmenu`) mở panel tại vị trí con trỏ.
- Nhấp ra ngoài, Escape và Tab đều đóng panel. Nhấp vào một mục menu sẽ đóng panel, kể cả khi trình xử lý nhấp của
  trang tự ném lỗi.
- Nhấp chuột mở menu và giữ focus ở phần tử kích hoạt. Mở bằng bàn phím thì chuyển focus đến
  mục khả dụng đầu tiên.
- Bên trong một dialog đang mở, panel được đặt bên trong dialog đó, nên không bị che khuất phía sau.
- Không có mũi tên, giống như tooltip và popconfirm.

## Chế độ expressive

Với `data-motion="expressive"`, dropdown mờ dần và phóng to từ điểm neo (`animate-pop-in`, 160ms), gốc phóng to theo `data-placement`, nên panel bị lật lên phía trên điểm neo sẽ phóng ra từ cạnh dưới. Với `data-look="expressive"`, menu của nó là một bề mặt kính mờ (`bg-glass`, `backdrop-blur-md`, `inset-ring-glass-line`, `shadow-lift`). Dropdown không có hiệu ứng thoát: khi đóng, nó bị gỡ ngay, nên không còn panel mờ dở dang.
