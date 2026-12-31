---
summary: "Cho người dùng chọn tệp bằng một nút hoặc vùng kéo thả, tải tệp lên server và theo dõi tiến trình cùng trạng thái của từng tệp."
keyboard:
  - "Khi focus ở vùng kéo thả: mở hộp thoại chọn tệp."
  - "Khi focus ở nút trong slot mặc định: bấm nút, và nút mở hộp thoại chọn tệp."
  - "Đến vùng kéo thả, rồi đến nút xóa của từng tệp."
reduced:
  - "Đổi ngay lập tức."
  - "Đổi ngay lập tức."
---
# Upload

Người dùng mở hộp thoại chọn tệp bằng cách bấm vào phần bạn đặt trong slot mặc định. Phần này có thể là một nút, hoặc là nội dung của vùng kéo thả khi bạn dùng `dragger`.

## Tệp

- `v-model:fileList` giữ danh sách tệp. Mỗi tệp có dạng `{ uid, name, size, type, status, percent, response, error, originFileObj }`. `status` là `uploading`, `done` hoặc `error`. Tệp bị `beforeUpload` giữ lại thì không có `status`.
- `change({ file, fileList })` được phát khi có tệp được thêm, khi tiến trình hoặc `status` của tệp thay đổi, và khi tệp bị xóa. Tệp có `status` là `error` mang theo `error` và `response` (phản hồi của server, được parse nếu là JSON).
- Nếu `beforeUpload(file, fileList)` trả về `false`, tệp nằm lại trong danh sách mà không được gửi đi, và trang sẽ tự gửi. Hàm cũng có thể trả về một promise của giá trị này. Nếu promise bị reject, tệp bị loại bỏ.
- Khi `maxCount` bằng 1, tệp mới thay thế tệp cũ trong danh sách, nhưng chỉ sau khi tệp mới được chấp nhận và đã qua `beforeUpload`. Với số lớn hơn, component nhận thêm tệp cho đến khi đủ.
- Thao tác thả tệp theo cùng quy tắc với hộp thoại, tức là chỉ tệp đầu tiên được nhận, trừ khi có `multiple` hoặc `maxCount` lớn hơn 1.
- Khi nhiều bước kiểm tra chạy cùng lúc, các quy tắc trên vẫn đúng. Với `maxCount` bằng 1, tệp chọn trước không bao giờ thay thế tệp chọn sau. Với `maxCount` lớn hơn, số tệp được đếm lại khi bước kiểm tra có kết quả (tệp bị loại đi qua `reject` với `count`). Sau khi component rời khỏi trang thì không tệp nào được gửi nữa. Nếu trong lúc một tệp đang được kiểm tra, trang đưa tệp của một bản ghi khác vào danh sách, làm trống danh sách hoặc reset form, thì tệp đó bị bỏ. Trong hai trường hợp đầu, dòng chữ bên dưới component nêu tên từng tệp bị bỏ, và `reject` nhận tệp đó với `replaced`. Như vậy, danh sách mà trang tải về muộn sẽ thay thế những gì người dùng đã chọn trong lúc chờ, nên bạn hãy đặt upload ở trạng thái disabled cho đến khi có danh sách. Ngoài ra, component không phân biệt được hai bản ghi cùng không có tệp nào, vì vậy hãy đặt cho upload một `:key` theo id của bản ghi.
- Khi trang đặt `fileList` thành `null` hoặc `undefined`, component coi đó là danh sách rỗng. Component cũng nhận ra khi trang thêm hoặc bớt tệp ngay trên mảng đang có (`push`, `splice`).
- `beforeUpload` có thể resolve ra một Blob để gửi thay cho tệp. Blob đó được gửi với tên của tệp đã chọn.
- `accept` lọc cả tệp kéo thả lẫn tệp chọn từ hộp thoại, còn `*` nhận mọi tệp. Tệp không được nhận thì không bao giờ xuất hiện trong danh sách. Thay vào đó, một dòng chữ bên dưới component cho biết lý do, và trang nhận các tệp này qua `reject(files, reasons)`, kèm `type`, `count` hoặc `replaced` cho từng tệp.
- `data` là một object, hoặc một hàm nhận tệp và trả về object. Tệp được gửi dưới dạng multipart form data với tên lấy từ `name`, kèm theo `headers`. Nếu cần gửi cookie, bạn bật `withCredentials`.
- `remove` được phát trước khi một tệp rời khỏi danh sách. Nếu tệp đang được tải lên, lần tải đó bị hủy.

