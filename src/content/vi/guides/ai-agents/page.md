---
title: AI agent lập trình
description: Cách cho agent lập trình đọc tài liệu dạng máy đọc được của iSPA Element, trong đó có các tên mà từng component thực sự có.
---

Nếu phải đoán API của một component, agent lập trình có thể viết tên của một thư viện khác, hoặc dùng tên bên Vue trong một file React. Trang tài liệu này và package contracts liệt kê sẵn các tên để agent đọc. Mọi file dành cho agent đều viết bằng tiếng Anh.

## Dẫn agent đến tài liệu

Thêm một đoạn như sau vào file chỉ dẫn cho agent trong dự án (ví dụ `AGENTS.md` hoặc `CLAUDE.md`):

```text
This project uses iSPA Element. Before you write code with it, read https://element.ispa.tech/llms.txt and the reference of each component for our platform. Do not invent props, events or slots.
```

`/llms.txt` được viết theo [định dạng llms.txt](https://llmstxt.org), gồm một đoạn giới thiệu ngắn về thư viện và một danh sách liên kết.

## Những tài liệu agent có thể tải

| Địa chỉ | Nội dung |
| --- | --- |
| `/llms.txt` | Danh sách liên kết đến các tài liệu bên dưới. Agent nên đọc file này trước. |
| `/llms-guides.txt` | Toàn bộ trang cài đặt và hướng dẫn, gộp trong một file. |
| `/llms-full.txt` | Toàn bộ trang hướng dẫn và trang component, gộp trong một file. File này có dung lượng lớn. |
| `/en/<page>.md` | Một trang của site ở dạng Markdown thuần, ví dụ `/en/components/button.md` hoặc `/en/index.md`. |
| `/api/components.json` | Danh sách mọi component, kèm các nền tảng hỗ trợ và địa chỉ tài liệu tham chiếu. |
| `/api/components/<component>.json` | Thông tin của một component: các nền tảng, tình trạng trên từng adapter và contract mô tả hành vi. |
| `/api/components/<component>/<platform>.json` | Một component trên một nền tảng: dữ liệu trong registry (nếu có) và mã nguồn ví dụ. |

`<platform>` là một trong các giá trị `vue`, `blade`, `react`, `html`, `astro`, `svelte`, `react-native`, `flutter` và `mendix`.

Trong file của từng nền tảng, trường `source` cho biết các tên được lấy từ đâu. Giá trị `registry` nghĩa là tên được đọc từ mã nguồn của chính nền tảng đó. Giá trị `contract` nghĩa là registry chưa có dữ liệu tương ứng. Contract dùng tên theo API của Vue, vì vậy agent cần đối chiếu với mã ví dụ và khai báo kiểu trong package đã cài.

## Cùng dữ liệu đó trong package npm

Package `@ispa-tech/element-contracts` chứa sẵn contract và registry. Nhờ đó, agent đọc được dữ liệu ngay trên máy, không cần mạng, và đúng với phiên bản mà dự án đã cài:

```bash
npm install --save-dev @ispa-tech/element-contracts
```

{% registry-reference /%}

Hãy cài package này cùng số phiên bản với các package iSPA Element khác của dự án. Agent đọc file đầu tiên của registry trước, sau đó chỉ đọc những mục cần dùng.

## Kiểm tra mã do agent viết

Với dự án TypeScript, chẳng hạn dự án React, bước kiểm tra kiểu có thể phát hiện những tên không tồn tại. Tuy nhiên, bước này không phát hiện được hết: template Vue có thể chấp nhận một thuộc tính lạ mà không báo lỗi, còn view Blade và HTML thuần thì không được kiểm tra kiểu. Bạn nên mở trang lên chạy thử và đối chiếu các tên với tài liệu tham chiếu.

## Agent skill (chưa phát hành)

Một agent skill cho iSPA Element đang được chuẩn bị. Skill và plugin cùng có tên `ispa-element`. Theo kế hoạch, chúng nằm trong thư mục `agent-skills/` của [repository thư viện](https://github.com/iSPA-tech/ispa-element) và được cài từ đó. Skill chưa được phát hành nên hiện chưa có gì để cài. Khi phát hành, trang này sẽ bổ sung hướng dẫn cài đặt.
