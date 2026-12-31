---
summary: "Ô nhập văn bản hiện gợi ý trong lúc người dùng gõ, nhưng vẫn nhận bất kỳ nội dung nào."
keyboard:
  - "Mở danh sách gợi ý. Khi danh sách đang mở: chuyển sang gợi ý kế tiếp hoặc trước đó."
  - "Đưa gợi ý đang được đánh dấu vào ô nhập mà không gửi form. Nếu không có gợi ý nào được đánh dấu hoặc danh sách đang đóng, phím Enter do form xử lý."
  - "Đóng danh sách gợi ý và giữ nguyên nội dung đã gõ."
  - "Đóng danh sách gợi ý và chuyển focus sang phần tử kế tiếp."
reduced:
  - "Danh sách hiện ngay lập tức."
---
# Auto-complete

Auto-complete là một ô nhập văn bản có thêm danh sách gợi ý. Người dùng có thể chọn một gợi ý hoặc gõ bất kỳ nội dung nào, và `v-model` giữ nội dung của ô.

- `options`: danh sách các chuỗi, hoặc các object `{ value, label }`. Khi người dùng chọn một gợi ý, `value` của gợi ý đó được đưa vào ô nhập và component phát `select`. Các `value` không được trùng nhau.
- `filterOption`: `true` (mặc định) giữ lại những gợi ý có chứa chữ đã gõ. Bạn cũng có thể truyền một hàm `(input, option)` để tự quyết định. Nếu gợi ý lấy từ server qua event `search`, hãy đặt `false` để component hiển thị đúng danh sách bạn đưa vào.
- `optionsFor`: dùng khi `filterOption` là false, cho biết `options` là kết quả của từ khóa nào, giống như ở [select](select.md#tim-kiem-tren-server). Khi người dùng đã gõ sang nội dung khác, các gợi ý cũ bị vô hiệu hóa. Dù có prop này hay không, sau khi người dùng gõ, không gợi ý nào được đánh dấu sẵn, nên phím Enter gửi form với đúng nội dung đã gõ.
- Khi bộ gõ đang ghép chữ (Telex tiếng Việt, pinyin), danh sách vẫn được lọc theo nội dung đang gõ, và các phím của bộ gõ không chọn nhầm gợi ý nào. `search` được phát khi từ đã gõ xong hoặc khi bộ gõ đang ghép chữ mà nội dung không đổi trong 400 ms, và mỗi nội dung chỉ được báo một lần, giống như ở [select](select.md#van-ban-cua-bo-go). Còn `update:modelValue` và `change` được phát ở từng bước, nên giá trị luôn trùng với nội dung đang hiển thị. Nếu form được gửi khi từ còn gõ dở, dữ liệu gửi đi chính là nội dung đó.
- Danh sách chỉ hiện khi có gợi ý.
- `allowClear` thêm một nút để xóa nội dung của ô. Phím Tab không dừng ở nút này.

Các phím Home, End, Page Up và Page Down di chuyển con trỏ trong ô như ở mọi ô nhập văn bản khác. Chỉ có phím mũi tên và Enter tác động đến danh sách gợi ý.

Giống `i-input`, component báo cho form item mỗi khi giá trị thay đổi và khi ô mất focus, qua tùy chọn plugin `formField`. Thông báo lỗi của form item được gắn làm mô tả cho input gốc (`aria-describedby`).

## Lớp expressive

Khi có `data-motion="expressive"`, danh sách gợi ý hiện dần và phóng to từ phía ô nhập (`animate-pop-in`, 160ms). Điểm gốc của hiệu ứng đi theo `data-placement`, nên khi danh sách lật lên phía trên, nó lớn dần từ dưới lên. Tám gợi ý đầu tiên cũng lần lượt hiện dần, cách nhau 15ms. Khi có `data-look="expressive"`, danh sách có bề mặt kính mờ (`bg-glass`, `backdrop-blur-md`, `inset-ring-glass-line`, `shadow-lift`). Danh sách không có hiệu ứng khi đóng mà được gỡ ngay, nên không để lại một danh sách đang mờ dở.
