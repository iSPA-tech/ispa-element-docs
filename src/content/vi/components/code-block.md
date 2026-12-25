---
summary: "Khối mã có nút sao chép, hoặc nhiều khối mã dạng tab (npm, pnpm, yarn). Các tab giữ chiều cao của tab cao nhất, nên nội dung bên dưới không nhảy khi đổi tab."
keyboard:
  - { keys: [ArrowRight, ArrowDown], action: "chọn tab kế tiếp và chuyển focus tới tab đó" }
  - { keys: [ArrowLeft, ArrowUp], action: "chọn tab trước đó và chuyển focus tới tab đó" }
  - { keys: [Home], action: "chọn tab đầu tiên" }
  - { keys: [End], action: "chọn tab cuối cùng" }
  - { keys: [Tab], action: "vào thanh tab tại tab đã chọn, rồi chuyển tới nút sao chép và tới mã. Mã cuộn bằng phím mũi tên" }
  - { keys: [Enter, Space], action: "nhấn nút sao chép" }
reduced: []
---
# Code block

Lấy cảm hứng từ Lucian UX/UI Prompt #272 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#272

Dùng cho lệnh cài đặt và đoạn mã ngắn trên trang công khai.

- `code`: một khối mã. `items`: danh sách `{ label, code }`, hiện thành các tab. Khi có `items`, component dùng `items` và bỏ qua `code`.
- `language`: nhãn ngắn như `bash`, hiện ở phần đầu khối. Khi có tab, `language` là tên của thanh tab. Nếu không có `language`, thanh tab dùng chuỗi `ispa.code-block.label` làm tên.
- `copy` (mặc định bật): một `copy-button` nằm ở cuối phần đầu khối. Nút này sao chép mã của tab đang hiện.
- `wrap` (mặc định tắt): dòng dài sẽ cuộn ngang bên trong khối. Khi bật `wrap`, dòng dài tự xuống dòng.
- Mã được xem là văn bản. Component không đọc nó như HTML, nên `<` và `&` trong đoạn mẫu hiện đúng như bạn gõ.
- Component không tô màu cú pháp. Nếu trang cần tô màu, hãy đặt mã đã tô màu vào slot của panel: slot Vue `panel-0`, `panel-1`, và cứ thế tiếp tục. Với Blade, dùng `<x-slot:panel-0>`. Nút sao chép vẫn sao chép `code` của item.

## Tab

Tab được chọn đầu tiên là tab đầu tiên, kể cả trong HTML từ máy chủ. Phím mũi tên, Home và End chọn tab khi chúng di chuyển focus. Nhấp chuột cũng chọn tab. Mọi panel nằm trong cùng một ô lưới. Các panel không được hiện thì có `invisible`, `inert` và `aria-hidden`, nên khối luôn có chiều cao của panel cao nhất. Khi chọn tab, hoặc khôi phục tab đã lưu lúc tải trang, không có gì bên dưới bị dịch chuyển.

## Nhóm

Các khối có cùng `group` dùng chung lựa chọn tab, cả trên trang lẫn giữa các tab trình duyệt. Lựa chọn được lưu trong `localStorage` dưới khóa `ispa.code-block.<group>`, với giá trị là nhãn của tab. Sau khi trang tải xong, khối chọn nhãn đã lưu nếu một trong các tab của nó có nhãn đó. Khi một tab hoặc cửa sổ khác đổi khóa này, khối cũng đổi theo. Khi người dùng đổi tab, trình duyệt phát sự kiện cửa sổ `ispa-code-block-group` với `{ group, label }`. Các khối khác trong cùng nhóm sẽ chọn tab có cùng nhãn. Nếu trình duyệt chặn lưu trữ, component bỏ qua việc lưu. Khi đó lựa chọn chỉ có tác dụng với các khối trên trang, và sẽ mất sau khi tải lại.

## Lớp expressive

Không có chuyển động. Khi đổi tab, nội dung hiện ngay.
