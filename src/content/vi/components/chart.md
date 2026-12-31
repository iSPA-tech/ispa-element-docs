---
summary: "Biểu đồ ApexCharts có giao diện riêng, dùng cho dashboard: xu hướng, cột, donut và spark. Màu sắc lấy từ các token của biểu đồ."
keyboard:
  - "Focus vào biểu đồ, rồi lần lượt đến từng mục chú giải."
  - "Di chuyển giữa các điểm dữ liệu bằng phím mũi tên trái và phải."
  - "Nhấn Enter hoặc Space để bật hoặc tắt mục chú giải đang được focus; trên nút Retry: phát `retry` và vẽ lại."
reduced:
  - "Biểu đồ được vẽ ở trạng thái cuối cùng, không có hoạt ảnh."
---
# Chart

Component này cần package `apexcharts`, là một peer tùy chọn. Package được tải ở lần dùng đầu tiên. Vì vậy, ứng dụng không bao giờ hiển thị biểu đồ sẽ không phải tải package này.

## Các loại biểu đồ

- `trend`: biểu đồ vùng mượt, thể hiện một giá trị theo thời gian. Chú giải hiện khi có từ hai series trở lên.
- `bars`: biểu đồ cột. Đặt `horizontal` để xoay cột thành nằm ngang, giúp tên danh mục dài vẫn dễ đọc.
- `donut`: thể hiện các phần của một tổng thể. `series` là một mảng số phẳng. Tên các phần đặt trong `options.labels`. Bên dưới biểu đồ có một chú giải ghi tên và giá trị của từng phần; `options.legend.show` dùng để tắt chú giải đó.
- `spark`: đường cao 32px, không có trục, tooltip hay chú giải.

## Màu sắc

Màu lấy từ các CSS custom property trên phần tử gốc của tài liệu. Các biến này gồm `--color-chart-1` đến `--color-chart-5`, `--color-chart-grid`, `--color-chart-axis`, `--color-surface`, `--color-ink`, và các màu trạng thái.

- `palette="categorical"` (mặc định): mỗi series lấy lần lượt các ô màu của biểu đồ, theo đúng thứ tự. `firstSlot` xoay thứ tự này. Nhờ vậy, biểu đồ chỉ có một series có thể dùng một ô màu khác.
- `palette="status"`: chỉ dùng khi các series thực sự là trạng thái. `statusKeys` gán cho mỗi series một giá trị trong `success`, `warning`, `danger` hoặc `info`.

Biểu đồ đọc lại màu khi thuộc tính `class` hoặc `data-theme` của phần tử gốc thay đổi. Vì vậy, khi đổi giao diện, biểu đồ đổi màu ngay tại chỗ.

## Options

`options` được gộp đè lên các option mặc định của component. Object thường được gộp sâu. Mảng và các giá trị khác sẽ thay thế hoàn toàn. Số trên trục giá trị và trong tooltip được định dạng theo locale của plugin (`locale()`).

Trục giá trị bắt đầu từ 0. Với giá trị âm, hãy đặt `options.yaxis.min` (một số, hoặc một hàm nhận giá trị nhỏ nhất), nếu không các giá trị đó sẽ bị cắt mất.

## Cập nhật

Khi `series` thay đổi, biểu đồ được cập nhật tại chỗ. Khi options thay đổi, biểu đồ được giữ lại nếu kiểu ApexCharts không đổi. Nếu kiểu đổi, biểu đồ được dựng lại.

## Trạng thái

- `loading`: trang vẫn đang lấy dữ liệu. Một khung giữ chỗ kèm chữ ẩn `ispa.chart.loading` hiện ra, và phần tử gốc có `aria-busy`.
- `error` (`true`, hoặc thông báo cần hiện), hoặc khi vẽ biểu đồ thất bại: hiện một cảnh báo kèm nút Retry, nút này phát `retry`.
- Khi không có series, series không có điểm nào hoặc donut toàn số 0, chuỗi `ispa.chart.empty` hiện ra.

Ở các trạng thái này, spark không hiện thông báo hay nút nào.

## Khả năng truy cập

ApexCharts đảm nhận phần khả năng truy cập cho `trend`, `bars` và `donut`. Hình vẽ có thể focus được và có nhãn được tạo sẵn, ví dụ "area chart with 2 data series: …". Người dùng có thể di chuyển giữa các điểm bằng phím mũi tên. Các mục chú giải là button. Vì vậy:

- Đừng đặt `role` hay `aria-label` lên component. Nếu làm vậy, phần tử gốc sẽ ẩn các điều khiển này đi.
- Để mô tả chi tiết hơn, hãy truyền `options.chart.accessibility.description`.
- Hãy nêu dữ liệu bằng văn bản nữa, dưới dạng một con số, một bảng hoặc một đoạn tóm tắt.

`spark` chỉ mang tính trang trí. Nó lặp lại một con số mà trang đã nêu. Spark có `aria-hidden`. ApexCharts không thêm role, nhãn hay điểm dừng Tab nào cho nó.

## Giảm chuyển động

Biểu đồ được vẽ mà không có hoạt ảnh xuất hiện và hoạt ảnh cập nhật.
