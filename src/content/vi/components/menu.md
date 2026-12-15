---
summary: "Danh sách các hành động hoặc lựa chọn, với hành vi bàn phím của một menu. Khi nằm trong dropdown, menu có giao diện của dropdown."
keyboard:
  - "di chuyển đến mục khả dụng kế tiếp hoặc liền trước"
  - "di chuyển đến mục khả dụng đầu tiên hoặc cuối cùng"
  - "kích hoạt mục đang được focus"
  - "nhảy đến mục có văn bản bắt đầu bằng các chữ cái đã gõ"
---
# Menu

Đặt các phần tử `i-menu-item` và `i-menu-divider` vào slot. Menu đọc chúng theo thứ tự, nên `v-for` và `v-if` đều hoạt động. Khóa của mục là `key` của phần tử trong Vue.

`click` trả về `{ key, keyPath, domEvent }` như ant-design (`keyPath` là `[key]`; không có menu con và không có `item`). `select` và `update:selectedKeys` được phát khi `selectable` đang bật và một mục được chọn.

Không có prop mảng `items` và không có `openKeys`: không có trang nào dùng chúng. `mode="inline"` là danh sách tĩnh với các mục cao 40px; `horizontal` và menu con không được hỗ trợ.

## Hành vi

- Khi nằm trong `i-dropdown`, menu không chọn được trừ khi đặt `selectable`, giống ant-design.
- Focus di chuyển từ mục này sang mục khác (roving focus). Mục disabled bị bỏ qua và không phát click.
- Giao diện bên trong dropdown: padding của vùng chứa 4px, bo góc 8px, có bóng; padding của mục 5px 12px, chiều cao dòng 22px, bo góc 4px; các mục danger dùng màu danger; có màu nhẹ khi hover.

## Hiệu ứng expressive

Với `data-look="expressive"`, menu nằm trong dropdown là một bề mặt mờ kiểu kính (xem dropdown). Menu đứng riêng hoặc dạng inline không thay đổi.
