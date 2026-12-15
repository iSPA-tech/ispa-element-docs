---
summary: "Danh sách dọc các sự kiện theo thứ tự. Mỗi sự kiện có một chấm màu nằm trên một đường kẻ."
reduced:
  - "mọi mục đều sáng và đường kẻ được tô đầy"
  - "đổi ngay lập tức"
---
# Timeline

Chấm và đường kẻ nằm bên trái (`mode="left"`, là bố cục duy nhất mà trang quản trị dùng). Hãy đặt các phần tử `i-timeline-item` vào bên trong. Các bố cục `alternate` và `right`, cùng các prop `pending`, `reverse` và `items`, không được hỗ trợ.

## Tiến trình

Lấy cảm hứng từ Lucian UX/UI Prompt #370 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#370

Khi có `progress`, đường kẻ được tô dần khi người dùng đọc trang. Một lớp tô màu thương hiệu chạy xuống theo từng đường kẻ (`scale`, được đặt trực tiếp theo vị trí cuộn, không có hiệu ứng chuyển tiếp). Một mục có trạng thái `lit` khi chấm của nó đã vượt qua giữa khung nhìn, và `idle` khi chưa tới. Ở nửa màn hình cuối của trang, đường kẻ trượt xuống tận đáy khung nhìn, nên mục cuối luôn sáng. Chấm đang `lit` có màu thương hiệu, còn chấm `idle` có màu xám. Mỗi `i-timeline-item` mang trạng thái của nó trong `data-state`. Khi có `progress`, màu chấm theo tiến trình này, nên `color` của các mục không được dùng.

Phần tô màu và các trạng thái chỉ chạy theo cuộn trang khi có `data-motion="expressive"` và người dùng không bật giảm chuyển động. Khi không bật công tắc chuyển động, khi bật giảm chuyển động, hoặc khi không có JavaScript, mọi mục đều `lit` và mọi đường kẻ đều đầy, nên không có gì bị ẩn. Khi không có `progress`, timeline hiển thị đúng như trước.

## Chế độ expressive

Khi có `progress`, phần tô màu và các trạng thái sáng theo cuộn trang, như đã mô tả ở trên. Khi không có `progress`, không có hiệu ứng expressive riêng.
