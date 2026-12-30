---
title: Hướng dẫn Codex khi nào cần dùng skill
description: Thêm một đoạn ngắn vào AGENTS.md để Codex biết khi nào cần đọc skill của iSPA Element.
---

Khi cài skill cho Codex, bạn cần thêm một đoạn ngắn vào `AGENTS.md` của dự án. Đây là một bước cài đặt thông thường. Từ phiên bản 0.176.0, theo mặc định Codex CLI không còn đưa phần mô tả của skill vào danh sách skill ban đầu gửi cho mô hình. Khi đó, Codex thấy tên `ispa-element` nhưng không thấy phần mô tả cho biết skill dùng trong trường hợp nào, nên có thể viết giao diện mà không đọc skill. Codex có đọc `AGENTS.md` trong dự án, vì vậy đoạn này cung cấp cho Codex phần thông tin còn thiếu.

## Cài skill

Trước hết, hãy cài skill theo trang [Sử dụng iSPA Element với AI Agent](/guides/ai-agents). Sau bước này, thư mục gốc của dự án phải có thư mục `.agents/skills/ispa-element`.

## Thêm đoạn hướng dẫn

Mở file `AGENTS.md` ở thư mục gốc của dự án, hoặc tạo mới nếu chưa có, rồi tự thêm nội dung sau. Skill không tự sửa file này.

```md
## iSPA Element

Use when building or changing UI with the iSPA Element library. Looks up the API of the installed version before code is written.

Before such work, read the `ispa-element` skill (installed as the `ispa-element` plugin, or in `.agents/skills/ispa-element/`) and follow it. Never write a component, prop, event or slot of the library that its lookup script does not show.
```

[Repository thư viện](https://github.com/iSPA-tech/ispa-element) lưu nội dung đầy đủ trong file `agent-skills/codex/AGENTS.snippet.md`. Phần mô tả trong file đó dài hơn và có nêu tên các package.

Bạn nên giữ đoạn này ngắn gọn. Các quy tắc và script tra cứu đã có trong skill, vì vậy không cần chép lại vào `AGENTS.md`.

## Kiểm tra kết quả

Mở một phiên Codex mới trong dự án và đặt câu hỏi:

> Trang dùng iSPA Element cần áp dụng skill nào, và dự án này đang cài phiên bản nào của thư viện?

Câu trả lời cần nêu tên `ispa-element` và phiên bản mà script tra cứu tìm được. Nếu câu trả lời không có các thông tin này, hãy kiểm tra hai điểm: file `AGENTS.md` nằm trong thư mục mà bạn khởi động Codex hoặc trong một thư mục cấp trên thuộc cùng repository, và thư mục skill có file `SKILL.md`.

## Khi cập nhật hoặc gỡ skill

Đoạn hướng dẫn không chứa số phiên bản, nên bạn không cần sửa sau mỗi lần cập nhật. Khi gỡ skill, bạn hãy xóa cả đoạn này.
