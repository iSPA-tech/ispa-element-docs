---
summary: "Danh sách chỉ đọc gồm các nhãn và giá trị, được bố trí theo lưới nhiều cột."
---
# Descriptions

Với mỗi cặp nhãn và giá trị, hãy đặt một `i-descriptions-item` vào slot.

```vue
<i-descriptions bordered size="small" :column="2">
  <i-descriptions-item label="Name">Linh</i-descriptions-item>
  <i-descriptions-item label="Notes" :span="2">...</i-descriptions-item>
</i-descriptions>
```

## Cột

`column` là một số, hoặc một object cho biết số cột ứng với từng độ rộng màn hình, ví dụ `{ xs: 1, sm: 2, md: 3 }`. Các mốc độ rộng là: `xs` dưới 576px, `sm` từ 576px, `md` từ 768px, `lg` từ 992px, `xl` từ 1200px và `xxl` từ 1600px. Component dùng mốc lớn nhất đang khớp và có khai báo. Nếu mốc đó không có khai báo, giá trị dự phòng là 3. Dưới 576px chỉ có một cột, trừ khi `column.xs` yêu cầu nhiều hơn. Khi không truyền `column`, component dùng object mặc định ở ví dụ trên: ba cột, hai cột dưới 768px và một cột dưới 576px.

Một item chiếm `span` cột (mặc định là 1). Nếu item không vừa với phần còn lại của hàng, item sẽ bắt đầu một hàng mới. Item cuối của mỗi hàng được kéo dãn để lấp đầy hàng.

## Markup

Dạng có viền là một `<table>` thật; khi không có `bordered`, Vue vẽ một `<dl>` trong CSS grid. (Trong Blade, khi `column` là object theo độ rộng màn hình, component vẽ một `<dl>` trong CSS grid, vì server không biết độ rộng. Khi `column` là một số, component vẽ bảng.) Ở dạng có viền, mỗi cặp gồm một tiêu đề hàng (`<th scope="row">`, chứa nhãn) và một ô (chứa giá trị). Nhờ vậy, trình đọc màn hình đọc nhãn và giá trị cùng nhau. Ở dạng không viền, mỗi cặp là một ô gồm nhãn, dấu hai chấm và giá trị. Khi bảng có viền rộng hơn khung chứa, bảng cuộn ngang ngay bên trong nó.

## Kích thước

Có ba kích thước: `default`, `middle` và `small`.

## Không hỗ trợ

`layout="vertical"`, phần đầu (`title`, `extra`) và `colon` không cần thiết trong trang quản trị. Nếu cần tiêu đề, hãy đặt một tiêu đề phía trên danh sách.
