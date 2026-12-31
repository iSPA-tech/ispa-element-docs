---
summary: "Biểu đồ cho dashboard, gồm các loại trend, bars, donut và spark, dựa trên ApexCharts và lấy màu từ token của biểu đồ."
keyboard:
  - "Focus vào biểu đồ, rồi lần lượt đến từng mục chú giải."
  - "Di chuyển giữa các điểm dữ liệu bằng phím mũi tên trái và phải."
  - "Nhấn Enter hoặc Space để bật hoặc tắt mục chú giải đang được focus. Khi focus ở nút Retry: phát `retry` và vẽ lại."
reduced:
  - "Biểu đồ được vẽ ở trạng thái cuối cùng, không có hoạt ảnh."
---
# Chart

Component này cần package `apexcharts`, một peer tùy chọn mà bạn phải tự cài. Package chỉ được tải khi có biểu đồ đầu tiên, nên ứng dụng không hiển thị biểu đồ nào thì không bao giờ phải tải.

## Các loại biểu đồ

- `trend`: biểu đồ vùng với đường cong mượt, thể hiện một giá trị theo thời gian. Chú giải hiện khi có từ hai series trở lên.
- `bars`: biểu đồ cột. Nếu tên danh mục dài, bạn đặt `horizontal` để cột nằm ngang và tên vẫn dễ đọc.
- `donut`: thể hiện các phần của một tổng thể. `series` là một mảng số, còn tên các phần đặt trong `options.labels`. Bên dưới biểu đồ có chú giải ghi tên và giá trị của từng phần, và bạn tắt được chú giải này bằng `options.legend.show`.
- `spark`: một đường nhỏ cao 32px, không có trục, tooltip hay chú giải.

## Màu sắc

Biểu đồ lấy màu từ các biến CSS trên thẻ `<html>`, gồm `--color-chart-1` đến `--color-chart-5`, `--color-chart-grid`, `--color-chart-axis`, `--color-surface`, `--color-ink`, và các màu trạng thái.

- `palette="categorical"` (mặc định): các series lần lượt nhận năm màu của biểu đồ theo đúng thứ tự. Muốn bắt đầu từ một màu khác, chẳng hạn khi biểu đồ chỉ có một series, bạn đặt `firstSlot`.
- `palette="status"`: chỉ dùng khi các series thực sự là trạng thái. `statusKeys` gán cho mỗi series một trong các giá trị `success`, `warning`, `danger`, `info`.

Khi thuộc tính `class` hoặc `data-theme` của thẻ `<html>` thay đổi, biểu đồ đọc lại màu, nên đổi theme là biểu đồ đổi màu ngay tại chỗ.

## Options

`options` được gộp vào các option có sẵn của component. Object thường được gộp theo từng cấp, còn mảng và các giá trị khác thì thay thế hẳn giá trị có sẵn. Số trên trục giá trị và trong tooltip được định dạng theo locale của plugin (`locale()`).

Trục giá trị bắt đầu từ 0. Nếu dữ liệu có số âm, bạn phải đặt `options.yaxis.min` (một số, hoặc một hàm nhận giá trị nhỏ nhất), nếu không phần âm sẽ bị cắt mất.

## Cập nhật

Khi `series` thay đổi, biểu đồ được cập nhật tại chỗ. Khi `options` thay đổi, biểu đồ cũng được giữ lại nếu vẫn cùng một kiểu của ApexCharts, còn nếu khác kiểu thì được tạo lại từ đầu.

## Trạng thái

- Khi trang còn đang lấy dữ liệu, bạn đặt `loading`. Component hiện một khung giữ chỗ kèm dòng chữ ẩn `ispa.chart.loading`, và phần tử gốc có `aria-busy`.
- Khi có `error` (`true`, hoặc thông báo cần hiện), hoặc khi vẽ biểu đồ thất bại, component hiện một cảnh báo kèm nút Retry. Nút này phát `retry`.
- Khi không có series, khi series không có điểm nào hoặc khi donut toàn số 0, component hiện dòng chữ `ispa.chart.empty`.

Riêng spark không hiện thông báo hay nút nào ở các trạng thái này.

## Khả năng truy cập

Với `trend`, `bars` và `donut`, khả năng truy cập do ApexCharts cung cấp. Biểu đồ nhận được focus và có nhãn tạo tự động, ví dụ "area chart with 2 data series: …". Người dùng di chuyển giữa các điểm bằng phím mũi tên, và mỗi mục chú giải là một button. Vì vậy:

- Đừng đặt `role` hay `aria-label` lên component, vì khi đó phần tử gốc che mất những phần nói trên đối với trình đọc màn hình.
- Nếu cần mô tả rõ hơn, hãy truyền `options.chart.accessibility.description`.
- Hãy trình bày dữ liệu bằng chữ nữa, dưới dạng một con số, một bảng hoặc một đoạn tóm tắt.

`spark` chỉ để trang trí, vì nó lặp lại một con số mà trang đã nêu. Do đó spark có `aria-hidden`, và ApexCharts không thêm role, nhãn hay điểm dừng Tab nào.

## Giảm chuyển động

Khi người dùng chọn giảm chuyển động, biểu đồ không có hiệu ứng lúc xuất hiện và lúc cập nhật.
