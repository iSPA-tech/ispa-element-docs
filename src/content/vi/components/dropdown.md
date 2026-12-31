---
summary: "Menu hoặc panel mở ra bên cạnh một phần tử khi người dùng rê chuột, bấm hoặc bấm chuột phải vào phần tử đó."
keyboard:
  - "Khi focus ở phần tử kích hoạt: mở panel và chuyển focus đến mục menu khả dụng đầu tiên."
  - "Khi focus ở phần tử kích hoạt và panel đang mở: chuyển focus vào menu."
  - "Đóng panel và trả focus về phần tử kích hoạt."
  - "Đóng panel và chuyển sang phần tử kế tiếp."
reduced:
  - "Hiện ngay lập tức."
---
# Dropdown

Bạn đặt phần tử dùng để mở panel vào trong dropdown, và đặt một `i-menu` vào slot `overlay`. Menu đó nhận giao diện của dropdown với padding 4px, bo góc 8px và có bóng, mỗi mục có padding 5px 12px và chiều cao dòng 22px.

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

`trigger` nhận một tên hoặc một mảng tên. `v-model` giữ trạng thái mở, và khi bạn truyền `v-model` thì trang quyết định panel mở hay đóng (chế độ controlled). Dropdown không thêm phần tử nào quanh phần tử kích hoạt.

## Hành vi

- Với kiểu rê chuột, panel mở sau 0,15 giây và đóng 0,1 giây sau khi con trỏ rời khỏi cả phần tử kích hoạt lẫn panel. Vì vậy người dùng di chuyển con trỏ vào panel được mà panel không đóng.
- Với kiểu bấm, mỗi cú bấm mở hoặc đóng panel. Còn khi bấm chuột phải (`contextmenu`), panel mở ngay tại vị trí con trỏ.
- Panel đóng khi người dùng bấm ra ngoài, nhấn Escape hoặc Tab. Bấm vào một mục menu cũng đóng panel, kể cả khi hàm xử lý click của trang ném lỗi.
- Khi mở menu bằng chuột, focus vẫn ở phần tử kích hoạt. Khi mở bằng bàn phím, focus chuyển đến mục khả dụng đầu tiên.
- Nếu dropdown nằm trong một dialog đang mở, panel cũng được đặt bên trong dialog đó để không bị che khuất.
- Panel không có mũi tên chỉ hướng, giống như tooltip và popconfirm.

## Lớp expressive

Khi có `data-motion="expressive"`, dropdown hiện dần và phóng to từ phía phần tử kích hoạt (`animate-pop-in`, 160ms). Điểm gốc của hiệu ứng đi theo `data-placement`, nên khi panel lật lên phía trên, nó lớn dần từ dưới lên. Khi có `data-look="expressive"`, menu có bề mặt kính mờ (`bg-glass`, `backdrop-blur-md`, `inset-ring-glass-line`, `shadow-lift`). Dropdown không có hiệu ứng khi đóng mà được gỡ ngay, nên không để lại một panel đang mờ dở.
