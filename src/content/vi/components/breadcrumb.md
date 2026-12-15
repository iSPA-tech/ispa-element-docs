---
summary: "Chuỗi liên kết từ trang chủ đến trang hiện tại. Có thể bật thêm dữ liệu có cấu trúc BreadcrumbList cho công cụ tìm kiếm."
keyboard:
  - "Nhấn Tab để di chuyển lần lượt qua các liên kết."
---
# Breadcrumb

Breadcrumb cho người dùng biết trang đang nằm ở đâu trong website. `items` là một mảng các `{ label, href? }`, đi từ trang chủ xuống trang hiện tại. Mục nào có `href` sẽ là một liên kết. Mục cuối cùng, hoặc mục nào không có `href`, là trang hiện tại. Mục này hiển thị dưới dạng văn bản thường và được đánh dấu `aria-current="page"`.

- `separator`: `chevron` (mặc định) hoặc `slash`. Dấu phân cách chỉ dùng để trang trí (`aria-hidden`) và nằm ngoài phần chữ của liên kết.
- `label`: tên mà trình đọc màn hình đọc cho vùng điều hướng này. Nếu để trống, component dùng chuỗi `ispa.breadcrumb.label` ("Breadcrumb").
- `jsonLd`: ghi thêm một thẻ `<script type="application/ld+json">` chứa `BreadcrumbList`. Trong đó, `position` bắt đầu từ 1, `name` là nhãn, và `item` là `baseUrl` ghép với `href`. Mục cuối không có `item` nếu không có `href`. Chỉ bật tùy chọn này trên các trang mà chuỗi breadcrumb đúng là đường dẫn thực tế. `baseUrl` phải là origin đầy đủ, ví dụ `https://example.com`, vì công cụ tìm kiếm cần URL tuyệt đối. JSON được escape, nên một nhãn không bao giờ làm đóng thẻ script sớm.
- Chỉ dành cho Vue: một mục có thể dùng `to` thay cho `href`. Khi đó mục được hiển thị qua router link của ứng dụng, nếu tùy chọn plugin `router` đang bật.

Breadcrumb là một danh sách có thứ tự gồm các liên kết thật, nên vẫn đọc tốt khi không có JavaScript và với trình đọc màn hình. Trên màn hình hẹp (320px), breadcrumb xuống dòng. Nhãn dài sẽ bị cắt bằng dấu chấm lửng, còn nhãn đầy đủ vẫn nằm trong `title`.
