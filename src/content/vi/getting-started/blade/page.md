---
title: Bắt đầu với Blade và Alpine
description: Dùng các component dưới dạng anonymous Blade component trong ứng dụng Laravel, với Alpine.js xử lý hành vi.
---

Adapter Blade biến các component thành anonymous Blade component (`<x-ispa::button>`) với cùng props, markup và class như các component Vue (`<i-button>`). Hành vi đến từ Alpine.js, thông qua `@ispa-tech/element-alpine`.

Bạn cần PHP 8.3 với `ext-intl`, Laravel 12 hoặc 13, Tailwind CSS 4 cùng `@ispa-tech/element-tokens`, và Alpine.js 3.

## Cài đặt

```bash
composer require ispa-tech/element-blade
npm install alpinejs @ispa-tech/element-alpine @ispa-tech/element-tokens
```

Service provider được phát hiện tự động.

## Thiết lập Tailwind

Trong file CSS đầu vào, thêm các token và cho Tailwind đọc các view của package (đường dẫn tính tương đối so với file CSS đó):

```css
@import "tailwindcss";
@import "@ispa-tech/element-tokens";
@source "../vendor/ispa-tech/element-blade/resources/views";
```

## Thiết lập Alpine

Trong file JavaScript đầu vào:

```js
import Alpine from 'alpinejs'
import IspaAlpine from '@ispa-tech/element-alpine'

Alpine.plugin(IspaAlpine)
Alpine.start()
```

Nếu bạn nạp Alpine bằng script tĩnh, hãy nạp file IIFE của plugin trước. Plugin tự đăng ký khi Alpine khởi động:

```html
<script defer src="/vendor/element-alpine.iife.js"></script>
<script defer src="/vendor/alpine.min.js"></script>
```

Đặt `<x-ispa::strings />` một lần trong layout. Thẻ này ghi ra các chuỗi mà giao diện do JavaScript dựng cần (nút OK và Cancel của `$ispaConfirm`, nút đóng của `$ispaNotify`) theo ngôn ngữ của ứng dụng. Nếu thiếu, các chuỗi đó sẽ hiện bằng tiếng Anh.

## Dùng một component

```html
<x-ispa::alert variant="success" title="Saved" dismissible>Your changes are saved.</x-ispa::alert>

<x-ispa::segmented model-value="week" :options="$periods" aria-label="Period" x-model="period" />

<x-ispa::button variant="primary" href="{{ route('posts.create') }}">Write a post</x-ispa::button>
```

- Props là các props trong contract của từng component, viết theo kebab case: `native-type`, `model-value`.
- Các thuộc tính bổ sung (`class`, `wire:*`, `x-*`, `data-*`) được gộp vào phần tử gốc.
- Mọi component đều render trạng thái cuối ngay trên server. Trang đọc và dùng được trước khi Alpine khởi động.
- `segmented`, `switch` và `alert` có thể đóng bind giá trị bằng `x-model` ngay trên thẻ và phát event `change` (hoặc `close`).
- Đặt một `<x-ispa::toast />` trong layout, rồi gửi thông báo bằng `$ispaToast.success('Saved')`.
- Không có router: `to` (một chuỗi) và `href` trên `button` và `stat-tile` tạo ra một liên kết thông thường.

{% callout title="Trùng tên với x-model" type="warning" %}
Khi dùng `x-model` trên một component, đừng đặt biến của trang trùng tên với thuộc tính riêng của component trên cùng phần tử: `open` trên dropdown, popover, popconfirm và tooltip, `value` trên các form control. Biểu thức sẽ bind component vào chính nó. Hãy dùng các tên như `isOpen` hoặc `selected`.
{% /callout %}

## Các hàm nhận callback trong Vue

Các props nhận một hàm trong Vue có dạng tương ứng trong Blade: closure `cells` trên `table`, `load-url` trên `tree`, `disabled-dates` trên các date picker. Chú thích đầu mỗi view Blade cho biết cụ thể. Component `chart` và biểu đồ nhỏ của stat tile không có trong Blade.

## Ngôn ngữ, số và icon

Các chuỗi theo ngôn ngữ của ứng dụng (đã có sẵn `en` và `vi`). Để đổi cách diễn đạt, hãy publish chúng:

```bash
php artisan vendor:publish --tag=ispa-element-lang
```

`count` và `stat-tile` định dạng số trên server theo locale của ứng dụng, cho kết quả giống `Intl.NumberFormat` trên trình duyệt.

Icon là một bảng ánh xạ từ tên sang đường dẫn SVG (24 x 24). Package kèm các icon mà chính các component của nó vẽ. Thêm icon khác trong `config/ispa-element.php`:

```bash
php artisan vendor:publish --tag=ispa-element-config
```

## Phần mở rộng Alpine cho trang site

Plugin Alpine còn đăng ký các directive hữu ích ngoài phạm vi các component:

| Tên | Mục đích |
| --- | --- |
| `x-ispa-reveal` | Đánh dấu một phần tử ở dưới màn hình đầu là đang chờ, rồi là đã hiện khi cuộn tới. Hãy tạo kiểu cho trạng thái chờ bằng các utility `not-print:data-[reveal=pending]:` để trang in ra không bao giờ có phần bị ẩn. |
| `x-ispa-count` | Định dạng một số theo ngôn ngữ của trang và đếm tăng dần khi nó lần đầu cuộn vào tầm nhìn. Modifier `.odometer` làm các cột chữ số cuộn. |

Nếu bạn dùng plugin mà không có package Blade, hãy thêm danh sách class của nó làm một nguồn Tailwind:

```css
@source "../node_modules/@ispa-tech/element-alpine/dist/classes.txt";
```
