---
summary: "Nút mở một menu nhỏ gồm các liên kết để thêm một sự kiện vào Google Calendar, Outlook.com hoặc ứng dụng lịch khác qua file .ics. Không có yêu cầu nào gửi tới bên thứ ba cho đến khi người dùng chọn một liên kết."
keyboard:
  - { keys: [Enter, Space, ArrowDown], action: "ở nút: mở menu và chuyển focus tới liên kết đầu tiên" }
  - { keys: [ArrowDown, ArrowUp], action: "trong menu: chuyển tới liên kết kế tiếp hoặc liên kết trước đó" }
  - { keys: [Home, End], action: "trong menu: chuyển tới liên kết đầu tiên hoặc liên kết cuối cùng" }
  - { keys: [Escape], action: "đóng menu và đưa focus về nút" }
  - { keys: [Tab], action: "đóng menu và chuyển focus đi tiếp" }
reduced:
  - "menu hiện ngay lập tức"
---
# Add to calendar

Lấy cảm hứng từ Lucian UX/UI Prompt #059 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#059

Dùng cho giờ của một buổi lễ, một cuộc họp hoặc một sự kiện. Component chỉ tạo liên kết. Nó không tải script hay SDK của dịch vụ lịch nào, và không gửi gì tới dịch vụ lịch cho đến khi người dùng mở một liên kết.

- `title` (bắt buộc) và `start` (bắt buộc) mô tả sự kiện. `start` là một chuỗi ISO, có ba dạng:
  - Có độ lệch múi giờ hoặc ký tự `Z` (`2026-12-24T23:30:00+07:00`) thì đó là một thời điểm cố định. Nó được ghi theo UTC (`20261224T163000Z`).
  - Không có độ lệch (`2026-12-24T23:30:00`) thì đó là giờ địa phương không gắn múi giờ (floating). Lịch hiển thị đúng giờ đó ở bất cứ nơi nào người dùng đang đứng.
  - Chỉ có ngày (`2026-12-24`) thì đó là sự kiện cả ngày.
- `end` nhận các dạng tương tự. Nếu bỏ trống, hoặc không nằm sau `start`, sự kiện kéo dài một giờ. Khi `start` là một thời điểm, `end` không có độ lệch sẽ được đọc theo độ lệch của `start`. Với sự kiện cả ngày, `end` là ngày cuối cùng (mặc định là ngày bắt đầu). Lịch nhận ngày kế tiếp sau ngày đó, vì định dạng yêu cầu như vậy.
- `location` và `description` là văn bản thuần. `url` được thêm vào cuối `description`, trên một dòng riêng.
- `repeat` là `none` (mặc định), `daily`, `weekly`, `monthly` hoặc `yearly`. `until` là ngày cuối cùng của chuỗi lặp, tính cả ngày đó, hết ngày theo độ lệch của `start`.
- `label` là tên của nút. Nếu bỏ trống, nút dùng chuỗi `ispa.add-to-calendar.label`. `variant` và `size` được truyền cho nút.
- Nếu thiếu `title`, hoặc `start` không phải là một ngày hợp lệ, component không hiển thị gì cả.

## Menu

Nút mở menu `dropdown` với tối đa ba liên kết:

- **Google Calendar**: liên kết tới trang tạo sự kiện, với sự kiện đã được điền sẵn và quy tắc lặp nếu có. Liên kết mở trong tab mới với `rel="noopener"`.
- **Outlook.com**: tương tự, dành cho Outlook.com, với `allday=true` khi là sự kiện cả ngày. Liên kết này không hỗ trợ lặp lại, nên mục này không hiện khi `repeat` khác `none`.
- **Apple Calendar hoặc ứng dụng khác (.ics)**: liên kết `data:text/calendar`, có thuộc tính `download` đặt theo `filename` (mặc định `event.ics`). File được tạo từ dữ liệu sự kiện, nên không cần server.

## File .ics

File được viết theo RFC 5545. Mỗi dòng kết thúc bằng CRLF. Dòng dài được gập sau 75 octet. Việc gập tính theo octet chứ không theo ký tự, nên chữ tiếng Việt sẽ gập sớm hơn, và một ký tự nhiều byte không bao giờ bị cắt đôi. Các ký tự `\`, `;`, `,` và dấu xuống dòng được escape. `PRODID` là `-//iSPA//Element//EN`. `UID` là mã băm của tiêu đề và thời điểm bắt đầu, có đuôi `ispa-element`, nên cùng một sự kiện luôn giữ cùng một định danh. `DTSTAMP` là thời điểm bắt đầu theo UTC (với `start` dạng floating, giá trị được ghi như thể nó là UTC). Nhờ vậy, file của một sự kiện không đổi giữa hai lần render. Sự kiện lặp có dòng `RRULE:FREQ=…`, kèm `;UNTIL=…` khi có `until`.

## Blade

`<x-ispa::add-to-calendar>` render mọi liên kết ngay trên server, nên các liên kết vẫn chạy khi không có script. Chỉ menu là cần Alpine. Cùng một đầu vào cho ra cùng các liên kết và một file .ics giống hệt từng byte với bản chạy script. Lý do là helper PHP `IspaTech\Element\Blade\Calendar` và gói core (`packages/core`) đọc cùng một bộ trường hợp, nằm trong `packages/contracts/fixtures/add-to-calendar.json`.

## Lớp expressive

Menu hiện dần. Khi bật giảm chuyển động, menu hiện ngay lập tức.

Sự kiện lặp có `start` mang độ lệch múi giờ hoặc `Z` được ghi theo UTC, nên ở vùng có giờ mùa hè, sự kiện lệch đi một giờ khi đồng hồ đổi giờ. Với sự kiện lặp theo giờ địa phương, hãy truyền giờ không kèm độ lệch.
