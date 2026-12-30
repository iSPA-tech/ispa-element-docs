---
title: Kiểm tra view Blade trong quá trình phát triển
description: Tìm component, prop và slot không tồn tại của iSPA Element trong view Blade bằng lệnh check của agent skill. Đây là bước không bắt buộc.
---

Laravel không kiểm tra các thuộc tính truyền vào component Blade. Khi tên prop bị viết sai, component xem đó là một thuộc tính thông thường và ghi ra phần tử gốc, còn trang không hiển thị lỗi nào. Agent skill của iSPA Element có lệnh `check` để đối chiếu view của bạn với registry của các component. Bạn có thể tự chạy lệnh này mà không cần AI Agent.

Bước kiểm tra này không bắt buộc. Lệnh chỉ đọc file, không thay đổi dự án và không tham gia vào ứng dụng khi chạy.

## Chuẩn bị dự án

Bạn cần Node 20 trở lên và hai thành phần sau trong dự án:

1. Package `@ispa-tech/element-contracts`, cài dưới dạng development dependency, đúng cùng số phiên bản với `ispa-tech/element-blade` trong `composer.lock`, bỏ chữ `v` ở đầu nếu có:

   ```bash
   npm install --save-dev --save-exact @ispa-tech/element-contracts@<version>
   ```

2. Thư mục skill có chứa script. Cách sao chép thư mục này vào `.claude/skills/ispa-element` hoặc `.agents/skills/ispa-element` được trình bày trong trang [Sử dụng iSPA Element với AI Agent](/guides/ai-agents).

## Chạy lệnh kiểm tra

Tại thư mục gốc của dự án, chạy lệnh kèm theo các file cần đọc:

```bash
node .claude/skills/ispa-element/scripts/element-lookup.mjs check resources/views/products/index.blade.php --root .
```

Lệnh nhận đường dẫn file và không nhận thư mục. Để kiểm tra toàn bộ view:

```bash
find resources/views -name '*.blade.php' -exec node .claude/skills/ispa-element/scripts/element-lookup.mjs check --root . {} +
```

Nếu bạn cài skill cho Codex, hãy dùng đường dẫn `.agents/skills/…`.

## Đọc kết quả

| Mức | Ý nghĩa | Ví dụ |
| --- | --- | --- |
| `ERROR` | Registry cho thấy tên này không tồn tại. | Prop không tồn tại, chỉ được ghi ra phần tử gốc, hoặc slot không tồn tại |
| `WARN` | Tên này tồn tại nhưng nhiều khả năng không hoạt động như bạn mong đợi. | Lắng nghe `ok` thay cho `ispa-ok` |
| `UNKNOWN` | Lệnh chưa có căn cứ để kết luận tên này đúng hay sai. | `<x-ispa::selct>`, một tên không có trong registry, hoặc event gốc như `x-on:click` |

Lệnh kết thúc với mã thoát 1 khi có `ERROR` và mã thoát 2 khi không chạy được, ví dụ do file không tồn tại. Khi chạy qua `find` như trên, mọi trường hợp có lỗi đều cho mã thoát khác 0. Bạn cũng nên đọc các dòng `UNKNOWN`, vì tên component viết sai nằm trong nhóm này.

Các dòng bắt đầu bằng `project` nói về phần thiết lập, ví dụ không tìm thấy style hoặc plugin Alpine trong mã nguồn.

## Những phần không được kiểm tra

- Lệnh đọc nội dung của view và không thực thi view. Các thuộc tính được tạo khi ứng dụng chạy, ví dụ `:attributes="$attributes->merge(…)"`, được báo ở mức `UNKNOWN`.
- Lệnh không kiểm tra kiểu hoặc giá trị của prop.
- Các đoạn chú thích Blade được bỏ qua.
- Lệnh chỉ nhận biết component của iSPA Element, không nhận biết component riêng của ứng dụng.

Sau khi kiểm tra, bạn vẫn nên mở trang trên trình duyệt và xem thử ở chiều rộng của điện thoại.

## Đưa vào pipeline

Bạn có thể thêm chính lệnh này vào pipeline, vì mã thoát cho biết có lỗi hay không. Trước đó, hãy chạy thử trên toàn bộ dự án và sửa các lỗi được báo. Khi nâng cấp `ispa-tech/element-blade`, bạn cần nâng `@ispa-tech/element-contracts` lên cùng số phiên bản, nếu không lệnh sẽ đối chiếu view với một phiên bản khác.
