---
summary: "Trường chọn một đường dẫn qua cây tùy chọn, mỗi cấp là một cột. Trường có tìm kiếm và cho phép chọn nhiều đường dẫn cùng lúc."
keyboard:
  - "Mở menu. Chuyển đến tùy chọn khả dụng kế tiếp hoặc trước đó trong cột."
  - "Mở nhánh và chuyển vào cột của nhánh đó."
  - "Quay lại cột cha."
  - "Chuyển đến tùy chọn khả dụng đầu tiên hoặc cuối cùng của cột."
  - "Mở menu, hoặc chọn tùy chọn đang được tô sáng. Nhánh sẽ mở ra. Nút lá sẽ được chọn và menu đóng lại. Với changeOnSelect, nhánh cũng được chọn. Với multiple, mục được đánh dấu chọn, kể cả nhánh."
  - "Giống Enter khi không thể gõ vào ô."
  - "Đóng menu và giữ nguyên giá trị."
  - "Đóng menu và chuyển focus sang phần tử kế tiếp."
  - "Với multiple: xóa đường dẫn được chọn gần nhất, khi chưa gõ văn bản nào."
  - "Chế độ chọn một: xóa giá trị khi chưa gõ văn bản nào, nếu bật allowClear."
reduced:
  - "Menu hiện ngay lập tức."
  - "Mũi tên xoay ngay lập tức."
---
# Cascader

`v-model` giữ một đường dẫn gồm các giá trị, ví dụ `[2, 22]`. Với `multiple`, `v-model` giữ một mảng các đường dẫn.

## Tùy chọn

- `options`: mỗi tùy chọn có dạng `{ label, value, disabled, children }`. `fieldNames` đổi tên các trường, ví dụ `{ label: 'name', value: 'id', children: 'kids' }`.
- `change(value, selectedOptions)` trả về các tùy chọn đúng như trang đã khai báo. Mỗi cấp của mỗi đường dẫn có một tùy chọn.
- Ô hiển thị đường dẫn đã chọn. Các nhãn được ngăn cách bằng ` / `; một bản sao ẩn của đường dẫn này được dùng để mô tả ô nhập.

## Cách chọn

- Mỗi cấp đang mở có một cột. Nhấp vào một nhánh để mở nhánh đó. Nhấp vào một nút lá để chọn đường dẫn và đóng menu.
- `changeOnSelect` biến nhánh thành một lựa chọn. Nhấp vào nhánh sẽ chọn nhánh đó và mở cột của nó. Menu vẫn mở cho đến khi người dùng chọn một nút lá.
- Tùy chọn bị disabled không thể chọn hoặc mở, và mọi mục bên dưới nó cũng vậy: không chọn được qua tìm kiếm, cũng không được đánh dấu khi đánh dấu một tùy chọn phía trên.
- `multiple`: mỗi dòng có một checkbox. Đánh dấu một nhánh sẽ đánh dấu mọi nút lá khả dụng bên dưới nhánh đó. Nếu tất cả nút lá của một nhánh đã được đánh dấu, component báo chính nhánh đó (`[2]`). Bỏ đánh dấu một nút lá của nhánh sẽ khiến các nút lá còn lại được báo. Các đường dẫn đã chọn hiển thị dưới dạng tag. Đường dẫn không có trong `options` (chưa được tải) không có tag và vẫn nằm trong giá trị.
- Khi xóa, giá trị được làm rỗng (`undefined`, hoặc `[]` với `multiple`). Component phát `change` mà không kèm tùy chọn nào.

## Tìm kiếm

Với `showSearch`, khi người dùng gõ, component liệt kê các đường dẫn có nhãn chứa văn bản đã gõ, ví dụ `Japan / Osaka`. Việc so khớp không phân biệt chữ hoa, chữ thường. Enter chọn đường dẫn đang được tô sáng. Trong khi bộ gõ đang soạn chữ, các phím của bộ gõ không chọn gì, và `search` chờ đến khi việc soạn kết thúc hoặc tạm dừng 400 ms. `showSearch` cũng có thể là `{ filter(inputValue, path) }`, trong đó `path` là một mảng các tùy chọn. Khi bật `changeOnSelect`, các nhánh cũng được liệt kê. Nếu không có kết quả nào khớp, component hiển thị `notFoundContent`.

## Lớp expressive

Menu bung ra từ ô nhập. Khi bật các công tắc tùy chọn, menu dùng bề mặt kính mờ, giống như select.
