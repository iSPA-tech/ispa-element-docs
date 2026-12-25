---
summary: "Danh sách các hành động hoặc lựa chọn, với hành vi bàn phím của một menu. Khi nằm trong dropdown, menu có giao diện của dropdown."
keyboard:
  - "Mũi tên lên và xuống: chuyển đến mục khả dụng kế tiếp hoặc liền trước. Đến cuối thì quay vòng về đầu."
  - "Home và End: chuyển đến mục khả dụng đầu tiên hoặc cuối cùng."
  - "Enter hoặc Space: kích hoạt mục đang có focus."
  - "Phím chữ cái: nhảy đến mục có văn bản bắt đầu bằng các chữ cái bạn vừa gõ."
---
# Menu

Đặt các phần tử `i-menu-item` và `i-menu-divider` vào slot. Menu đọc các phần tử này theo đúng thứ tự, nên `v-for` và `v-if` vẫn dùng được. Khóa của mục là `key` của phần tử trong Vue (`key` trong Blade). Mục không có khóa được gán `item_<position>`, đánh số từ 0 trên cả các mục và divider; riêng Vue tự gán khóa cho phần tử có `v-if`.

Khi được bấm, `click` trả về `{ key, keyPath, domEvent }`. Với mục cấp một, `keyPath` là `[key]`. Menu không hỗ trợ menu con, và không có `item` trong payload. Event `select` và `update:selectedKeys` được phát khi `selectable` đang bật và người dùng chọn một mục.

Không có prop mảng `items` và không có `openKeys`, vì không trang nào dùng đến. `mode="inline"` là danh sách tĩnh, các mục cao 40px. `horizontal` và menu con chưa được hỗ trợ.

## Hành vi

- Khi nằm trong `i-dropdown`, menu không chọn được, trừ khi bạn đặt `selectable`.
- Focus di chuyển từ mục này sang mục khác (roving focus). Mục disabled bị bỏ qua và không phát `click`.
- Giao diện trong dropdown: vùng chứa có padding 4px, bo góc 8px và có bóng. Mỗi mục có padding 5px 12px, chiều cao dòng 22px và bo góc 4px. Mục danger dùng màu danger. Khi rê chuột vào, mục có màu nền nhạt.

## Lớp expressive

Khi `data-look="expressive"`, menu trong dropdown có nền mờ kiểu kính (xem dropdown). Menu đứng riêng hoặc dạng inline không thay đổi.
