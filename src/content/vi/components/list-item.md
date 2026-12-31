---
summary: "Một bản ghi trong danh sách, gồm nội dung và, tùy chọn, một hàng hành động hoặc khối nội dung bổ sung ở cuối."
---
# List item

Slot mặc định là nội dung của mục. Slot `actions` là một hàng các hành động nhỏ, nằm dưới nội dung. Slot `extra` là một khối ở cuối mục, thường là một hình ảnh.

## Flutter

`IListItem` là một hàng dành cho điện thoại: `leading`, `title`, `tag`, `description`, một `child` nằm dưới các phần này và `trailing` ở cuối, chiếm tối đa 55% chiều rộng của hàng. Khi có `onPressed`, cả hàng là một nút có mũi tên ở cuối. Khi có `selected`, hàng là một phương án để người dùng chọn: trình đọc màn hình cho biết hàng có đang được chọn hay không, và hàng được chọn có dấu tích. `danger` dành cho hành động không thể hoàn tác. Nút hay công tắc đặt trong `trailing` vẫn nhận cú bấm của riêng nó.

React Native chưa có danh sách riêng.

## Lớp expressive

Component này không có hiệu ứng expressive riêng.
