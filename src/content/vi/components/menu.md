---
summary: "Danh sách các hành động hoặc lựa chọn, dùng được bằng bàn phím như một menu và nhận giao diện của dropdown khi nằm trong dropdown."
keyboard:
  - "Chuyển đến mục khả dụng kế tiếp hoặc liền trước. Đến cuối thì quay vòng về đầu."
  - "Chuyển đến mục khả dụng đầu tiên hoặc cuối cùng."
  - "Kích hoạt mục đang có focus."
  - "Nhảy đến mục có nội dung bắt đầu bằng các chữ cái vừa gõ."
---
# Menu

Bạn đặt các phần tử `i-menu-item` và `i-menu-divider` vào slot. Menu đọc các phần tử này theo đúng thứ tự, nên bạn vẫn dùng được `v-for` và `v-if`. Mỗi mục được nhận biết bằng `key` của phần tử (trong Blade cũng là `key`). Nếu không có, mục nhận key `item_<position>`, với vị trí đếm từ 0 và tính cả các divider. Riêng phần tử có `v-if` thì được Vue tự gán key.

Khi người dùng bấm vào một mục, event `click` mang theo `{ key, keyPath, domEvent }`. Vì không có menu con nên `keyPath` luôn là `[key]`, và dữ liệu này cũng không có `item`. Nếu `selectable` đang bật, menu còn phát `select` và `update:selectedKeys` khi người dùng chọn một mục.

Menu không có prop `items` để truyền mảng, cũng không có `openKeys`, vì không trang nào dùng đến. `mode="inline"` là danh sách tĩnh với các mục cao 40px. `horizontal` và menu con không được hỗ trợ.

## Hành vi

- Khi nằm trong `i-dropdown`, menu không giữ mục đã chọn, trừ khi bạn đặt `selectable`.
- Focus di chuyển từ mục này sang mục khác (roving focus) và bỏ qua mục disabled. Mục disabled cũng không phát `click`.
- Khi nằm trong dropdown, khung menu có padding 4px, bo góc 8px và có bóng. Mỗi mục có padding 5px 12px, chiều cao dòng 22px, bo góc 4px, và có nền nhạt khi rê chuột vào. Mục danger dùng màu danger.

## Lớp expressive

Khi có `data-look="expressive"`, menu trong dropdown có bề mặt kính mờ (xem dropdown). Menu đứng riêng hoặc dạng inline không thay đổi.
