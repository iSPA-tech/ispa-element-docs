---
summary: "Trường chọn một đường dẫn qua cây tùy chọn, mỗi cấp một cột, có tìm kiếm và cho phép chọn nhiều đường dẫn cùng lúc."
keyboard:
  - "mở menu; chuyển đến tùy chọn khả dụng kế tiếp hoặc trước đó trong cột"
  - "mở nhánh và chuyển vào cột của nhánh đó"
  - "quay lại cột cha"
  - "tùy chọn khả dụng đầu tiên và cuối cùng của cột"
  - "mở menu; chọn tùy chọn đang được tô sáng (nhánh thì mở ra, nút lá thì được chọn và menu đóng lại; với changeOnSelect, nhánh cũng được chọn; với multiple, mục được đánh dấu chọn)"
  - "giống Enter khi không thể gõ vào ô"
  - "đóng menu và giữ nguyên giá trị"
  - "đóng menu và chuyển focus sang phần tử tiếp theo"
  - "multiple: xóa đường dẫn được chọn gần nhất khi chưa gõ văn bản"
reduced:
  - "hiện ngay lập tức"
  - "xoay ngay lập tức"
---
# Cascader

Là `a-cascader` của ant-design. `v-model` giữ một đường dẫn gồm các giá trị (`[2, 22]`); với `multiple`, giữ một mảng các đường dẫn.

## Tùy chọn

- `options`: `{ label, value, disabled, children }`. `fieldNames` đổi tên các trường (`{ label: 'name', value: 'id', children: 'kids' }`).
- `change(value, selectedOptions)` báo các tùy chọn đúng như trang đã viết, mỗi cấp của mỗi đường dẫn một tùy chọn.
- Ô hiển thị đường dẫn đã chọn, các nhãn cách nhau bằng ` / `.

## Chọn

- Mỗi cấp đang mở có một cột. Nhấp vào một nhánh sẽ mở nhánh đó; nhấp vào một nút lá sẽ chọn đường dẫn và đóng menu.
- `changeOnSelect` biến nhánh thành một lựa chọn: nhấp vào nhánh sẽ chọn nó và mở cột của nó, menu vẫn mở cho đến khi một nút lá được chọn.
- Tùy chọn bị disabled không thể được chọn hay mở.
- `multiple`: mỗi dòng có một checkbox. Đánh dấu một nhánh sẽ đánh dấu mọi nút lá khả dụng bên dưới nó. Một nhánh có tất cả nút lá
  đã được đánh dấu sẽ được báo là chính nhánh đó (`[2]`), giống ant-design; bỏ đánh dấu một nút lá của nhánh thì các nút lá còn lại được báo. Các
  đường dẫn đã chọn hiển thị dưới dạng tag.
- Xóa sẽ làm rỗng giá trị (`undefined`, hoặc `[]` với `multiple`) và phát `change` mà không kèm tùy chọn nào.

## Tìm kiếm

Với `showSearch`, khi gõ, component liệt kê các đường dẫn có nhãn chứa văn bản đã gõ (`Đà Nẵng / Hải Châu`), không phân biệt hoa thường. Enter chọn
đường dẫn đang được tô sáng. `showSearch` có thể là `{ filter(inputValue, path) }`; `path` là một mảng các tùy chọn. Với
`changeOnSelect`, các nhánh cũng được liệt kê. Nếu không có kết quả khớp, `notFoundContent` được hiển thị.

## Chế độ expressive

Menu bung ra từ ô nhập và dùng bề mặt kính mờ khi bật các công tắc tùy chọn, giống như select.
