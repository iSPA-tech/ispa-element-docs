---
summary: "Menu hoặc panel khác, mở ra bên cạnh một phần tử khi rê chuột, nhấp hoặc nhấp chuột phải."
keyboard:
  - "Enter, Space hoặc mũi tên xuống khi đang ở phần tử kích hoạt: mở panel và chuyển focus đến mục menu khả dụng đầu tiên."
  - "Mũi tên xuống khi phần tử kích hoạt đang mở: chuyển focus vào menu."
  - "Escape: đóng panel và trả focus về phần tử kích hoạt."
  - "Tab: đóng panel và chuyển sang phần tử kế tiếp."
reduced:
  - "hiện ngay lập tức"
---
# Dropdown

Bọc quanh phần tử sẽ mở panel. Slot `overlay` chứa một `i-menu`. Menu đó có giao diện của dropdown: padding 4px, bo góc 8px và có bóng. Mỗi mục có padding 5px 12px và chiều cao dòng 22px.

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

`trigger` nhận một tên hoặc một mảng tên. `v-model` giữ trạng thái mở. Khi bạn truyền `v-model`, dropdown chuyển sang chế độ controlled, nghĩa là trang quyết định trạng thái mở. Dropdown không thêm phần tử nào bao quanh phần tử kích hoạt.

## Hành vi

- Khi rê chuột vào, panel mở sau 0,15 giây. Khi con trỏ rời khỏi cả phần tử kích hoạt lẫn panel, panel đóng sau 0,1 giây. Con trỏ có thể nằm yên trên panel.
- Nhấp để bật hoặc tắt panel. Nhấp chuột phải (`contextmenu`) mở panel tại vị trí con trỏ.
- Nhấp ra ngoài, Escape hoặc Tab đều đóng panel. Nhấp vào một mục menu cũng đóng panel, kể cả khi trình xử lý nhấp của trang bị lỗi.
- Nhấp chuột mở menu và giữ focus ở phần tử kích hoạt. Nếu mở bằng bàn phím, focus chuyển đến mục khả dụng đầu tiên.
- Khi dropdown nằm trong một dialog đang mở, panel cũng được đặt bên trong dialog đó. Nhờ vậy panel không bị dialog che khuất.
- Không có mũi tên chỉ hướng, giống như tooltip và popconfirm.

## Chế độ expressive

Khi `data-motion="expressive"`, dropdown mờ dần và phóng to từ điểm neo (`animate-pop-in`, 160ms). Gốc phóng to theo `data-placement`, nên panel bị lật lên phía trên điểm neo sẽ phóng ra từ cạnh dưới. Khi `data-look="expressive"`, menu có nền mờ kiểu kính (`bg-glass`, `backdrop-blur-md`, `inset-ring-glass-line`, `shadow-lift`). Dropdown không có hiệu ứng khi đóng: panel bị gỡ ngay, nên không còn panel mờ dở dang nào.
