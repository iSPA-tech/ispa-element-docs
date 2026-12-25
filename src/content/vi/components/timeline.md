---
summary: "Danh sách dọc các sự kiện theo thứ tự. Mỗi sự kiện có một chấm màu nằm trên một đường kẻ."
reduced:
  - "mọi mục đều sáng và đường kẻ được tô đầy"
  - "đổi ngay lập tức"
---
# Timeline

Chấm và đường kẻ nằm bên trái (`mode="left"`, là bố cục duy nhất mà trang quản trị dùng). Hãy đặt các phần tử `i-timeline-item` vào bên trong. Các bố cục `alternate` và `right`, cùng các prop `pending`, `reverse` và `items`, không được hỗ trợ. Danh sách ghi sẵn `role="list"` trong markup, vì Safari bỏ role list của danh sách không có marker.

Một timeline có thể nằm trong một mục của timeline khác; mỗi timeline giữ đường kẻ, màu và trạng thái riêng. Trong Blade, thiết lập `progress` áp xuống mọi mục bên dưới nó, nên timeline thường nằm trong timeline có `progress` phải khai báo `:progress="false"`.

## Tiến trình

Lấy cảm hứng từ Lucian UX/UI Prompt #370 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#370

Khi có `progress`, đường kẻ được tô dần khi người dùng đọc trang. Một lớp tô màu thương hiệu chạy xuống theo từng đường kẻ (`scale`, được đặt trực tiếp theo vị trí cuộn, không có hiệu ứng chuyển tiếp). Một mục có trạng thái `lit` khi chấm của nó đã vượt qua giữa khung nhìn, và `idle` khi chưa tới. Ở nửa màn hình cuối của trang, đường kẻ trượt xuống tận đáy khung nhìn, nên mục cuối luôn sáng. Bên trong một panel tự cuộn (vùng chính của một trang quản trị), phần nhìn thấy của panel đó đóng vai khung nhìn, và điểm cuối của nó thay cho điểm cuối trang. Chấm đang `lit` có màu thương hiệu, còn chấm `idle` có màu xám. Mỗi `i-timeline-item` mang trạng thái của nó trong `data-state`. Khi có `progress`, màu chấm theo tiến trình này, nên `color` của các mục không được dùng.

Phần tô màu và các trạng thái chỉ chạy theo cuộn trang khi có `data-motion="expressive"` và người dùng không bật giảm chuyển động. Cả hai điều kiện được theo dõi trong suốt thời gian trang đang mở: khi một trong hai tắt chuyển động, mọi mục trở lại `lit` và được tô đầy. Các trạng thái cũng được tính lại khi có mục mới và khi bố cục phía trên danh sách thay đổi, không chỉ khi cuộn. Khi không bật công tắc chuyển động, khi bật giảm chuyển động, hoặc khi không có JavaScript, mọi mục đều `lit` và mọi đường kẻ đều đầy, nên không có gì bị ẩn. Khi không có `progress`, timeline hiển thị đúng như trước.

## Lớp expressive

Khi có `progress`, phần tô màu và các trạng thái sáng theo cuộn trang, như đã mô tả ở trên. Khi không có `progress`, không có hiệu ứng expressive riêng.
