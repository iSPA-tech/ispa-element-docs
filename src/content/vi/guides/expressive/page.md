---
title: Lớp expressive
description: Cách bật thêm chuyển động và chiều sâu bằng data-motion và data-look trên web, hoặc bằng một tùy chọn trong React Native và Flutter.
---

Mặc định, component có giao diện khá tĩnh với transition ngắn và bề mặt phẳng, hợp với trang quản trị nhiều dữ liệu. Lớp expressive bổ sung chuyển động và chiều sâu có chừng mực lên trên nền đó. Bạn phải chủ động bật lớp này, và cách bật giống nhau ở mọi package web. [React Native và Flutter](#react-native-va-flutter) chỉ có phần chuyển động. Khi tắt đi, mọi component render đúng như trước.

## Hai công tắc

| Thuộc tính | Giá trị | Bật phần nào |
| --- | --- | --- |
| `data-motion` | `expressive` | Phần chuyển động: thời lượng dài hơn, đường cong spring khi chọn, và animation khi nhấn hoặc khi một phần tử xuất hiện. |
| `data-look` | `expressive` | Phần chiều sâu: panel kính mờ và bóng đổ mềm. |

Đặt hai thuộc tính này trên `<html>`, hoặc trên một phần tử cha bất kỳ nếu chỉ muốn áp dụng cho một khu vực:

```html
<html data-motion="expressive" data-look="expressive">
```

Cách đặt trên phần tử cha có một giới hạn. Package Vue và React render các panel mở đè lên trang ở cuối `<body>`, nằm ngoài phần tử ấy, nên các panel này vẫn giữ giao diện tĩnh.

Hai công tắc độc lập với nhau, nên bạn có thể bật chuyển động mà không bật chiều sâu, hoặc ngược lại. Khi không có hai thuộc tính này, `:root` dùng giá trị tĩnh (calm) và không có class bổ sung nào được áp dụng.

## Những gì thay đổi

| Component | Chuyển động | Chiều sâu |
| --- | --- | --- |
| button | Thu nhỏ còn `scale-[.97]` trong 120ms khi nhấn, nâng lên 1px khi di chuột. | Bóng đổ mềm trên các variant có nền màu, đậm hơn khi di chuột. |
| card | Nâng lên 2px khi di chuột. | Bóng đổ mềm và góc bo 12px. |
| input, textarea | Vòng focus nở dần ra. | |
| select, dropdown, popover, popconfirm, date picker | Panel hiện dần và phóng to từ điểm neo. | Panel kính mờ, bóng đổ lớn hơn. |
| tooltip | Hiện dần và phóng to từ điểm neo. | |
| modal | Hiện dần và phóng to theo kiểu spring. | |
| confirm | Hiện dần và phóng to theo kiểu spring. | Panel kính mờ. |
| notification, toast | Trượt vào trong 280ms. | Card kính mờ. |
| tabs | Một đường kẻ trượt đến dưới tab được chọn. | |
| segmented, switch, radio | Dấu của giá trị đang chọn di chuyển theo kiểu spring. | |
| checkbox | Dấu tích hiện ra theo từng nét vẽ. | |
| table | Màu nền của hàng đổi dần, mũi tên sắp xếp xoay. Trong Vue và Blade, các hàng skeleton thay cho vòng xoay khi tải. | |
| stat tile | Con số đếm tăng dần một lần khi cuộn tới, trừ HTML và Astro. | |
| empty | Hiện dần và phóng to. | |

Khi đóng, panel và hộp thoại biến mất ngay chứ không có animation.

Bảng trên chỉ gồm các component thường dùng nhất. Component nào có thay đổi theo lớp này thì trang của nó có mục Lớp expressive trong phần hướng dẫn.

## React Native và Flutter

Ứng dụng điện thoại chỉ có phần chuyển động của lớp này, không có panel kính mờ và bóng đổ. Khi bật, các chuyển động kéo dài hơn và thao tác chọn có hiệu ứng nảy. Bạn bật trong theme:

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

- **Không làm chậm thao tác thường gặp.** Với những thứ người vận hành kích hoạt nhiều lần, như menu, select, hàng của table và tab, không animation nào dài quá 300ms.
- **Không làm xê dịch bố cục.** Chuyển động chỉ dùng `opacity`, `translate`, `scale` và `rotate`. Ô nhập, hàng của table và card còn có thể đổi dần màu hoặc bóng đổ. Lớp này không animate `width`, `height`, `top` hay `left`.
- **Giảm chuyển động luôn được ưu tiên.** Với `prefers-reduced-motion: reduce`, phần chuyển động không được áp dụng, còn animation nào vẫn chạy thì kết thúc ngay. Xem [Khả năng truy cập và chuyển động](/guides/accessibility).
- **Khi tắt thì không có gì thay đổi.** Mọi class thêm cho lớp này đều nằm sau một variant và chỉ áp dụng khi công tắc tương ứng được bật. Trong dự án có một bài test parity để bảo đảm không có gì lọt ra ngoài.

## Dùng thử

Trên trang component, ví dụ của các package web có nút bật Expressive ở phía trên phần xem trước. Khi bấm, ví dụ được tải lại với `motion=expressive&look=expressive`, nhờ vậy bạn so sánh được hai preset trên cùng một markup.

## Token

| Token | Quy định điều gì |
| --- | --- |
| `--shadow-soft`, `--shadow-lift` | Bóng đổ của button và card, và bóng lớn hơn khi di chuột hoặc dưới một panel |
| `--color-glass`, `--color-glass-line` | Nền và viền của panel kính mờ |
| `--transition-duration-fast`, `--transition-duration-base`, `--transition-duration-slow` | Các thời lượng |
| `--ease-selection` | Đường cong của thao tác chọn. Lớp này đổi nó sang kiểu spring |

Để tinh chỉnh lớp này cho trang web của bạn, hãy đặt màu của lớp kính mờ trên `:root`, còn giá trị cho chế độ tối đặt trên `.dark`. Riêng các thời lượng và đường cong có giá trị khác khi lớp này bật, nên bạn phải đặt chúng trên chính thuộc tính đó, sau dòng import:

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

Hai token bóng đổ chỉ đổi được trong dự án có Tailwind CSS, bằng `@theme`. Lý do là CSS đã biên dịch sẵn chỉ chứa giá trị của chúng, không chứa tên token.
