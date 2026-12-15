---
title: Lớp expressive
description: Bật chuyển động và chiều sâu phong phú hơn bằng data-motion và data-look, trong Vue và Blade.
---

Mặc định các component điềm tĩnh: transition ngắn và bề mặt phẳng, phù hợp với trang quản trị nhiều dữ liệu. Lớp expressive thêm chuyển động và chiều sâu được cân nhắc lên trên đó. Đây là tùy chọn bật thêm, dùng cùng một công tắc trong Vue và Blade, và khi tắt công tắc, mọi component render đúng như trước.

## Hai công tắc

| Thuộc tính | Giá trị | Bật phần nào |
| --- | --- | --- |
| `data-motion` | `expressive` | Phần chuyển động: thời lượng dài hơn, đường cong spring cho thao tác chọn, và animation khi nhấn, xuất hiện, biến mất. |
| `data-look` | `expressive` | Phần chiều sâu: panel kính mờ, bóng đổ mềm, nâng lên khi di chuột. |

Đặt chúng trên `<html>`, hoặc trên bất kỳ phần tử cha nào để giới hạn lớp này trong một khu vực:

```html
<html data-motion="expressive" data-look="expressive">
```

Hai công tắc độc lập với nhau. Bạn có thể lấy chuyển động và bỏ chiều sâu, hoặc ngược lại. Khi không có các thuộc tính này, `:root` mang giá trị điềm tĩnh và không có class bổ sung nào được áp dụng.

## Những gì thay đổi

| Component | Chuyển động | Chiều sâu |
| --- | --- | --- |
| button | Nhấn xuống `scale-[.97]` trong 120ms, nâng lên 1px khi di chuột. | Bóng đổ mềm trên các variant đặc, đậm hơn khi di chuột. |
| input, textarea | Vòng focus nở dần ra. | Bóng đổ trong khi focus. |
| select, dropdown, popover, tooltip | Panel trượt 4px và phóng to từ điểm neo. | Panel kính mờ, bóng đổ lớn hơn. |
| modal, drawer | Modal phóng to và hiện dần theo kiểu spring; drawer trượt vào. | Bóng đổ của panel. |
| tabs, segmented | Chỉ báo đang chọn trượt giữa các tab. | |
| switch, checkbox, radio | Núm theo kiểu spring, dấu tích được vẽ dần. | |
| table | Đổi màu hàng khi di chuột, caret sắp xếp xoay, hàng skeleton khi đang tải. | |
| notification, toast, confirm | Trượt vào từ mép theo kiểu spring. | Card kính mờ. |
| card, stat tile, empty | Nâng lên khi di chuột; số đếm tăng dần một lần khi xuất hiện. | Bóng đổ mềm. |

Component nào phản ứng với lớp này sẽ mô tả điều đó trong mục Expressive của phần hướng dẫn trên trang component.

## Các quy tắc mà lớp này giữ

- **Không có gì chậm với thao tác thường xuyên.** Không animation nào quá 300ms với những thứ người vận hành kích hoạt nhiều lần, như menu, select, hàng của table và tab.
- **Chỉ dùng thuộc tính nhẹ.** Chỉ `opacity`, `translate`, `scale` và `rotate` được animate, không bao giờ `width`, `height`, `top` hay `left`, để lớp này không làm chậm độ phản hồi tương tác hay gây dịch chuyển bố cục.
- **Giảm chuyển động luôn được ưu tiên.** Với `prefers-reduced-motion: reduce`, mọi thời lượng bị ép về 0. Xem [Khả năng truy cập và chuyển động](/guides/accessibility).
- **Tắt nghĩa là không đổi.** Mọi class thêm cho lớp này đều nằm sau một variant chỉ áp dụng khi công tắc của nó bật. Một bài test parity trong dự án kiểm tra rằng không có gì rò ra ngoài.

## Dùng thử

Mọi ví dụ trên các trang component đều có nút bật Expressive phía trên phần xem trước. Nút này tải lại ví dụ với `motion=expressive&look=expressive`, để bạn so sánh hai preset trên cùng một markup.

## Token

Phần chiều sâu dùng các token sau: `--shadow-soft`, `--shadow-lift`, `--color-glass`, `--color-glass-line`, `--color-shade`, `--color-shade-strong`. Phần chuyển động dùng các token thời lượng và `--ease-selection`, được preset expressive ánh xạ sang đường cong spring. Hãy ghi đè chúng trong `@theme` của bạn để tinh chỉnh lớp này cho từng site.
