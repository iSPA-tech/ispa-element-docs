---
title: Sử dụng iSPA Element với AI Agent
description: Cách cài agent skill của iSPA Element, hoặc cung cấp dữ liệu máy đọc được cho agent, để agent tra cứu đúng API của phiên bản mà dự án đang dùng.
---

Khi dùng Claude Code, Codex hoặc một AI Agent khác để xây dựng giao diện, bạn có thể cho agent tra cứu trực tiếp API của iSPA Element theo đúng framework và phiên bản trong dự án. Nhờ đó, agent có căn cứ để chọn component, props, events và cách tích hợp. Mọi file dành cho agent đều viết bằng tiếng Anh.

## Cách nhanh nhất

1. **Bắt đầu từ một [starter kit](/starters)** nếu đây là dự án mới. Mỗi starter kit có một file `AGENTS.md` ghi các lệnh, cấu trúc dự án và nơi tra tên component. Starter kit cho Vue và React còn cài sẵn package contracts, nên agent tra cứu được component mà không cần mạng. Riêng Claude Code đọc file `CLAUDE.md`, vì vậy bạn hãy tạo file này với một dòng `@AGENTS.md`.
2. **Nếu dự án đã có sẵn,** hãy cài package contracts và skill theo hướng dẫn bên dưới.
3. **Mỗi lần chỉ yêu cầu một màn hình,** sau đó [kiểm tra kết quả](#kiem-tra-ma-do-agent-viet).

| Agent dùng | Phù hợp khi |
| --- | --- |
| Skill kèm script `element-lookup` | Agent của bạn hỗ trợ skill. Đây là lựa chọn tốt nhất, vì script biết phiên bản đã cài, tìm được component theo nhu cầu, in ra API và kiểm tra các file |
| Registry trong `@ispa-tech/element-contracts` | Agent không hỗ trợ skill. Tên của mọi component nằm trong các file JSON ở `node_modules` |
| `llms.txt` trên trang tài liệu này | Agent không đọc được dự án, chẳng hạn một cửa sổ chat trên trình duyệt. File này mô tả bản phát hành mới nhất, không phải bản bạn đã cài |

## Cài package contracts

Package `@ispa-tech/element-contracts` chứa contract và registry của các component. Khi có package này, agent đọc dữ liệu ngay trên máy mà không cần mạng, và dữ liệu khớp với phiên bản dự án đã cài. Hãy cài package dưới dạng development dependency, với số phiên bản đúng bằng các package adapter như `@ispa-tech/element-vue` hoặc `@ispa-tech/element-react`. Trong lệnh dưới đây, thay `<version>` bằng số đó:

```bash
npm install --save-dev --save-exact @ispa-tech/element-contracts@<version>
```

Dự án Blade cũng cài package này bằng npm. Bạn lấy số phiên bản của `ispa-tech/element-blade` trong `composer.lock`, bỏ chữ `v` ở đầu nếu có.

{% registry-reference /%}

## Cài plugin cho Claude Code

Skill và plugin cùng có tên `ispa-element`, nằm trong thư mục `agent-skills/` của [repository thư viện](https://github.com/iSPA-tech/ispa-element). Số phiên bản của plugin trùng với số phiên bản của thư viện. Skill hướng dẫn agent xác định adapter đã cài và số phiên bản, tra cứu từng component trước khi viết mã, rồi kiểm tra lại các file sau khi viết. Các bước này đều dùng một script chỉ đọc file, cần Node 20 trở lên. Agent có thể xin phép bạn trước khi chạy script.

Thêm marketplace rồi cài plugin:

```bash
claude plugin marketplace add iSPA-tech/ispa-element
claude plugin install ispa-element@ispa-element
```

Khi cần cập nhật:

```bash
claude plugin marketplace update ispa-element
claude plugin update ispa-element@ispa-element
```

Khi muốn gỡ bỏ:

```bash
claude plugin uninstall ispa-element@ispa-element
claude plugin marketplace remove ispa-element
```

Nếu chỉ muốn dùng skill trong một dự án, bạn tải các thư mục skill từ repository về:

```bash
git clone --depth 1 --filter=blob:none --sparse https://github.com/iSPA-tech/ispa-element.git /tmp/ispa-element
git -C /tmp/ispa-element sparse-checkout set agent-skills/claude/ispa-element/skills/ispa-element agent-skills/codex/ispa-element/skills/ispa-element
```

Sau đó, tại thư mục gốc của dự án, chép thư mục dành cho Claude Code vào:

```bash
mkdir -p .claude/skills
cp -R /tmp/ispa-element/agent-skills/claude/ispa-element/skills/ispa-element .claude/skills/
```

## Cài skill cho Codex

Nếu chưa tải các thư mục skill ở bước trên, bạn tải về bằng lệnh sau:

```bash
git clone --depth 1 --filter=blob:none --sparse https://github.com/iSPA-tech/ispa-element.git /tmp/ispa-element
git -C /tmp/ispa-element sparse-checkout set agent-skills/claude/ispa-element/skills/ispa-element agent-skills/codex/ispa-element/skills/ispa-element
```

Sau đó, tại thư mục gốc của dự án, chép thư mục dành cho Codex vào:

```bash
mkdir -p .agents/skills
cp -R /tmp/ispa-element/agent-skills/codex/ispa-element/skills/ispa-element .agents/skills/
```

Codex có thể không tự nhận ra khi nào cần dùng skill, nên bạn hãy thêm một đoạn ngắn vào `AGENTS.md`. Xem trang [Hướng dẫn Codex khi nào cần dùng skill](/guides/codex-agents-md).

Thư mục đã chép không tự cập nhật. Khi cần bản mới, bạn xóa thư mục cũ và thư mục `/tmp/ispa-element`, tải lại repository rồi chép lại. Để gỡ skill, chỉ cần xóa thư mục. Số phiên bản của bản đã chép được ghi ở đầu file `SKILL.md`.

## Tự chạy lệnh tra cứu

Bạn cũng có thể tự chạy script của skill. Các lệnh dưới đây chạy tại thư mục gốc của dự án, với skill đã được chép vào `.claude/skills` như ở trên:

```bash
LOOKUP=.claude/skills/ispa-element/scripts/element-lookup.mjs
node $LOOKUP adapters                            # the installed packages, and whether the contracts have the same number
node $LOOKUP find "choose a date range"          # the components for a need
node $LOOKUP show pagination                     # import line, props, events and slots in your framework
node $LOOKUP pattern "server pagination"         # tested source for a behaviour that many screens have
node $LOOKUP check src/App.vue                   # names and values that the installed version does not have
```

Lệnh `adapters` liệt kê các package đã cài và cho biết package contracts có cùng số phiên bản hay không. Lệnh `find` tìm component theo nhu cầu, còn `show` in ra dòng import, props, event và slot theo framework của bạn. Lệnh `pattern` đưa ra mã nguồn đã được kiểm thử cho một cách hoạt động mà nhiều màn hình cần đến, và `check` chỉ ra những tên và giá trị không có trong phiên bản đã cài.

Với Codex, thư mục là `.agents/skills`. Nếu dự án dùng nhiều framework, hãy thêm `--adapter vue`, `react` hoặc `blade`.

## Dùng dữ liệu mà không cần skill

Nếu không dùng skill, bạn thêm vài dòng sau vào file chỉ dẫn của dự án (`AGENTS.md` hoặc `CLAUDE.md`) để agent biết nơi lấy dữ liệu:

```text
This project uses iSPA Element. Before you write code with it, find the installed version and read the names for that version:
1. If @ispa-tech/element-contracts is installed, read node_modules/@ispa-tech/element-contracts/registry/catalog.json first, then only registry/<adapter>/<component>.json for each component you use.
2. Otherwise read https://element.ispa.tech/llms.txt, which names the version it describes, and then the reference of each component for our platform.
Do not invent props, events or slots. If you cannot find a name, say so.
```

Trong package, agent đọc `registry/catalog.json` trước, sau đó chỉ mở file chi tiết của những component cần dùng.

Trang tài liệu này cũng cung cấp chính dữ liệu đó. File `/llms.txt` theo [định dạng llms.txt](https://llmstxt.org), gồm một đoạn giới thiệu ngắn về thư viện và một danh sách liên kết.

| Địa chỉ | Nội dung |
| --- | --- |
| `/llms.txt` | Danh sách liên kết đến các tài liệu bên dưới. Agent nên đọc file này trước. |
| `/llms-guides.txt` | Toàn bộ trang cài đặt và hướng dẫn, gộp trong một file. |
| `/llms-full.txt` | Toàn bộ trang hướng dẫn và trang component, gộp trong một file. File này có dung lượng lớn. |
| `/en/<page>.md` | Một trang của site ở dạng Markdown thuần, ví dụ `/en/components/button.md` hoặc `/en/index.md`. |
| `/api/components.json` | Danh sách mọi component, kèm các nền tảng hỗ trợ và địa chỉ tài liệu tham chiếu. |
| `/api/components/<component>.json` | Thông tin của một component: các nền tảng, tình trạng trên từng adapter và contract mô tả cách hoạt động. |
| `/api/components/<component>/<platform>.json` | Một component trên một nền tảng: dữ liệu trong registry (nếu có) và mã nguồn ví dụ. |

`<platform>` là một trong các giá trị `vue`, `blade`, `react`, `html`, `astro`, `svelte`, `react-native`, `flutter` và `mendix`.

Trong file của từng nền tảng, trường `source` cho biết các tên được lấy từ đâu. Nếu giá trị là `registry`, tên được đọc từ mã nguồn của chính nền tảng đó. Nếu là `contract`, registry chưa có dữ liệu cho component này và các tên đang theo API của Vue, vì vậy agent cần đối chiếu với mã ví dụ và khai báo kiểu trong package đã cài.

## Cách đặt yêu cầu

Một yêu cầu tốt cho agent biết năm điều: trang hoặc file cần làm, framework, nguồn dữ liệu, những trạng thái cần có và cách agent phải tự kiểm tra kết quả. Bạn cũng nên yêu cầu agent báo lại những điểm chưa xác minh được.

> Thêm trang "Nhà cung cấp" vào ứng dụng này, tương tự trang thành viên. API là `GET /api/suppliers?search=&page=`, trả về `{ "rows": [], "total": 0 }`, cùng với `POST`, `PUT` và `DELETE`, trả về status 422 khi có trường không hợp lệ. Hiển thị đủ các trạng thái đang tải, trống và lỗi. Tra cứu từng component theo phiên bản đã cài trước khi dùng. Sau đó chạy build và các bài test trên trình duyệt, mở trang ở chiều rộng 390 px, và cho tôi biết những gì bạn chưa kiểm tra được.

Với từng việc riêng, yêu cầu có thể ngắn hơn:

- "Dựng trang danh sách sản phẩm bằng Vue với iSPA Element, gồm bảng, bộ lọc và phân trang. Trước khi viết mã, hãy tra API của từng component theo phiên bản đã cài."
- "Chuyển form Vue này sang React. Trước tiên, hãy liệt kê tên tương ứng bên React của từng prop và event, đồng thời nêu rõ tên nào không có tên tương ứng và phần nào React chưa có."
- "Kiểm tra `src/pages/ProductList.vue` xem có prop, event hoặc slot nào của iSPA Element không tồn tại trong phiên bản đã cài. Liệt kê riêng những tên bạn không xác minh được."
- "Thêm bước xác nhận trước khi xóa vào trang danh sách Blade này. Chỉ dùng những tên có trong phiên bản đã cài. Nếu thiếu phần nào thì báo lại, đừng tự đặt ra."

## Giới hạn hiện tại của dữ liệu

- Registry có dữ liệu cho sáu adapter web là Vue, Blade, React, Svelte, Astro và HTML thuần, còn React Native, Flutter và Mendix thì chưa có.
- Trường `example` có thể là `null`, vì mã ví dụ chỉ được đưa vào khi có test trong package chạy đoạn mã đó.
- Những tên có trạng thái `extracted`, `partial` hoặc `unknown` chưa được đối chiếu với nguồn thứ hai.
- Các handler DOM gốc, chẳng hạn `onclick` của Svelte, nằm trong `api.native_handlers` chứ không nằm trong `api.events`.
- Bảng ánh xạ tên giữa các adapter mới có cho 53 component: action bar, alert, auto-complete, avatar, back to top, badge, breadcrumb, button, card, checkbox, checkbox group, chip group, collapse, date picker, descriptions, drawer, dropdown, empty, form, form item, input, input number, menu, menu item, modal, pagination, popconfirm, popover, progress, radio, radio group, range picker, rate, result, segmented, select, skeleton, slider, spin, stat strip, stat tile, steps, switch, table, tabs, tag, textarea, time picker, time range picker, timeline, tooltip, tree và upload.
- Các trường của cột và những object tùy chọn lồng nhau khác chưa được liệt kê.
- Lệnh `check` của skill chỉ báo ERROR khi có bằng chứng, còn lại báo UNKNOWN, nên có thể bỏ sót một số tên sai.

## Khi registry và adapter khác phiên bản

Khi adapter đã cài và package contracts khác số phiên bản, script tra cứu của skill sẽ cảnh báo. Với Vue, Blade, React, Svelte và Astro, lệnh `show` lúc đó in ra khai báo của adapter đã cài thay cho dữ liệu trong registry. Để khắc phục, hãy cài `@ispa-tech/element-contracts` đúng số phiên bản của adapter:

```bash
npm install --save-dev --save-exact @ispa-tech/element-contracts@<version>
```

Agent không dùng skill sẽ không nhận được cảnh báo này, vì vậy bạn nên so sánh hai số phiên bản mỗi khi nâng cấp adapter.

## Kiểm tra mã do agent viết

Với dự án TypeScript, chẳng hạn dự án React, bước kiểm tra kiểu phát hiện được nhiều tên không tồn tại, nhưng không phải là tất cả. Template Vue có thể chấp nhận một thuộc tính lạ mà không báo lỗi, còn view Blade và HTML thuần thì hoàn toàn không được kiểm tra kiểu. Bạn có thể bù lại phần nào nhờ hai trang [Kiểm tra tên prop trong template Vue](/guides/vue-type-check) và [Kiểm tra view Blade trong quá trình phát triển](/guides/blade-check).

Agent có thể viết ra một trang trông như đã hoàn chỉnh nhưng thực tế thì chưa. Trước khi nhận kết quả, bạn hãy kiểm tra lần lượt các mục sau:

1. Chạy build và các bài test của dự án.
2. Chạy lệnh `check` của script trên những file đã đổi, xem [Tự chạy lệnh tra cứu](#tu-chay-lenh-tra-cuu). Kết quả ERROR nghĩa là tên hoặc giá trị đó không có trong phiên bản của bạn.
3. Mở trang, xem cả ở chiều rộng 390 px và ở giao diện tối, rồi dùng thử một lượt chỉ bằng bàn phím.
4. Thử những trường hợp hay bị quên: tìm kiếm không có kết quả, giá trị bị server từ chối, server ngừng hoạt động, và bấm nút lưu hai lần liên tiếp.
5. Đọc lại các thay đổi, xem agent có dùng thêm một thư viện component thứ hai, chép markup thay vì dùng component, đặt màu cố định thay cho token, hoặc cài một package iSPA Element khác số phiên bản hay không.
6. Tự kiểm tra phía server. Ẩn một button không bảo vệ được dữ liệu, nên mỗi yêu cầu gửi lên đều phải được kiểm tra đăng nhập và kiểm tra giá trị.
