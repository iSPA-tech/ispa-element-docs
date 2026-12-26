---
title: Lớp expressive
description: Bật thêm chuyển động và chiều sâu bằng data-motion và data-look trên web, và bằng một tùy chọn trong React Native và Flutter.
---

Mặc định, các component tĩnh: transition ngắn và bề mặt phẳng, hợp với trang quản trị nhiều dữ liệu. Lớp expressive thêm chuyển động và chiều sâu được cân nhắc kỹ lên trên mức đó. Đây là tùy chọn bạn tự bật, và mọi package web dùng cùng một công tắc. [React Native và Flutter](#react-native-va-flutter) có phần chuyển động. Khi tắt công tắc, mọi component render đúng như trước.

## Hai công tắc

| Thuộc tính | Giá trị | Bật phần nào |
| --- | --- | --- |
| `data-motion` | `expressive` | Phần chuyển động: thời lượng dài hơn, đường cong spring cho thao tác chọn, và animation khi nhấn hoặc khi một phần tử xuất hiện. |
| `data-look` | `expressive` | Phần chiều sâu: panel kính mờ và bóng đổ mềm. |

Đặt chúng trên `<html>`, hoặc trên phần tử cha bất kỳ để giới hạn lớp này trong một khu vực:

```html
<html data-motion="expressive" data-look="expressive">
```

Khi đặt trên phần tử cha, có một giới hạn. Package Vue và React dựng các panel mở đè lên trang ở cuối `<body>`, nằm ngoài phần tử ấy, nên các panel này vẫn ở mức tĩnh.

Hai công tắc hoạt động độc lập. Bạn có thể giữ chuyển động và bỏ chiều sâu, hoặc ngược lại. Khi không có hai thuộc tính này, `:root` dùng giá trị tĩnh (calm) và không có class bổ sung nào được áp dụng.

## Những gì thay đổi

| Component | Chuyển động | Chiều sâu |
| --- | --- | --- |
| button | Nhấn xuống `scale-[.97]` trong 120ms. Di chuột thì nâng lên 1px. | Bóng đổ mềm trên các variant có nền màu, đậm hơn khi di chuột. |
| card | Nâng lên 2px khi di chuột. | Bóng đổ mềm và góc bo 12px. |
| input, textarea | Vòng focus nở dần ra. | |
| select, dropdown, popover, popconfirm, date picker | Panel hiện dần và phóng to từ điểm neo. | Panel kính mờ, bóng đổ lớn hơn. |
| tooltip | Hiện dần và phóng to từ điểm neo. | |
| modal, drawer | Modal hiện dần và phóng to theo kiểu spring. Drawer trượt vào từ cạnh màn hình. | |
| confirm | Hiện dần và phóng to theo kiểu spring. | Panel kính mờ. |
| notification, toast | Trượt vào trong 280ms. | Card kính mờ. |
| tabs | Một đường kẻ trượt đến dưới tab được chọn. | |
| segmented, switch, radio | Dấu của giá trị đang chọn di chuyển theo kiểu spring. | |
| checkbox | Dấu tích được vẽ dần ra. | |
| table | Màu nền của hàng đổi dần, mũi tên sắp xếp xoay. Trong Vue và Blade, các hàng skeleton thay cho vòng xoay khi tải. | |
| stat tile | Số đếm tăng dần một lần khi cuộn tới, trừ HTML và Astro. | |
| empty | Hiện dần và phóng to. | |

Panel và hộp thoại không có animation khi đóng mà biến mất ngay.

Trên đây là các component thường dùng. Component nào phản ứng với lớp này sẽ mô tả điều đó trong mục Lớp expressive của hướng dẫn, trên trang component.

## React Native và Flutter

Ứng dụng điện thoại có phần chuyển động của lớp này, không có panel kính mờ và bóng đổ. Chuyển động dài hơn, và thao tác chọn có hiệu ứng nảy. Bạn bật trong theme:

```tsx
<IspaProvider theme={{ expressive: true }}>
```

```dart
IspaTheme(
  light: IspaThemeData.light(motion: IspaMotion.expressive),
  dark: IspaThemeData.dark(motion: IspaMotion.expressive),
  child: child,
)
```

Phần còn lại của trang này nói về các package web.

## Các quy tắc mà lớp này giữ

- **Không có gì chậm ở thao tác thường gặp.** Không animation nào dài quá 300ms với những thứ người vận hành kích hoạt nhiều lần, như menu, select, hàng của table và tab.
- **Không làm xê dịch bố cục.** Chuyển động dùng `opacity`, `translate`, `scale` và `rotate`. Trường nhập, hàng của table và card còn có thể đổi dần màu hoặc bóng đổ. Lớp này không animate `width`, `height`, `top` hay `left`.
- **Giảm chuyển động luôn được ưu tiên.** Với `prefers-reduced-motion: reduce`, phần chuyển động không được áp dụng, và animation nào còn lại sẽ kết thúc ngay. Xem [Khả năng truy cập và chuyển động](/guides/accessibility).
- **Tắt nghĩa là không thay đổi gì.** Mọi class thêm cho lớp này đều nằm sau một variant, chỉ áp dụng khi công tắc tương ứng bật. Một bài test parity trong dự án kiểm tra rằng không có gì rò ra ngoài.

## Dùng thử

Trên trang component, ví dụ của các package web có nút bật Expressive ở phía trên phần xem trước. Nút này tải lại ví dụ với `motion=expressive&look=expressive`. Nhờ vậy bạn so sánh được hai preset trên cùng một markup.

## Token

| Token | Quy định điều gì |
| --- | --- |
| `--shadow-soft`, `--shadow-lift` | Bóng đổ của button và card, và bóng lớn hơn khi di chuột hoặc dưới một panel |
| `--color-glass`, `--color-glass-line` | Nền và viền của panel kính mờ |
| `--transition-duration-fast`, `--transition-duration-base`, `--transition-duration-slow` | Các thời lượng |
| `--ease-selection` | Đường cong của thao tác chọn. Lớp này đổi nó sang kiểu spring. |

Muốn tinh chỉnh lớp này cho từng site, hãy đặt màu của lớp kính mờ trên `:root`, và giá trị cho chế độ tối trên `.dark`. Khi lớp này bật, các thời lượng và đường cong có giá trị riêng, nên bạn cần đặt chúng trên chính thuộc tính đó, sau dòng import:

```css
:root {
  --color-glass: rgb(255 255 255 / 0.8);
}

.dark,
[data-theme="dark"] {
  --color-glass: rgb(30 41 59 / 0.8);
}

[data-motion="expressive"] {
  --transition-duration-base: 200ms;
}
```

Hai token bóng đổ chỉ đổi được trong dự án có Tailwind CSS, bằng `@theme`. CSS dựng sẵn chứa giá trị của chúng chứ không chứa tên token.
