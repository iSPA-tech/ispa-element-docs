---
title: AI agent lập trình
description: Trỏ agent lập trình tới tài liệu máy đọc được của iSPA Element để agent dùng đúng những tên có thật.
---

Khi phải đoán API của một component, agent lập trình thường viết tên của thư viện khác, hoặc đưa tên bên Vue vào một file React. Trang tài liệu này và package contracts cung cấp cho agent những tên đúng để đọc. Tất cả các file này đều viết bằng tiếng Anh.

## Trỏ agent tới tài liệu

Thêm một đoạn như sau vào file hướng dẫn agent của dự án (ví dụ `AGENTS.md` hoặc `CLAUDE.md`):

```text
This project uses iSPA Element. Before you write code with it, read https://element.ispa.tech/llms.txt and the reference of each component for our platform. Do not invent props, events or slots.
```

`/llms.txt` theo [định dạng llms.txt](https://llmstxt.org): một đoạn mô tả ngắn về thư viện, kèm danh sách liên kết.

## Những gì agent có thể tải

| Địa chỉ | Nội dung |
| --- | --- |
| `/llms.txt` | Danh sách tất cả các mục bên dưới. Hãy bắt đầu từ đây. |
| `/llms-guides.txt` | Các trang cài đặt và hướng dẫn gộp trong một file. |
| `/llms-full.txt` | Các trang hướng dẫn và trang component gộp trong một file. File này lớn. |
| `/en/<page>.md` | Một trang của site ở dạng Markdown thuần, ví dụ `/en/components/button.md` hoặc `/en/index.md`. |
| `/api/index.json` | Toàn bộ component, kèm các nền tảng hỗ trợ và địa chỉ tài liệu tham chiếu. |
| `/api/components/<component>.json` | Một component: các nền tảng, tình trạng từng adapter và contract mô tả hành vi. |
| `/api/components/<component>/<platform>.json` | Một component trên một nền tảng: mục trong registry nếu có, và mã nguồn ví dụ. |

Giá trị của platform là một trong các giá trị `vue`, `blade`, `react`, `html`, `astro`, `svelte`, `react-native`, `flutter` và `mendix`.

Trong file của từng nền tảng, trường `source` cho biết các tên được lấy từ đâu. Với `registry`, tên được đọc từ mã nguồn của chính nền tảng đó. Với `contract`, registry chưa có mục tương ứng: contract dùng tên theo API của Vue, nên agent cần đối chiếu với ví dụ và kiểu dữ liệu của package đã cài.

## Cùng dữ liệu đó trong package npm

Package `@ispa-tech/element-contracts` chứa sẵn contract và registry, nhờ vậy agent đọc được mà không cần mạng, đúng với phiên bản dự án đang cài:

```bash
npm install --save-dev @ispa-tech/element-contracts
```

| Đường dẫn trong `node_modules/@ispa-tech/element-contracts` | Nội dung |
| --- | --- |
| `components/<component>.md` | Contract mô tả hành vi của một component. |
| `registry/index.json` | Các component có trong registry và lệnh cài đặt của từng adapter. |
| `registry/<adapter>/<component>.json` | Các tên, dòng import và một ví dụ của một component trên một adapter. |
| `adapter-status.json` | Mức độ hoàn thiện của từng adapter đối với mỗi component. |

Registry chưa bao gồm mọi component. Hãy cài package này cùng phiên bản với các package iSPA Element khác của dự án.

## Kiểm tra mã do agent viết

Trong dự án TypeScript, chẳng hạn dự án React, bước kiểm tra kiểu sẽ báo nhiều tên không tồn tại. Tuy vậy, bước này không bắt được hết: template Vue có thể nhận một attribute lạ mà không báo lỗi, còn view Blade và HTML thuần thì không có kiểm tra kiểu. Bạn nên mở trang lên và đối chiếu các tên với tài liệu tham chiếu.

## Agent skill (sắp có)

Một agent skill cho iSPA Element đang được viết trong [repository của thư viện](https://github.com/iSPA-tech/ispa-element), tại thư mục `agent-skills/`. Skill này chưa được phát hành. Khi phát hành, trang này sẽ hướng dẫn cách cài đặt.
