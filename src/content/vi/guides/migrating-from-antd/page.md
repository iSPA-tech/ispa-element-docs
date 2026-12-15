---
title: Chuyển từ Ant Design Vue
description: Chuyển một ứng dụng Vue 3 từ Ant Design Vue sang iSPA Element bằng codemod và phần ánh xạ replaces trong mỗi contract.
---

iSPA Element được xây dựng để thay thế Ant Design Vue trong trang quản trị iSPA, từng component một. Việc chuyển đổi dựa trên dữ liệu: mỗi contract có một khối `replaces` ánh xạ thẻ, props, event, slot và giá trị của Ant Design Vue sang component của element. Codemod đọc khối này, nên nó nhận biết một component ngay khi contract của component đó có.

## 1. Thống kê những gì bạn đang dùng

Chạy công cụ inventory trên mã nguồn của bạn. Với mỗi thẻ Ant Design Vue, nó báo số lần dùng, số file có dùng, và các thuộc tính, event, slot xuất hiện.

```bash
npx @ispa-tech/element-codemod inventory src 'modules/*/admin/**/*.vue' --tag a-tag,a-switch --out inventory.json
```

So sánh kết quả với mục **Thay thế ant-design-vue** trên trang của từng component. Bất cứ thứ gì trang liệt kê là không được hỗ trợ đều cần được quyết định trước khi bạn viết lại.

## 2. Viết lại

Bắt đầu bằng một lần chạy thử (dry run) trên vài thẻ:

```bash
npx @ispa-tech/element-codemod rewrite src --only a-tag,message --dry-run
```

Sau đó ghi các thay đổi và giữ một báo cáo về những gì còn lại cho người xử lý:

```bash
npx @ispa-tech/element-codemod rewrite src --only a-tag,message --report left.json
```

Codemod làm những việc sau:

- Một phần tử Ant Design Vue mà contract có nêu tên sẽ trở thành component của element. Thẻ, props, event và slot được đổi tên theo contract. `<ATag>` và các thẻ tự đóng cũng được xử lý.
- Chỉ những tên được viết lại mới thay đổi. Mọi thứ khác trong file giữ nguyên định dạng.
- Một cách dùng mà contract không ánh xạ, chẳng hạn một prop không biết, một prop `unsupported`, một `v-bind` dạng object hoặc một tên động, sẽ hoàn toàn không được viết lại. Cả phần tử được giữ nguyên và xuất hiện trong báo cáo dưới dạng `{ file, line, tag, reason }`, để người xử lý sửa.
- `message`, `notification` và `Modal` (khi chỉ dùng cho `Modal.confirm`) được chuyển từ import `ant-design-vue` sang `@ispa-tech/element-vue`. Các chỗ gọi không đổi, vì chữ ký giống nhau.

## 3. Đọc phần ánh xạ trên trang component

Mỗi trang component có một mục **Thay thế ant-design-vue** với phần ánh xạ chính xác. Với button, mục này cho thấy, trong số các mục khác:

| Ant Design Vue | iSPA Element |
| --- | --- |
| `a-button` | `i-button` |
| prop `type` | prop `variant` |
| prop `htmlType` | prop `nativeType` |
| `type="primary"` | `variant="primary"` |
| `size="small"` | `size="xs"` |
| `size="large"` | `size="lg"` |

Một số ánh xạ thêm một prop để giữ nguyên diện mạo. Với button, một button không có size sẽ được thêm `size="base"`, vì size mặc định của `i-button` nhỏ hơn mặc định của Ant Design Vue. Trang liệt kê những điều này dưới mục "Codemod thêm".

## 4. Theme và kiểm tra

- Cài các token và dòng source của Tailwind theo [Bắt đầu với Vue](/getting-started/vue).
- Khi một phần ứng dụng vẫn còn dùng Ant Design Vue, hãy giữ các giá trị theme của nó đồng bộ với token element của bạn, để cả hai thư viện hiển thị cùng một bảng màu trong suốt quá trình chuyển.
- Làm theo từng đợt. Viết lại một nhóm thẻ, so sánh ảnh chụp màn hình, rồi tiếp tục.

## Các component có cùng hình dạng API

Một số component cố ý giữ nguyên API của Ant Design Vue. Chẳng hạn table nhận columns và dữ liệu theo dạng của ant-design-vue 4.2.6, nên hầu hết các lần viết lại chỉ đổi tên thẻ. Trang component nói rõ điều này ở đầu phần hướng dẫn của nó.
