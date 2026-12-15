---
title: Lớp expressive
description: Bật thêm chuyển động và chiều sâu bằng data-motion và data-look, trong Vue và Blade.
---

Mặc định, các component tĩnh: transition ngắn và bề mặt phẳng, hợp với trang quản trị nhiều dữ liệu. Lớp expressive thêm chuyển động và chiều sâu được cân nhắc kỹ lên trên mức đó. Đây là tùy chọn bạn tự bật. Cùng một công tắc dùng được trong Vue và Blade. Khi tắt công tắc, mọi component render đúng như trước.

## Hai công tắc

| Thuộc tính | Giá trị | Bật phần nào |
| --- | --- | --- |
| `data-motion` | `expressive` | Phần chuyển động: thời lượng dài hơn, đường cong spring cho thao tác chọn, và animation khi nhấn, xuất hiện, biến mất. |
| `data-look` | `expressive` | Phần chiều sâu: panel kính mờ, bóng đổ mềm, và hiệu ứng nâng lên khi di chuột. |

Đặt chúng trên `<html>`, hoặc trên phần tử cha bất kỳ để giới hạn lớp này trong một khu vực:

```html
<html data-motion="expressive" data-look="expressive">
```

Hai công tắc hoạt động độc lập. Bạn có thể giữ chuyển động và bỏ chiều sâu, hoặc ngược lại. Khi không có hai thuộc tính này, `:root` dùng giá trị tĩnh (calm) và không có class bổ sung nào được áp dụng.

## Những gì thay đổi

| Component | Chuyển động | Chiều sâu |
| --- | --- | --- |
| button | Nhấn xuống `scale-[.97]` trong 120ms. Di chuột thì nâng lên 1px. | Bóng đổ mềm trên các variant đặc, đậm hơn khi di chuột. |
| input, textarea | Vòng focus nở dần ra. | Bóng tối bên trong khi focus. |
| select, dropdown, popover, tooltip | Panel trượt 4px và phóng to từ điểm neo. | Panel kính mờ, bóng đổ lớn hơn. |
| modal, drawer | Modal phóng to và hiện dần theo kiểu spring. Drawer trượt vào. | Bóng đổ của panel. |
| tabs, segmented | Chỉ báo đang chọn trượt giữa các tab. | |
| switch, checkbox, radio | Núm trượt theo kiểu spring. Dấu tích được vẽ dần ra. | |
| table | Hàng đổi màu nhạt khi di chuột. Mũi tên sắp xếp xoay. Hàng skeleton hiện khi đang tải. | |
| notification, toast, confirm | Trượt vào từ mép màn hình theo kiểu spring. | Card kính mờ. |
| card, stat tile, empty | Nâng lên khi di chuột. Số đếm tăng dần một lần khi xuất hiện. | Bóng đổ mềm. |

Component nào phản ứng với lớp này sẽ mô tả điều đó trong mục Expressive của hướng dẫn, trên trang component.

## Các quy tắc mà lớp này giữ

- **Không có gì chậm ở thao tác thường gặp.** Không animation nào dài quá 300ms với những thứ người vận hành kích hoạt nhiều lần, như menu, select, hàng của table và tab.
- **Chỉ dùng thuộc tính nhẹ.** Chỉ `opacity`, `translate`, `scale` và `rotate` được animate. Không bao giờ animate `width`, `height`, `top` hay `left`. Nhờ vậy lớp này không làm chậm phản hồi khi tương tác và không gây dịch chuyển bố cục.
- **Giảm chuyển động luôn được ưu tiên.** Với `prefers-reduced-motion: reduce`, mọi thời lượng bị ép về 0. Xem [Khả năng truy cập và chuyển động](/guides/accessibility).
- **Tắt nghĩa là không thay đổi gì.** Mọi class thêm cho lớp này đều nằm sau một variant, chỉ áp dụng khi công tắc tương ứng bật. Một bài test parity trong dự án kiểm tra rằng không có gì rò ra ngoài.

## Dùng thử

Mọi ví dụ trên trang component đều có nút bật Expressive ở phía trên phần xem trước. Nút này tải lại ví dụ với `motion=expressive&look=expressive`. Nhờ vậy bạn so sánh được hai preset trên cùng một markup.

## Token

Phần chiều sâu dùng các token sau: `--shadow-soft`, `--shadow-lift`, `--color-glass`, `--color-glass-line`, `--color-shade`, `--color-shade-strong`. Phần chuyển động dùng các token thời lượng và `--ease-selection`. Preset expressive ánh xạ `--ease-selection` sang đường cong spring. Muốn tinh chỉnh lớp này cho từng site, hãy ghi đè các token trong `@theme` của bạn.
