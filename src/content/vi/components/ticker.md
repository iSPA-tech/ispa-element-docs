---
summary: "Một dòng tin ngắn chạy chậm và luôn có nút tạm dừng. Khi khách yêu cầu giảm chuyển động, dòng tin chuyển thành thanh cuộn bằng tay."
keyboard:
  - { keys: [Enter, Space], action: "ở nút tạm dừng: tạm dừng hoặc chạy lại vòng lặp" }
  - { keys: [Tab], action: "đi qua từng liên kết, mỗi liên kết một lần; khi focus nằm trên một liên kết thì vòng lặp dừng" }
reduced:
  - "không chạy vòng lặp; dòng tin cuộn ngang bằng tay"
---
# Ticker

Lấy cảm hứng từ Lucian UX/UI Prompt #322 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#322

Dòng tin tức trên thanh đầu trang, gồm một hoặc hai tin có ngày, nằm trên cùng một hàng. Component này thay cho thẻ `<marquee>` đã lỗi thời.

- `items`: danh sách `{ label, href?, meta? }`. `meta` là phần chữ nhỏ, màu nhạt đứng trước tin, ví dụ ngày đăng. Item có `href` là một liên kết. Với Blade, bạn cũng truyền các item qua slot mặc định: mỗi item là một phần tử, có thể là liên kết hoặc `<span>`.
- `title`: một nhãn nhỏ ở đầu dòng, ví dụ "Tin mới". Nhãn này cũng là tên của vùng. Nếu không có `title`, tên của vùng lấy từ chuỗi `ispa.ticker.label`.
- `autoplay` (mặc định bật) bắt đầu vòng lặp. Các tin cách nhau bằng một dấu chấm nhỏ.
- `speed` là số điểm ảnh dòng tin chạy được mỗi giây (mặc định 60, gần bằng tốc độ của thẻ `<marquee>` cũ). Script đo độ dài một bản danh sách rồi đặt thời gian một vòng cho vừa tốc độ đó, và đo lại khi độ dài thay đổi. Nhờ vậy dòng có hai mươi tin không chạy nhanh hơn dòng có ba tin. Khi `duration` (số giây chạy hết một vòng) lớn hơn 0, giá trị này được dùng thay cho phép đo.
- Danh sách tin được viết hai lần, giống `logo-marquee`. Bản sao thứ hai do script thêm vào và có `aria-hidden` và `inert`. Nhờ vậy trình đọc màn hình và phím Tab chỉ gặp mỗi tin một lần. HTML từ server chỉ có bản thứ nhất, nằm trên một dòng cuộn được bằng tay và nhận focus; khi vòng lặp bắt đầu, dòng này được cắt gọn và rời khỏi thứ tự Tab.
- Item có thể đến sau khi mount: vòng lặp bắt đầu khi item đầu tiên xuất hiện. Bất cứ khi nào dòng tin không chạy vòng lặp, nó cuộn được bằng tay.
- `href` của item dùng scheme chạy mã (`javascript:`, `vbscript:`, `data:`) không được ghi ra thành liên kết.
- Nút tạm dừng hiện khi vòng lặp đang chạy. Vòng lặp cũng dừng khi con trỏ nằm trên dòng tin (`pauseOnHover`, mặc định bật), khi focus nằm trên một liên kết trong dòng, và khi tab đang bị ẩn.
- Khi khách bật giảm chuyển động: không có vòng lặp, không có bản sao thứ hai và không có nút tạm dừng. Dòng tin là một thanh có cùng chiều cao, cuộn ngang bằng tay. Thanh này nhận focus qua Tab, để bàn phím có thể cuộn. Khi `autoplay` tắt, component cũng hoạt động như vậy.

## Lớp expressive

Không thay đổi. Vòng lặp chính là chuyển động, và nó được điều khiển bằng `autoplay`, không phải bằng preset expressive.