## Gửi cùng form trong Blade

Khi có `action`, tệp được tải lên trước, sau đó form gửi đi phản hồi của server cho từng tệp đã tải xong.

Nếu vẫn còn tệp đang tải lên, form chưa gửi được. Lúc này lý do hiện bên dưới danh sách kèm tên các tệp, và focus chuyển đến nút hoặc vùng thả. Người dùng gửi được form khi tệp đã tải xong hoặc đã bị gỡ. Nếu trang không hiện danh sách (`:show-upload-list="false"`), bên cạnh lý do có một nút để hủy các lần tải. Nếu upload nằm trong một panel đang đóng hoặc một tab đang ẩn, panel hoặc tab đó mở ra để hiện lý do. Bước kiểm tra này vẫn chạy khi form có `novalidate`. Riêng nút có `formnovalidate` thì bỏ qua và gửi form không kèm tệp, vẫn có event `submit`. Còn `form.submit()` trong script không phát event nào nên không gì chặn được.

Tệp tải lên thất bại không chặn form. Tệp đó vẫn nằm trong danh sách kèm lý do nhưng **không được gửi**, và tệp có phản hồi thiếu cả `path`, `url` lẫn `id` cũng được xử lý như vậy. Trong Vue, các trạng thái nằm trong `fileList` và trang tự quyết định có gửi hay không.

## Khi không có action trong Blade

Các tệp nằm trong input gốc và được gửi cùng form. Input luôn chứa đúng những gì danh sách hiển thị: tệp được thả vào thì có thêm trong input, tệp bị xóa thì rời khỏi input, còn tệp bị `accept` hoặc `maxCount` loại ra thì không được gửi. Khi người dùng chọn lại từ hộp thoại, các tệp mới thay thế toàn bộ tệp đang có, giống như input tệp của trình duyệt. Còn khi họ thả tệp vào, tệp được thêm vào những tệp đang có, hoặc thay thế tệp duy nhất nếu không có `multiple`.

Dù có `action` hay không, khi form được reset, danh sách trở về các tệp do server cung cấp và lần tải đang chạy bị dừng.

## Danh sách

`showUploadList` hiện từng tệp với tên và một nút xóa, kèm thanh tiến trình khi đang tải lên, dấu tích khi đã xong hoặc lý do khi thất bại. Tên tệp trở thành liên kết nếu tệp có `url` an toàn để mở (`safeHref`: không phải `javascript:`, `vbscript:` hoặc `data:`). Với `listType="picture"`, tệp hình ảnh có thêm ảnh thu nhỏ được tạo từ chính tệp đó.

## Vùng kéo thả

Với `dragger`, cả vùng là một nút duy nhất. Người dùng nhấn Enter hoặc Space để mở hộp thoại chọn tệp, hoặc thả tệp thẳng vào vùng này. Khi có tệp đang được kéo bên trên, vùng đổi giao diện để báo hiệu. Những gì làm được bằng con trỏ đều làm được bằng bàn phím.

## Thông báo

Với mỗi tệp, một live region báo cho trình đọc màn hình khi bắt đầu tải, sau mỗi 25% tiến độ, khi tải xong và khi thất bại. Nội dung thông báo lấy từ `strings`. Khi thất bại, thông báo được đọc ngay lập tức (`role="alert"`) kèm lý do. Thanh tiến trình của mỗi tệp là một `progressbar` có giá trị hiện tại.

## Lớp expressive

Component này không có hiệu ứng expressive riêng.
