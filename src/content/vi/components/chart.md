---
summary: "Biểu đồ ApexCharts theo giao diện cho dashboard (xu hướng, cột, donut và spark), lấy màu từ các token của biểu đồ."
keyboard:
  - "Focus vào biểu đồ, rồi lần lượt từng mục chú giải."
  - "Di chuyển giữa các điểm dữ liệu."
  - "Bật hoặc tắt mục chú giải đang được focus."
reduced:
  - "Được vẽ ở trạng thái cuối cùng, không có hoạt ảnh."
---
# Chart

Cần có package `apexcharts` (một peer tùy chọn). Package được tải ở lần dùng đầu tiên, nên ứng dụng không bao giờ hiển thị biểu đồ sẽ không phải tải nó.

## Các loại biểu đồ

- `trend`: biểu đồ vùng mượt cho một giá trị theo thời gian. Chú giải hiển thị từ hai series trở lên.
- `bars`: biểu đồ cột; `horizontal` xoay cột nằm ngang để tên danh mục dài vẫn dễ đọc.
- `donut`: các phần của một tổng thể. `series` là mảng số phẳng; đặt tên các phần trong `options.labels`.
- `spark`: đường cao 32px, không có trục, tooltip hay chú giải.

## Màu sắc

Màu lấy từ các CSS custom property trên phần tử gốc của tài liệu: `--color-chart-1` đến `--color-chart-5`, `--color-chart-grid`, `--color-chart-axis`, `--color-surface`, `--color-ink` và các màu trạng thái.

- `palette="categorical"` (mặc định): các series lấy các ô màu của biểu đồ theo thứ tự. `firstSlot` xoay thứ tự này, nên biểu đồ một series có thể dùng ô màu khác.
- `palette="status"`: chỉ dùng cho những series thực sự là trạng thái. `statusKeys` cho một giá trị trong `success`, `warning`, `danger`, `info` ứng với mỗi series.

Biểu đồ đọc lại màu khi thuộc tính `class` hoặc `data-theme` của phần tử gốc thay đổi, nên khi đổi giao diện, biểu đồ được đổi màu ngay tại chỗ.

## Options

`options` được gộp lên trên các option đã dựng sẵn: object thường được gộp sâu, còn mảng và các giá trị khác thì thay thế. Số trên trục giá trị và trong tooltip được định dạng theo locale của plugin (`locale()`).

## Cập nhật

Khi `series` thay đổi, biểu đồ được cập nhật tại chỗ. Khi options thay đổi, biểu đồ được giữ lại nếu kiểu ApexCharts không đổi, còn nếu không thì được dựng lại.

## Khả năng truy cập

ApexCharts đảm nhiệm khả năng truy cập cho `trend`, `bars` và `donut`: hình vẽ có thể focus, có nhãn được tạo sẵn ("area chart with 2 data series: …"), hỗ trợ di chuyển giữa các điểm bằng phím mũi tên, và các mục chú giải là nút. Vì vậy:

- Đừng đặt `role` hoặc `aria-label` lên component: khi đó phần tử gốc sẽ làm ẩn các điều khiển này.
- Để mô tả tốt hơn, hãy truyền `options.chart.accessibility.description`.
- Hãy nêu dữ liệu bằng văn bản nữa (một con số, một bảng hoặc một đoạn tóm tắt); biểu đồ donut không có chú giải.

`spark` chỉ mang tính trang trí: nó lặp lại một con số mà trang đã nêu. Nó có `aria-hidden`, và ApexCharts không thêm role, nhãn hay điểm dừng tab cho nó.

## Giảm chuyển động

Biểu đồ được vẽ mà không có hoạt ảnh xuất hiện và cập nhật.
