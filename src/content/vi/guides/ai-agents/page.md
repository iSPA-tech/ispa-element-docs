---
title: Sử dụng iSPA Element với AI Agent
description: Cách cài agent skill của iSPA Element, hoặc cung cấp dữ liệu dạng máy đọc được cho agent, để agent tra cứu API của đúng phiên bản mà dự án đang dùng.
---

Khi sử dụng Claude Code, Codex hoặc một AI Agent để xây dựng giao diện, bạn có thể cho agent tra cứu trực tiếp API của iSPA Element theo framework và phiên bản đang sử dụng. Nhờ đó, agent có cơ sở để lựa chọn component, props, events và cách tích hợp. Mọi file dành cho agent đều viết bằng tiếng Anh.

## Cách nhanh nhất

1. **Bắt đầu từ một [starter kit](/starters)** nếu đây là dự án mới. Mỗi starter kit có một file `AGENTS.md` ghi các lệnh, cấu trúc và nơi tra tên của component. Starter kit cho Vue và React có sẵn package contracts, nên agent tra cứu được component mà không cần mạng. Claude Code đọc `CLAUDE.md`; hãy tạo file này với một dòng `@AGENTS.md`.
2. **Trong dự án có sẵn,** hãy cài package contracts và skill theo hướng dẫn bên dưới.
3. **Mỗi lần chỉ yêu cầu một màn hình,** rồi [kiểm tra kết quả](#kiem-tra-ma-do-agent-viet).

| Agent dùng | Phù hợp khi |
| --- | --- |
| Skill kèm script `element-lookup` | Agent của bạn hỗ trợ skill; đây là lựa chọn tốt nhất. Script biết phiên bản đã cài, tìm component theo nhu cầu, in ra API và kiểm tra các file |
| Registry trong `@ispa-tech/element-contracts` | Agent không có skill. Tên của mọi component nằm trong các file JSON ở `node_modules` |
| `llms.txt` trên trang tài liệu này | Agent không đọc được dự án, chẳng hạn một cửa sổ chat trên trình duyệt. File này mô tả bản phát hành mới nhất, không phải bản bạn đã cài |

## Cài package contracts

Package `@ispa-tech/element-contracts` chứa contract và registry của các component. Khi có package này, agent đọc được dữ liệu ngay trên máy, không cần mạng, và đúng với phiên bản mà dự án đã cài. Bạn cài package dưới dạng development dependency, đúng cùng số phiên bản với các package adapter như `@ispa-tech/element-vue` hoặc `@ispa-tech/element-react`. Thay `<version>` bằng số phiên bản đó:

```bash
npm install --save-dev --save-exact @ispa-tech/element-contracts@<version>
```

Dự án Blade cũng cài package này bằng npm. Số phiên bản là số của `ispa-tech/element-blade` trong `composer.lock`, bỏ chữ `v` ở đầu nếu có.

{% registry-reference /%}

## Cài plugin cho Claude Code

Skill và plugin cùng có tên `ispa-element`, nằm trong thư mục `agent-skills/` của [repository thư viện](https://github.com/iSPA-tech/ispa-element). Số phiên bản của plugin trùng với số phiên bản của thư viện. Skill hướng dẫn agent xác định adapter đã cài cùng số phiên bản, tra cứu từng component trước khi viết mã và kiểm tra lại các file sau khi viết. Skill thực hiện các việc này bằng một script chỉ đọc file và cần Node 20 trở lên. Agent có thể hỏi bạn cho phép trước khi chạy script.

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

Nếu chỉ muốn dùng skill trong một dự án, trước hết hãy tải các thư mục skill từ repository về:

```bash
git clone --depth 1 --filter=blob:none --sparse https://github.com/iSPA-tech/ispa-element.git /tmp/ispa-element
git -C /tmp/ispa-element sparse-checkout set agent-skills/claude/ispa-element/skills/ispa-element agent-skills/codex/ispa-element/skills/ispa-element
```

Sau đó, tại thư mục gốc của dự án, sao chép thư mục dành cho Claude Code:

```bash
mkdir -p .claude/skills
cp -R /tmp/ispa-element/agent-skills/claude/ispa-element/skills/ispa-element .claude/skills/
```

## Cài skill cho Codex

Tải các thư mục skill về, nếu bạn chưa thực hiện bước này:

```bash
git clone --depth 1 --filter=blob:none --sparse https://github.com/iSPA-tech/ispa-element.git /tmp/ispa-element
git -C /tmp/ispa-element sparse-checkout set agent-skills/claude/ispa-element/skills/ispa-element agent-skills/codex/ispa-element/skills/ispa-element
```

Sau đó, tại thư mục gốc của dự án, sao chép thư mục dành cho Codex:

```bash
mkdir -p .agents/skills
cp -R /tmp/ispa-element/agent-skills/codex/ispa-element/skills/ispa-element .agents/skills/
```

Tiếp theo, hãy thêm một đoạn ngắn vào `AGENTS.md`, vì Codex có thể không biết khi nào cần dùng skill. Xem trang [Hướng dẫn Codex khi nào cần dùng skill](/guides/codex-agents-md).

Bản sao chép không tự cập nhật. Để cập nhật, bạn xóa thư mục cũ và thư mục `/tmp/ispa-element`, tải lại repository rồi sao chép thư mục mới. Để gỡ skill, bạn chỉ cần xóa thư mục. Số phiên bản của bản sao được ghi ở đầu file `SKILL.md`.

## Tự chạy lệnh tra cứu

Bạn cũng có thể tự dùng script của skill. Tại thư mục gốc của dự án, sau khi skill đã được chép vào `.claude/skills` như ở trên:

```bash
LOOKUP=.claude/skills/ispa-element/scripts/element-lookup.mjs
node $LOOKUP adapters                            # the installed packages, and whether the contracts have the same number
node $LOOKUP find "choose a date range"          # the components for a need
node $LOOKUP show pagination                     # import line, props, events and slots in your framework
node $LOOKUP pattern "server pagination"         # tested source for a behaviour that many screens have
node $LOOKUP check src/App.vue                   # names and values that the installed version does not have
```

Các lệnh lần lượt in ra: các package đã cài và package contracts có cùng số phiên bản hay không; những component phù hợp với một nhu cầu; dòng import, props, event và slot theo framework của bạn; mã nguồn đã được kiểm thử cho một hành vi mà nhiều màn hình cần; những tên và giá trị không có trong phiên bản đã cài.

Với Codex, thư mục là `.agents/skills`. Trong dự án có nhiều framework, hãy thêm `--adapter vue`, `react` hoặc `blade`.

## Dùng dữ liệu mà không cần skill

Bạn cũng có thể cho agent dùng dữ liệu bằng cách thêm vài dòng vào file chỉ dẫn của dự án (`AGENTS.md` hoặc `CLAUDE.md`):

```text
This project uses iSPA Element. Before you write code with it, find the installed version and read the names for that version:
1. If @ispa-tech/element-contracts is installed, read node_modules/@ispa-tech/element-contracts/registry/catalog.json first, then only registry/<adapter>/<component>.json for each component you use.
2. Otherwise read https://element.ispa.tech/llms.txt, which names the version it describes, and then the reference of each component for our platform.
Do not invent props, events or slots. If you cannot find a name, say so.
```

Trong package, agent đọc `registry/catalog.json` trước, sau đó chỉ đọc file chi tiết của những component cần dùng.

Trang tài liệu này cũng cung cấp cùng dữ liệu đó. `/llms.txt` được viết theo [định dạng llms.txt](https://llmstxt.org), gồm một đoạn giới thiệu ngắn về thư viện và một danh sách liên kết.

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

## Cách đặt yêu cầu

Một yêu cầu tốt nêu năm điều: trang hoặc file cần làm, framework, dữ liệu đến từ đâu, bạn cần những trạng thái nào, và agent phải tự kiểm tra kết quả ra sao. Hãy đề nghị agent báo lại những điểm chưa xác minh được.

> Thêm trang "Nhà cung cấp" vào ứng dụng này, tương tự trang thành viên. API là `GET /api/suppliers?search=&page=`, trả về `{ "rows": [], "total": 0 }`, cùng với `POST`, `PUT` và `DELETE`, trả về status 422 khi có trường bị từ chối. Hiện đủ các trạng thái đang tải, trống và lỗi. Tra cứu từng component theo phiên bản đã cài trước khi dùng. Sau đó chạy build và các bài test trên trình duyệt, mở trang ở chiều rộng 390 px, và cho tôi biết những gì bạn chưa kiểm tra được.

Các yêu cầu ngắn hơn cho từng việc riêng:

- "Dựng trang danh sách sản phẩm bằng Vue với iSPA Element, gồm bảng, bộ lọc và phân trang. Trước khi viết mã, hãy tra API của từng component theo phiên bản đã cài."
- "Chuyển form Vue này sang React. Trước tiên, hãy liệt kê tên tương ứng bên React của từng prop và event, đồng thời nêu rõ tên nào không ánh xạ được và phần nào React chưa có."
- "Kiểm tra `src/pages/ProductList.vue` xem có prop, event hoặc slot nào của iSPA Element không tồn tại trong phiên bản đã cài. Liệt kê riêng những tên bạn không xác minh được."
- "Thêm bước xác nhận trước khi xóa vào trang danh sách Blade này. Chỉ dùng những tên có trong phiên bản đã cài; nếu thiếu phần nào thì báo lại, không tự đặt ra."

## Giới hạn hiện tại của dữ liệu

- Registry có dữ liệu cho sáu adapter web: Vue, Blade, React, Svelte, Astro và HTML thuần. React Native, Flutter và Mendix chưa có.
- Trường `example` có thể là `null`. Mã ví dụ chỉ được đưa vào khi có test trong package chạy đoạn mã đó.
- Những tên có trạng thái `extracted`, `partial` hoặc `unknown` chưa được đối chiếu với nguồn thứ hai.
- Các handler DOM gốc, chẳng hạn `onclick` của Svelte, được liệt kê trong `api.native_handlers`, không nằm trong `api.events`.
- Bảng ánh xạ tên giữa các adapter mới có cho 53 component: action bar, alert, auto-complete, avatar, back to top, badge, breadcrumb, button, card, checkbox, checkbox group, chip group, collapse, date picker, descriptions, drawer, dropdown, empty, form, form item, input, input number, menu, menu item, modal, pagination, popconfirm, popover, progress, radio, radio group, range picker, rate, result, segmented, select, skeleton, slider, spin, stat strip, stat tile, steps, switch, table, tabs, tag, textarea, time picker, time range picker, timeline, tooltip, tree và upload.
- Các trường của cột và những object tùy chọn lồng nhau khác chưa được liệt kê.
- Lệnh `check` của skill chỉ báo ERROR khi có bằng chứng, còn lại báo UNKNOWN. Vì vậy, lệnh này có thể bỏ sót một số tên sai.

## Khi registry và adapter khác phiên bản

Script tra cứu của skill sẽ cảnh báo khi adapter đã cài và package contracts khác số phiên bản. Với Vue, Blade, React, Svelte và Astro, khi đó lệnh `show` in khai báo của adapter đã cài thay cho dữ liệu trong registry. Để khắc phục, bạn cài `@ispa-tech/element-contracts` đúng số phiên bản của adapter:

```bash
npm install --save-dev --save-exact @ispa-tech/element-contracts@<version>
```

Agent làm việc không có skill sẽ không nhận được cảnh báo này, vì vậy bạn nên so sánh hai số phiên bản mỗi khi nâng cấp adapter.

## Kiểm tra mã do agent viết

Với dự án TypeScript, chẳng hạn dự án React, bước kiểm tra kiểu có thể phát hiện nhiều tên không tồn tại. Tuy nhiên, bước này không phát hiện được hết: template Vue có thể chấp nhận một thuộc tính lạ mà không báo lỗi, còn view Blade và HTML thuần thì không được kiểm tra kiểu. Hai trang [Kiểm tra tên prop trong template Vue](/guides/vue-type-check) và [Kiểm tra view Blade trong quá trình phát triển](/guides/blade-check) giúp bạn thu hẹp các khoảng trống này.

Agent có thể viết ra một trang trông như đã hoàn chỉnh nhưng thực tế chưa. Trước khi chấp nhận, hãy đi qua danh sách này:

1. Chạy build và các bài test của dự án.
2. Chạy lệnh `check` của script trên những file đã đổi, xem [Tự chạy lệnh tra cứu](#tu-chay-lenh-tra-cuu). ERROR là một tên hoặc giá trị không có trong phiên bản của bạn.
3. Mở trang, cả ở chiều rộng 390 px và ở giao diện tối, rồi thao tác một lượt chỉ bằng bàn phím.
4. Thử những trường hợp thường bị quên: tìm kiếm không có kết quả, giá trị bị server từ chối, server đã dừng, và bấm nút lưu hai lần liên tiếp.
5. Đọc lại các thay đổi. Hãy tìm xem có thư viện component thứ hai, markup sao chép thay cho component, màu cố định thay cho token, hoặc một package iSPA Element khác số phiên bản hay không.
6. Tự kiểm tra phía server. Ẩn một button không bảo vệ được gì: mỗi yêu cầu phải được kiểm tra riêng về đăng nhập và về giá trị.
