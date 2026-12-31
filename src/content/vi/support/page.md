---
title: Tình trạng và hỗ trợ
description: Nhãn beta trên các component có ý nghĩa gì, bao lâu có một bản phát hành, ai bảo trì iSPA Element, và nơi đặt câu hỏi, báo lỗi hoặc báo lỗ hổng bảo mật.
---

Trang này cho biết thư viện đang ở giai đoạn nào và bạn liên hệ ở đâu khi cần hỗ trợ. Nội dung áp dụng cho phiên bản 2026.12.28.

## Nhãn beta có ý nghĩa gì

Hiện nay mọi component ở mọi package đều mang nhãn **beta**, chưa có component nào được xếp vào loại ổn định (stable).

- Component đã được phát hành, có tài liệu và được kiểm tra tự động sau mỗi lần sửa mã. Trang [Trình duyệt và giới hạn](/guides/browser-support) ghi rõ phần nào đã được kiểm tra và phần nào chưa ai thử.
- Tên prop, event và cách hoạt động vẫn có thể thay đổi giữa hai bản phát hành. Mọi thay đổi ảnh hưởng đến mã của bạn đều được ghi ở trang [Nâng cấp](/guides/upgrading).
- Lỗi được sửa trong bản phát hành kế tiếp. Các phiên bản cũ không được vá thêm.

Bạn vẫn có thể dùng thư viện cho sản phẩm thật, miễn là cài đúng một phiên bản cố định, đọc ghi chú trước khi nâng cấp và tự kiểm thử những trang quan trọng. Nếu dự án của bạn không chấp nhận được việc component đổi cách hoạt động trong vài tuần tới, hãy đợi đến khi component bỏ nhãn beta. Hiện chưa có mốc thời gian cho việc đó.

## Các bản phát hành

Thế hệ package hiện tại ra mắt ngày 14 tháng 12 năm 2026 và từ đó gần như ngày nào cũng có phiên bản mới. Bạn không cần nâng cấp mỗi lần có bản mới, chỉ nên nâng cấp khi cần một điều gì đó trong bản ấy.

Số phiên bản như `2026.12.28` gồm năm, tháng và số thứ tự. Số cuối đếm các bản phát hành trong tháng, không phải là ngày. Ngày phát hành có trên trang [Releases của GitHub](https://github.com/iSPA-tech/ispa-element/releases).

## Đọc khi không có mạng

Tài liệu của mỗi bản phát hành còn được đóng thành file ZIP, tải về tại [bản offline của 2026.12.28](https://github.com/iSPA-tech/ispa-element/releases/download/v2026.12.28/ispa-element-docs-2026.12.28.zip). Bạn giải nén rồi mở `index.html` bằng trình duyệt. Bản này có các trang tài liệu và phần tìm kiếm bằng ba ngôn ngữ. Còn ví dụ chạy trực tiếp, playground, hình ảnh và các ứng dụng thì chỉ có trên web.

Bạn được sao chép, chỉnh sửa và chia sẻ lại phần chữ của tài liệu theo giấy phép [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), miễn là ghi nguồn iSPA. Các đoạn mã ví dụ theo giấy phép MIT.

## Ai bảo trì thư viện

iSPA phát triển thư viện công khai trong tổ chức [iSPA-tech](https://github.com/iSPA-tech) trên GitHub. Đây là một dự án mã nguồn mở nhỏ. Thư viện miễn phí theo giấy phép MIT, không có bản trả phí và không giữ lại tính năng nào.

## Đặt câu hỏi, báo lỗi và góp ý

| Bạn muốn | Nơi gửi |
| --- | --- |
| Báo lỗi hoặc đề nghị một tính năng | [Tạo issue mới](https://github.com/iSPA-tech/ispa-element/issues/new/choose). Trong issue, hãy ghi rõ package, phiên bản và trình duyệt, kèm đoạn mã ngắn nhất gây ra lỗi |
| Hỏi cách làm một việc | [Discussions](https://github.com/iSPA-tech/ispa-element/discussions) |
| Báo chỗ sai trên trang tài liệu này | [Issue của trang tài liệu](https://github.com/iSPA-tech/ispa-element-docs/issues) |
| Báo lỗ hổng bảo mật | [Biểu mẫu riêng tư](https://github.com/iSPA-tech/ispa-element/security/advisories/new). Vui lòng không tạo issue công khai cho trường hợp này |
| Tự sửa mã nguồn | [Hướng dẫn đóng góp](https://github.com/iSPA-tech/ispa-element/blob/main/CONTRIBUTING.md) |

Người bảo trì đọc các báo cáo sớm nhất có thể. Dự án không cam kết thời gian trả lời và không có hợp đồng hỗ trợ.
