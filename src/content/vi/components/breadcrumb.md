---
summary: "Chuỗi liên kết từ trang chủ đến trang hiện tại, kèm dữ liệu có cấu trúc BreadcrumbList tùy chọn cho công cụ tìm kiếm."
keyboard:
  - "di chuyển lần lượt qua các liên kết"
---
# Breadcrumb

Cho biết trang nằm ở đâu trong website. `items` là một mảng các `{ label, href? }` đi từ trang chủ xuống trang hiện tại. Mục có `href` là một liên kết; mục cuối cùng, hoặc bất kỳ mục nào không có `href`, là trang hiện tại, hiển thị dưới dạng văn bản thường và được đánh dấu `aria-current="page"`.

- `separator`: `chevron` (mặc định) hoặc `slash`. Dấu phân cách chỉ mang tính trang trí (`aria-hidden`), nằm ngoài phần chữ của liên kết.
- `label`: tên truy cập được của vùng điều hướng. Để trống nghĩa là dùng chuỗi `ispa.breadcrumb.label` ("Breadcrumb").
- `jsonLd`: ghi thêm một `<script type="application/ld+json">` chứa `BreadcrumbList` (`position` bắt đầu từ 1, `name`, và `item` = `baseUrl` + `href`). Mục cuối không có `item` khi nó không có `href`. Chỉ bật tùy chọn này ở những trang mà chuỗi breadcrumb đúng là đường dẫn thực; `baseUrl` phải là origin tuyệt đối (`https://example.com`) vì công cụ tìm kiếm cần URL tuyệt đối. JSON được escape để một nhãn không bao giờ đóng được phần tử script.
- Chỉ áp dụng cho Vue: một mục có thể mang `to` thay cho `href`; khi đó mục được hiển thị qua router link của ứng dụng nếu tùy chọn plugin `router` đang bật.

Breadcrumb là một danh sách có thứ tự gồm các liên kết thật, nên đọc tốt khi không có JavaScript và với công nghệ hỗ trợ. Nó xuống dòng trên màn hình hẹp (320px) và các nhãn dài bị cắt bằng dấu chấm lửng (nhãn đầy đủ vẫn nằm trong `title`).

Component không có chuyển động.
