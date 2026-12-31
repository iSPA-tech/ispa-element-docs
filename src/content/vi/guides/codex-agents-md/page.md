---
title: Hướng dẫn Codex khi nào cần dùng skill
description: Thêm một đoạn ngắn vào AGENTS.md để Codex biết khi nào cần đọc skill của iSPA Element.
---

Khi cài skill cho Codex, bạn cần thêm một đoạn ngắn vào `AGENTS.md` của dự án. Đây là một bước cài đặt thông thường. Lý do là từ phiên bản 0.176.0, theo mặc định Codex CLI không còn đưa phần mô tả của skill vào danh sách skill ban đầu gửi cho mô hình. Codex vẫn thấy tên `ispa-element` nhưng không biết skill dùng trong trường hợp nào, nên có thể viết giao diện mà không đọc skill. Vì Codex có đọc `AGENTS.md` trong dự án, đoạn này cung cấp cho nó phần thông tin còn thiếu.

## Cài skill

Trước hết, hãy cài skill theo hướng dẫn ở trang [Sử dụng iSPA Element với AI Agent](/guides/ai-agents). Sau bước này, thư mục gốc của dự án phải có `.agents/skills/ispa-element`.

## Thêm đoạn hướng dẫn

Mở file `AGENTS.md` ở thư mục gốc của dự án, hoặc tạo mới nếu chưa có, rồi thêm nội dung sau. Bạn phải tự thêm vì skill không sửa file này.

```md
## iSPA Element

Use when building or changing UI with the iSPA Element library. Looks up the API of the installed version before code is written.

Before such work, read the `ispa-element` skill (installed as the `ispa-element` plugin, or in `.agents/skills/ispa-element/`) and follow it. Never write a component, prop, event or slot of the library that its lookup script does not show.
```

Nội dung đầy đủ nằm trong file `agent-skills/codex/AGENTS.snippet.md` của [repository thư viện](https://github.com/iSPA-tech/ispa-element). Phần mô tả trong file đó dài hơn và có nêu tên các package.

Bạn nên giữ đoạn này ngắn gọn. Các quy tắc và script tra cứu đã có trong skill nên không cần chép lại vào `AGENTS.md`.

## Kiểm tra kết quả

Mở một phiên Codex mới trong dự án rồi hỏi:

> Trang dùng iSPA Element cần áp dụng skill nào, và dự án này đang cài phiên bản nào của thư viện?

Codex cần trả lời được tên `ispa-element` và phiên bản mà script tra cứu tìm thấy. Nếu không, hãy kiểm tra hai điểm. Thứ nhất, file `AGENTS.md` phải nằm trong thư mục mà bạn khởi động Codex hoặc trong một thư mục cấp trên thuộc cùng repository. Thứ hai, thư mục skill phải có file `SKILL.md`.

## Khi cập nhật hoặc gỡ skill

Đoạn hướng dẫn không chứa số phiên bản nên bạn không cần sửa sau mỗi lần cập nhật. Khi gỡ skill, bạn nhớ xóa cả đoạn này.
