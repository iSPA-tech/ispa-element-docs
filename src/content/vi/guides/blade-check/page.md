---
title: Kiểm tra view Blade trong quá trình phát triển
description: Dùng lệnh check của agent skill để tìm component, prop và slot không tồn tại của iSPA Element trong view Blade. Đây là bước không bắt buộc.
---

Laravel không kiểm tra các thuộc tính truyền vào component Blade. Khi bạn viết sai tên một prop, component coi đó là thuộc tính thông thường và ghi ra phần tử gốc, còn trang thì không báo lỗi gì. Để tìm những chỗ như vậy, agent skill của iSPA Element có lệnh `check`, đối chiếu view của bạn với registry của các component. Bạn có thể tự chạy lệnh này mà không cần AI Agent.

Bước kiểm tra này không bắt buộc. Lệnh chỉ đọc file nên không thay đổi gì trong dự án, và cũng không liên quan đến ứng dụng khi chạy.

## Chuẩn bị dự án

Bạn cần Node 20 trở lên và hai thứ sau trong dự án:

1. Package `@ispa-tech/element-contracts`, cài dưới dạng development dependency. Số phiên bản phải trùng khớp với `ispa-tech/element-blade` trong `composer.lock`, bỏ chữ `v` ở đầu nếu có:

   ```bash
   npm install --save-dev --save-exact @ispa-tech/element-contracts@<version>
   ```

2. Thư mục skill, trong đó có script kiểm tra. Trang [Sử dụng iSPA Element với AI Agent](/guides/ai-agents) hướng dẫn cách chép thư mục này vào `.claude/skills/ispa-element` hoặc `.agents/skills/ispa-element`.

## Chạy lệnh kiểm tra

Tại thư mục gốc của dự án, chạy lệnh kèm theo các file cần đọc:

```bash
node .claude/skills/ispa-element/scripts/element-lookup.mjs check resources/views/products/index.blade.php --root .
```

Lệnh nhận đường dẫn của file chứ không nhận thư mục. Nếu muốn kiểm tra toàn bộ view, bạn chạy:

```bash
find resources/views -name '*.blade.php' -exec node .claude/skills/ispa-element/scripts/element-lookup.mjs check --root . {} +
```

Nếu bạn cài skill cho Codex, hãy dùng đường dẫn `.agents/skills/…`.

## Đọc kết quả

| Mức | Ý nghĩa | Ví dụ |
| --- | --- | --- |
| `ERROR` | Registry cho thấy tên này không tồn tại. | Prop không tồn tại nên chỉ được ghi ra phần tử gốc, hoặc slot không tồn tại |
| `WARN` | Tên này có tồn tại nhưng nhiều khả năng không hoạt động như bạn mong đợi. | Lắng nghe `ok` thay cho `ispa-ok` |
| `UNKNOWN` | Lệnh chưa có căn cứ để kết luận tên này đúng hay sai. | `<x-ispa::selct>`, một tên không có trong registry, hoặc event gốc như `x-on:click` |

Lệnh kết thúc với mã thoát 1 khi có `ERROR`, và mã thoát 2 khi không chạy được, ví dụ do file không tồn tại. Nếu chạy qua `find` như trên, mọi trường hợp có vấn đề đều cho mã thoát khác 0. Bạn cũng nên đọc các dòng `UNKNOWN`, vì tên component viết sai nằm trong nhóm này.

Các dòng bắt đầu bằng `project` nói về phần thiết lập, ví dụ không tìm thấy style hoặc plugin Alpine trong mã nguồn.

## Những phần không được kiểm tra

- Lệnh chỉ đọc nội dung của view chứ không thực thi view, nên các thuộc tính được tạo khi ứng dụng chạy, ví dụ `:attributes="$attributes->merge(…)"`, được báo ở mức `UNKNOWN`.
- Lệnh không kiểm tra kiểu và giá trị của prop.
- Các đoạn chú thích Blade bị bỏ qua.
- Lệnh chỉ biết các component của iSPA Element, không biết component riêng của ứng dụng.

Sau khi kiểm tra, bạn vẫn nên mở trang trên trình duyệt và xem thử ở chiều rộng của điện thoại.

## Đưa vào pipeline

Bạn có thể thêm chính lệnh này vào pipeline, vì mã thoát đã cho biết có lỗi hay không. Trước đó, hãy chạy thử trên toàn bộ dự án và sửa các lỗi được báo. Mỗi khi nâng cấp `ispa-tech/element-blade`, bạn cũng phải nâng `@ispa-tech/element-contracts` lên cùng số phiên bản, nếu không lệnh sẽ đối chiếu view với một phiên bản khác.
