---
summary: "Danh sách chỉ đọc gồm các nhãn và giá trị, bố trí theo lưới nhiều cột."
---
# Descriptions

Với mỗi cặp, hãy đặt một `i-descriptions-item` vào slot.

```vue
<i-descriptions bordered size="small" :column="2">
  <i-descriptions-item label="Name">Linh</i-descriptions-item>
  <i-descriptions-item label="Notes" :span="2">...</i-descriptions-item>
</i-descriptions>
```

## Cột

`column` là một số, hoặc một object cho biết số cột ứng với từng độ rộng màn hình: `{ xs: 1, sm: 2, md: 3 }`. Các độ rộng theo ant-design: `xs` dưới 576px, `sm` từ 576px, `md` 768px, `lg` 992px, `xl` 1200px và `xxl` 1600px. Độ rộng lớn nhất khớp và có khai báo sẽ được áp dụng; độ rộng không có khai báo sẽ dùng giá trị dự phòng là 3. Khi không có `column`, object mặc định ở trên được dùng, giống ant-design: ba cột, hai cột dưới 768px và một cột dưới 576px.

Một item chiếm `span` cột (mặc định là 1). Item không vừa với phần còn lại của hàng sẽ bắt đầu một hàng mới, và item cuối của một hàng được kéo dãn để lấp đầy hàng đó.

## Markup

Danh sách là một `<table>` thật. Ở dạng có viền, mỗi cặp gồm một tiêu đề hàng (`<th scope="row">`, tức nhãn) và một ô (giá trị), để trình đọc màn hình đọc nhãn và giá trị cùng nhau. Ở dạng không viền, mỗi cặp là một ô gồm nhãn, dấu hai chấm và giá trị. Khi bảng có viền rộng hơn khung chứa, bảng sẽ cuộn ngang bên trong chính nó.

## Kích thước

`default`, `middle` và `small` là tên gọi gốc của ant-design.

## Không hỗ trợ

`layout="vertical"`, phần đầu (`title`, `extra`) và `colon` không có nhu cầu sử dụng trong trang quản trị. Hãy đặt một tiêu đề phía trên danh sách.
