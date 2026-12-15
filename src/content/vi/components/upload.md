---
summary: "Chọn tệp bằng một nút hoặc vùng kéo thả, gửi tệp lên server kèm tiến trình, và liệt kê các tệp cùng trạng thái của chúng."
keyboard:
  - "trên vùng kéo thả: mở hộp thoại chọn tệp"
  - "trên nút trong slot mặc định: click của chính nút đó mở hộp thoại chọn tệp"
  - "vùng kéo thả, rồi đến nút xóa của từng tệp"
reduced:
  - "đổi ngay lập tức"
  - "đổi ngay lập tức"
---
# Upload

Đây là `a-upload` và `a-upload-dragger` (`dragger`) của ant-design. Slot mặc định là phần tử mở hộp thoại chọn tệp: một nút với `a-upload`, hoặc nội dung của vùng kéo thả.

## Tệp

- `v-model:fileList` giữ các tệp như ant-design: `{ uid, name, size, type, status, percent, response, error, originFileObj }`.
  `status` là `uploading`, `done` hoặc `error`; một tệp bị `beforeUpload` giữ lại thì không có status.
- `change({ file, fileList })` được phát khi một tệp được thêm, khi tiến trình hoặc status của nó thay đổi, và khi nó bị xóa. Một tệp có status `error` mang theo `response` (phản hồi của server, được phân tích thành JSON nếu đúng là JSON) và `error`.
- `beforeUpload(file, fileList)` trả về `false` để giữ tệp trong danh sách mà không gửi đi (trang tự gửi), hoặc trả về một promise của giá trị đó. Một promise bị reject sẽ loại tệp đó.
- `maxCount` bằng 1 thì thay thế tệp trong danh sách; số lớn hơn thì nhận tệp cho đến khi đầy.
- `accept` lọc cả các tệp được kéo thả lẫn các tệp chọn từ hộp thoại.
- `data` là một đối tượng, hoặc một hàm nhận tệp và trả về đối tượng. Tệp được gửi dưới dạng multipart form data với tên `name`, kèm `headers`, và `withCredentials` cho cookie.
- `remove` được phát trước khi một tệp rời khỏi danh sách. Tệp đang tải lên sẽ bị hủy.

## Danh sách

`showUploadList` hiển thị từng tệp với tên, thanh tiến trình khi đang tải lên, dấu tích khi hoàn tất, lý do khi thất bại, và một nút xóa. `listType="picture"` thêm ảnh thu nhỏ của hình ảnh, được tạo từ chính tệp.

## Vùng kéo thả

Với `dragger`, toàn bộ vùng là một nút duy nhất: Enter và Space mở hộp thoại chọn tệp, thao tác thả sẽ thêm các tệp, và vùng tự đánh dấu khi có tệp đang nằm trên nó. Bàn phím làm được mọi thứ mà con trỏ làm được.

## Thông báo

Một vùng live (live region) thông báo từng tệp khi bắt đầu, theo mỗi bước 25%, khi hoàn tất và khi thất bại, bằng nội dung của `strings`. Lỗi được thông báo ngay lập tức (`role="alert"`) kèm lý do. Thanh tiến trình của mỗi tệp là một `progressbar` có kèm giá trị.

## Hiệu ứng expressive

Không có hiệu ứng expressive riêng.
