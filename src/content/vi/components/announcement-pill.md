---
summary: "Liên kết nhỏ bo tròn, gồm một nhãn ngắn (như New) và một dòng chữ. Dùng cho ghi chú phát hành hoặc thông báo đặt phía trên tiêu đề trang."
keyboard: []
reduced:
  - "đổi màu ngay, không có chuyển động"
  - "không hiện vệt sáng"
---
# Announcement pill

Lấy cảm hứng từ Lucian UX/UI Prompt #414 và #252 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#414

Đặt nút này phía trên tiêu đề chính của trang. Ví dụ: `<i-announcement-pill href="/releases/2026-12" badge="New">Element 2026.12 is out</i-announcement-pill>`.

- `href` là bắt buộc. Toàn bộ nút là một thẻ `<a>`.
- `badge` là nhãn ngắn, như "New". Nếu không có `badge`, nút chỉ gồm chữ và mũi tên.
- `tone`: `primary` (màu thương hiệu nhạt) hoặc `neutral` (màu nền và viền của bề mặt).
- Chữ luôn nằm trên một dòng. Khi khung chứa hẹp (320px), chữ bị cắt và có dấu ba chấm. Chỉ khi bị cắt, toàn bộ chữ mới được đặt trong `title`.
- Khi rê chuột hoặc focus bằng bàn phím, mũi tên dịch về phía trước 2px. Trên trang viết từ phải sang trái, mũi tên chỉ ngược lại và dịch theo hướng ngược lại.

## Lớp expressive

Với `data-motion="expressive"`, một vệt sáng chạy qua nút hai lần (mỗi lần 1.2 giây) khi nút xuất hiện lần đầu, rồi dừng hẳn. Vệt sáng không lặp lại nên không cần nút tạm dừng. Ở chế độ calm và khi người dùng bật giảm chuyển động, không có vệt sáng.
