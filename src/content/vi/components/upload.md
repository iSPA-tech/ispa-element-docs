---
summary: "Chọn tệp bằng một nút hoặc vùng kéo thả. Gửi tệp lên server kèm tiến trình, và liệt kê các tệp cùng trạng thái của chúng."
keyboard:
  - "trên vùng kéo thả: mở hộp thoại chọn tệp"
  - "trên nút trong slot mặc định: click của chính nút đó sẽ mở hộp thoại chọn tệp"
  - "vùng kéo thả, rồi đến nút xóa của từng tệp"
reduced:
  - "đổi ngay lập tức"
  - "đổi ngay lập tức"
---
# Upload

Slot mặc định là phần tử mở hộp thoại chọn tệp. Đó có thể là một nút, hoặc khi dùng `dragger`, là nội dung của vùng kéo thả.

## Tệp

- `v-model:fileList` giữ danh sách tệp. Mỗi tệp có dạng `{ uid, name, size, type, status, percent, response, error, originFileObj }`. `status` là `uploading`, `done` hoặc `error`. Tệp bị `beforeUpload` giữ lại sẽ không có status.
- `change({ file, fileList })` được phát khi thêm tệp, khi tiến trình hoặc status của tệp thay đổi, và khi tệp bị xóa. Tệp có status `error` mang theo `response` (phản hồi của server, được phân tích thành JSON nếu đó là JSON) và `error`.
- `beforeUpload(file, fileList)` trả về `false` để giữ tệp trong danh sách mà không gửi đi. Khi đó trang tự gửi tệp. Hàm cũng có thể trả về một promise của giá trị này. Nếu promise bị reject, tệp sẽ bị loại bỏ.
- `maxCount` bằng 1 thì tệp mới thay thế tệp cũ trong danh sách, chỉ sau khi tệp mới được chấp nhận và đã qua `beforeUpload`. Số lớn hơn 1 thì nhận thêm tệp cho đến khi đầy.
- Thao tác thả tuân theo cùng quy tắc với hộp thoại: chỉ tệp đầu tiên được nhận, trừ khi có `multiple` hoặc `maxCount` lớn hơn 1.
- Các bước kiểm tra chạy cùng lúc vẫn tuân theo quy tắc: với `maxCount` bằng 1, tệp chọn trước không bao giờ thay tệp chọn sau; `maxCount` lớn hơn được đếm lại khi bước kiểm tra trả lời (`reject` với `count`); và không có gì được gửi sau khi control đã rời trang. Bước kiểm tra bắt đầu trước khi trang đưa tệp của một bản ghi khác vào danh sách, làm trống danh sách hoặc reset form thì bỏ tệp của nó. Trong hai trường hợp đầu, dòng bên dưới control nêu tên từng tệp bị bỏ, và `reject` nhận tệp đó với `replaced`: danh sách mà trang tải muộn sẽ thay chỗ những gì đã được chọn trong lúc chờ, vì vậy hãy đặt upload ở trạng thái disabled cho đến khi có danh sách. Hai bản ghi không có tệp trông giống nhau: hãy đặt cho upload một `:key` theo id của bản ghi.
- `fileList` được trang đặt thành `null` hoặc `undefined` là danh sách rỗng. Tệp mà trang thêm hoặc bớt tại chỗ (`push`, `splice`) cũng được nhận thấy.
- `beforeUpload` có thể resolve ra một Blob để gửi thay cho tệp; Blob được gửi dưới tên của tệp đã chọn.
- `accept` lọc cả tệp kéo thả lẫn tệp chọn từ hộp thoại. `*` nhận mọi tệp. Tệp bị từ chối không bao giờ xuất hiện trong danh sách: một dòng bên dưới control cho biết lý do, và `reject(files, reasons)` giao các tệp này cho trang, kèm `type`, `count` hoặc `replaced` cho từng tệp.
- `data` là một object, hoặc một hàm nhận tệp và trả về object đó. Tệp được gửi dưới dạng multipart form data với tên `name`, kèm `headers`. Dùng `withCredentials` để gửi cookie.
- `remove` được phát trước khi một tệp rời khỏi danh sách. Nếu tệp đang tải lên, quá trình tải sẽ bị hủy.

## Gửi cùng form trong Blade

Khi có `action`, form gửi câu trả lời của server cho từng tệp đã tải xong. Trong lúc một tệp còn đang tải lên, form bị từ chối: lý do hiện dưới danh sách kèm tên các tệp, và focus chuyển đến nút hoặc vùng thả. Khi tải xong hoặc gỡ tệp thì gửi được. Khi không có danh sách (`:show-upload-list="false"`), một nút cạnh lý do cho phép hủy các lần tải. Panel đang đóng hoặc tab chứa upload sẽ mở ra để hiện lý do. `novalidate` trên form không ảnh hưởng; nút có `formnovalidate` bỏ qua bước kiểm tra này và gửi form không kèm tệp, vẫn có event `submit`. Tệp tải lên thất bại không giữ form lại: tệp vẫn nằm trong danh sách kèm lý do và **không được gửi**, tệp mà câu trả lời không có `path`, `url` hoặc `id` cũng vậy. `form.submit()` trong script hoàn toàn không phát event nào, nên không gì từ chối được. Trong Vue, các trạng thái nằm trong `fileList` và trang tự quyết định.

## Khi không có action trong Blade

Các tệp nằm trong input gốc và được gửi cùng form. Input luôn chứa đúng những gì danh sách hiển thị: tệp được thả vào sẽ được thêm vào input, tệp bị xóa sẽ rời khỏi input, và tệp bị `accept` hoặc `maxCount` loại ra sẽ không được gửi. Hộp thoại thay thế các tệp của input, giống như input tệp gốc; thao tác thả thì thêm vào các tệp đó, hoặc thay thế tệp duy nhất khi không có `multiple`. Reset form đưa danh sách về các tệp do server cung cấp, dù có hay không có `action`; lần tải đang chạy bị dừng.

## Danh sách

`showUploadList` hiện từng tệp với tên, thanh tiến trình khi đang tải lên, dấu tích khi xong, lý do khi thất bại, và một nút xóa. Tên tệp là một liên kết khi tệp có `url` an toàn để mở (`safeHref`: không phải `javascript:`, `vbscript:` hoặc `data:`). `listType="picture"` thêm ảnh thu nhỏ cho tệp hình ảnh, được tạo từ chính tệp đó.

## Vùng kéo thả

Với `dragger`, toàn bộ vùng là một nút duy nhất. Enter và Space mở hộp thoại chọn tệp. Thao tác thả sẽ thêm các tệp. Vùng tự đánh dấu khi có tệp đang nằm trên nó. Mọi thao tác bằng con trỏ đều làm được bằng bàn phím.

## Thông báo

Một vùng live thông báo cho từng tệp khi bắt đầu tải, mỗi khi tiến độ tăng 25%, khi xong, và khi thất bại. Nội dung thông báo lấy theo `strings`. Lỗi được thông báo ngay lập tức (`role="alert"`), kèm lý do. Thanh tiến trình của mỗi tệp là một `progressbar` có giá trị.

## Lớp expressive

Không có hiệu ứng expressive riêng.
