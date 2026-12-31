---
title: Bắt đầu với Blade và Alpine
description: Dùng component dưới dạng anonymous Blade component trong ứng dụng Laravel, với Alpine.js xử lý thao tác.
---

Với adapter Blade, mỗi component là một anonymous Blade component (`<x-ispa::button>`), có props, markup và class giống hệt component Vue (`<i-button>`). Các thao tác của người dùng do Alpine.js xử lý, thông qua `@ispa-tech/element-alpine`.

Bạn cần PHP 8.3 có `ext-intl`, Laravel 12 hoặc 13, Tailwind CSS 4.2 cùng `@ispa-tech/element-tokens`, và Alpine.js 3.13. Dự án Laravel mới đã có sẵn Tailwind CSS và Vite.

Trang này giải thích cách thiết lập và các tùy chọn. Nếu muốn làm cả một trang từ dự án trống, hãy theo bài [CRUD đầu tiên với Laravel Blade](/guides/first-crud-blade) hoặc chép [starter kit cho Blade](/starters#laravel-blade).

## Cài đặt

```bash
composer require ispa-tech/element-blade:2026.12.28
npm install --save-exact alpinejs @ispa-tech/element-alpine@2026.12.28 @ispa-tech/element-tokens@2026.12.28
```

Cả ba package phải có cùng số phiên bản. Số mới nhất nằm ở đầu trang [các bản phát hành](https://github.com/iSPA-tech/ispa-element/releases), và bạn cần bỏ chữ `v` đứng trước. Hãy cài cố định đúng số này, rồi commit `composer.lock` và lockfile của npm. Số phiên bản không theo semantic version mà gồm năm, tháng và số thứ tự, như `2026.12.28`. Vì vậy, khoảng `^` sẽ nhận mọi bản phát hành sau đó trong cùng năm, trong khi view của bản nào chỉ được viết cho script của bản đó. Khi nâng cấp, hãy đọc trang [Nâng cấp](/guides/upgrading) trước rồi nâng cả ba cùng lúc.

Laravel tự nhận service provider, bạn không cần khai báo.

## Thiết lập Tailwind

Trong file CSS chính, bạn thêm các token, rồi khai báo để Tailwind đọc các view của package, cùng danh sách class của plugin Alpine. Đường dẫn được tính từ vị trí của file CSS đó:

```css
@import "tailwindcss";
@import "@ispa-tech/element-tokens";
@import "@ispa-tech/element-tokens/dark-variant.css";
@source "../../vendor/ispa-tech/element-blade/resources/views";
@source "../../node_modules/@ispa-tech/element-alpine/dist/classes.txt";
```

Nếu dự án đã có trang và CSS riêng, hãy đọc [Dự án có CSS riêng](/getting-started/packages#du-an-co-css-rieng) trước, vì các dòng này làm thay đổi kiểu mặc định của thẻ HTML.

Dòng `dark-variant.css` làm cho `dark:` của Tailwind đổi theo theme của trang. Nếu thiếu dòng này, trang ở giao diện tối trên một máy đang đặt giao diện sáng vẫn có đường kẻ bảng màu trắng và tag màu sáng. Nếu dự án đã tự khai báo variant `dark`, hãy bỏ dòng này.

Từ bản 2026.12.28, hai dòng `@source` này là đủ. Ở các bản trước, ô chọn ngày xếp các ngày thành một cột nếu thiếu dòng thứ ba trỏ tới `element-blade/src`. Giờ bạn có thể xóa dòng đó.

Dòng `@source` cuối cùng dành cho những phần giao diện mà plugin Alpine tạo ra bằng JavaScript. Bạn cần giữ dòng này, dù các view Blade đã chứa phần lớn những class đó. Nếu thiếu, hộp thoại của `$ispaConfirm` và `x-ispa-confirm` sẽ hiện ở góc trên bên trái trang, chỉ rộng bằng phần chữ, và lớp phủ phía sau nhạt hơn hẳn.

Đường dẫn được tính từ thư mục của file CSS chứa dòng `@source`. Từ `resources/css/app.css` phải đi lên hai cấp mới đến thư mục gốc của dự án, nên đường dẫn bắt đầu bằng `../../`. Nếu file CSS của bạn là `resources/app.css` thì chỉ cần đi lên một cấp, tức là viết `../vendor/...` và `../node_modules/...`. Khi đường dẫn trỏ sai chỗ, build không báo lỗi mà component chỉ hiện ra không có kiểu dáng.

## Thiết lập Alpine

Trong file JavaScript chính:

```js
import Alpine from 'alpinejs'
import IspaAlpine from '@ispa-tech/element-alpine'

Alpine.plugin(IspaAlpine)
Alpine.start()
```

Nếu bạn nạp Alpine bằng thẻ script, hãy nạp file IIFE của plugin trước. Plugin tự đăng ký khi Alpine khởi động:

```html
<script defer src="/vendor/element-alpine.iife.js"></script>
<script defer src="/vendor/alpine.min.js"></script>
```

Bạn đặt `<x-ispa::strings />` một lần trong layout. Thẻ này ghi ra, theo ngôn ngữ của ứng dụng, những dòng chữ dùng cho phần giao diện tạo bằng JavaScript, như nút OK và Cancel của `$ispaConfirm` hay nút đóng của `$ispaNotify`. Nếu thiếu thẻ này, các dòng chữ đó sẽ là tiếng Anh.

## Dựng layout

Dưới đây là một layout hoàn chỉnh. Bạn lưu thành file `resources/views/components/layout.blade.php`, sau đó mỗi trang dùng layout này qua thẻ `<x-layout title="Posts">`. Nếu dự án đã có layout, bạn chỉ cần thêm các dòng bắt đầu bằng `<x-ispa::`, khối lệnh cuối cùng và các class của thẻ `<body>`:

```blade
@props(['title'])
<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>{{ $title }}</title>
    <x-ispa::theme-head />
    @vite(['resources/css/app.css', 'resources/js/app.js'])
</head>
<body class="bg-bg text-ink">
    <header class="flex items-center justify-between px-4 py-3">
        <a href="/">{{ config('app.name') }}</a>
        <x-ispa::theme-switch variant="toggle" />
    </header>
    <main class="px-4 py-6">
        {{ $slot }}
    </main>
    <x-ispa::strings />
    <x-ispa::toast />
    @if (session('status'))
        <div x-data x-init="$ispaToast.success(@js(session('status')))"></div>
    @endif
</body>
</html>
```

`theme-head` áp dụng theme đã lưu trước khi trình duyệt vẽ trang lần đầu, còn `bg-bg text-ink` tô màu trang cho cả hai theme. Khối lệnh cuối lấy flash message sau khi chuyển hướng, chẳng hạn `->with('status', 'Saved.')`, và hiển thị thành toast.

## Dùng một component

Trong ví dụ này, bạn thay `$periods` và route `posts.create` bằng dữ liệu và route của mình:

```html
<x-ispa::alert variant="success" title="Saved" dismissible>Your changes are saved.</x-ispa::alert>

<x-ispa::segmented model-value="week" :options="$periods" aria-label="Period" x-model="period" />

<x-ispa::button variant="primary" href="{{ route('posts.create') }}">Write a post</x-ispa::button>
```

- Tên props lấy từ contract của từng component và viết theo kebab-case (chữ thường, nối bằng dấu gạch ngang), như `native-type`, `model-value`.
- Các thuộc tính khác bạn thêm vào (`class`, `wire:*`, `x-*`, `data-*`) được gộp vào phần tử gốc.
- Mọi component đều render trạng thái cuối cùng ngay trên server, nên trang đọc và dùng được trước cả khi Alpine khởi động.
- `segmented`, `switch` và `alert` có nút đóng gắn giá trị bằng `x-model` ngay trên thẻ, đồng thời phát event `change` (hoặc `close`).
- Bạn đặt một thẻ `<x-ispa::toast />` trong layout, sau đó gọi `$ispaToast.success('Saved')` mỗi khi cần hiện thông báo.
- Blade không có router, nên `to` (một chuỗi) và `href` trên `button` và `stat-tile` chỉ tạo ra liên kết thông thường.

{% callout title="Trùng tên với x-model" type="warning" %}
Khi dùng `x-model` trên một component, đừng đặt tên biến của trang trùng với thuộc tính riêng của component trên cùng phần tử, chẳng hạn `open` trên dropdown, popover, popconfirm và tooltip, hoặc `value` trên các ô nhập. Nếu trùng tên, biểu thức sẽ gắn component vào chính nó. Hãy đặt tên khác, như `isOpen` hoặc `selected`.
{% /callout %}

## Form và hộp thoại khi đang lưu

Khi một nút gửi của form đang ở trạng thái `loading`, form không thể gửi thêm lần nữa, dù người dùng bấm một nút gửi khác, nhấn Enter trong ô nhập hay mã của bạn gọi `requestSubmit()`.

Theo mặc định, nút OK của modal đóng hộp thoại ngay khi bấm. Nếu muốn lưu xong mới đóng, bạn truyền promise của yêu cầu vào `wait`. Trong lúc chờ promise, nút OK ở trạng thái đang xử lý và người dùng không đóng được hộp thoại:

```html
<div x-data="{ save: () => fetch('/tags/12', { method: 'POST' }).then((answer) => { if (! answer.ok) throw answer }) }">
  <x-ispa::button x-on:click="$dispatch('ispa-dialog-open', { id: 'rename' })">Rename</x-ispa::button>

  <x-ispa::modal id="rename" title="Rename the tag" x-on:ispa-ok="$event.detail.wait(save())">
    The new name is shown to everyone.
  </x-ispa::modal>
</div>
```

Hộp thoại đóng lại khi promise thành công và vẫn mở khi promise bị reject, nên bạn cần tự hiển thị lỗi. Ví dụ trên phải dùng lệnh throw vì `fetch` không reject khi server trả về mã lỗi. Nếu bạn dùng `ok-form`, form được gửi khi promise thành công.

**Form do Laravel kiểm tra dữ liệu.** Bạn gửi form bằng nút OK, và mở lại hộp thoại nếu dữ liệu không hợp lệ. Trong ví dụ, `posts.store` là route của bạn:

```blade
@php($refused = \IspaTech\Element\Blade\Support::refused('add-post'))

<x-ispa::button id="add-button" x-data x-on:click="$dispatch('ispa-dialog-open', { id: 'add' })">Add a post</x-ispa::button>

<x-ispa::modal id="add" title="Add a post" ok-text="Save" ok-form="add-form" opener="add-button" :open="$refused">
    <x-ispa::form id="add-form" form-key="add-post" method="post" :action="route('posts.store')" send-once>
        <x-ispa::form-item name="title" label="Title" html-for="title">
            <x-ispa::input id="title" name="title" />
        </x-ispa::form-item>
    </x-ispa::form>
</x-ispa::modal>
```

- `Support::refused('add-post')` trả về true khi form mang `form-key` này vừa được gửi đi và bị trả lại. Chỉ kiểm tra `$errors->any()` là chưa đủ, vì hộp thoại sẽ mở cả khi lỗi thuộc về một form khác trên trang.
- Trường tự hiển thị lỗi và nội dung người dùng đã nhập, nên bạn không cần viết `@error` hay `old()`.
- Sau khi form bị trả lại, nút Cancel chỉ đóng hộp thoại, còn nội dung không hợp lệ vẫn nằm trong đó khi mở lần sau. [Hộp thoại trong bài hướng dẫn](/guides/first-crud-blade#6-viet-hop-thoai) có dòng lệnh xử lý chỗ này, đồng thời dùng chung một hộp thoại cho cả thêm và sửa.

**Chặn gửi hai lần.** Từ bản 2026.12.25, khi form có `send-once`, chỉ lần submit đầu tiên được gửi đi. Các lần sau bị chặn cho đến khi trang được thay, dù đó là do bấm đúp, nhấn Enter sau khi bấm, bấm một nút gửi khác hay gọi `requestSubmit()`. Nút đã bấm vẫn giữ name và value. Với `send-once="5000"`, form gửi lại được sau năm giây, phù hợp khi người dùng tải file về hoặc khi phản hồi không làm thay trang. `send-once` không chặn `form.submit()` và không thay thế được idempotency trên server.

**Nhiều form trùng tên trường.** Laravel lưu dữ liệu đã nhập (old input) trong một danh sách chung, nên dù bạn đặt tên error bag thì hai form vẫn lẫn dữ liệu của nhau. Với `form-key`, sau khi yêu cầu bị trả lại, chỉ form đã gửi mới hiển thị lỗi và nội dung người dùng đã nhập. Bạn không phải sửa controller, miễn là controller chuyển hướng kèm theo input, như `$request->validate()` vẫn làm.

```blade
<x-ispa::form method="post" :action="route('requests.reject', $request)" :form-key="'reject-'.$request->id" send-once>
    <x-ispa::form-item name="reason" label="Reason">
        <x-ispa::input name="reason" />
    </x-ispa::form-item>
    <x-ispa::button native-type="submit">Reject</x-ispa::button>
</x-ispa::form>
```

**Drawer** hoạt động như modal, có cùng các event và cũng dùng được `ok-form`. Bạn nên dùng modal cho một câu hỏi hoặc một form ngắn, còn drawer hợp với form có nhiều trường hơn hoặc khi cần xem chi tiết bên cạnh danh sách.

**Lỗi, hộp thoại và upload.** `error-bag` cho biết form đọc lỗi từ bag nào, dùng cùng với `validateWithBag`. Nếu hộp thoại mở sẵn sau khi tải lại trang, bạn truyền vào `opener` id của phần tử sẽ nhận focus khi hộp thoại đóng. Upload có `action` sẽ không cho gửi form khi file còn đang tải lên. Trong repository có [hướng dẫn kèm controller và view](https://github.com/iSPA-tech/ispa-element/blob/main/packages/blade/docs/forms.md) (tiếng Anh).

**Form do script của bạn gửi.** `$ispaErrors` hiển thị các lỗi của phản hồi 422 ngay tại các form item, xem [Hiển thị lỗi từ server trong form](/guides/server-errors#form-blade-do-script-gui).

## Tìm kiếm trên server

`x-ispa::select` lọc các lựa chọn đã có sẵn trong trang. Khi có `remote`, nó hỏi ứng dụng của bạn trong lúc người dùng gõ:

```blade
<x-ispa::select name="student_id" :remote="route('students.options')" :remote-map="['value' => 'id', 'label' => 'name']" />
```

Tính năng này có từ bản 2026.12.28 và chỉ bật khi có `remote`. Route phải tự quy định ai được xem các bản ghi. Bài [Chọn từ nhiều bản ghi trong Blade](/guides/blade-remote-select) hướng dẫn viết route, form sửa và phần kiểm tra trên server.

## Hỏi trước khi thực hiện

Blade không có thẻ `confirm`, vì hộp thoại này do plugin Alpine cung cấp. Bạn gắn `x-ispa-confirm` vào nút submit hoặc liên kết. Khi người dùng bấm, hộp thoại sẽ hỏi trước, bấm Cancel thì dừng lại, bấm OK thì thao tác được thực hiện. Nếu muốn nút OK có màu đỏ, hãy thêm `.danger`. Phần tử phải nằm trong một component Alpine, nên khi chưa có, bạn cần thêm `x-data`. Nếu thiếu, thao tác sẽ chạy ngay mà không hỏi gì.

```blade
<x-ispa::button native-type="submit" x-data x-ispa-confirm.danger="'Delete this post?'">Delete</x-ispa::button>
```

Trong script, `$ispaConfirm` trả về một promise, cho kết quả `true` khi người dùng bấm OK và `false` khi bấm Cancel hoặc nhấn Escape:

```html
<button type="button" x-data x-on:click="await $ispaConfirm({ title: 'Publish now?', content: 'Readers see it at once.', okText: 'Publish' }) && publish()">Publish</button>
```

Các tùy chọn gồm `title`, `content`, `okText`, `cancelText`, `danger` và `confirmText`. Chúng khác với tùy chọn của hàm `confirm()` bên Vue, nên ở đây không có `okType`, `onOk` hay `onCancel`. Khi hộp thoại mở, focus nằm ở nút OK. Riêng khi dùng `danger`, focus nằm ở nút Cancel để người dùng không xóa nhầm khi nhấn Enter. Với một câu hỏi ngắn ngay cạnh nút, bạn nên dùng `popconfirm`.

## Hiển thị một trang bản ghi từ Eloquent

Bạn có thể truyền thẳng một paginator vào `data-source` của bảng:

```blade
<x-ispa::table row-key="id" :columns="[['key' => 'title', 'title' => 'Title', 'dataIndex' => 'title']]" :data-source="$posts" />
```

Với `$posts = Post::paginate(10)`, bảng lấy tổng số bản ghi, số dòng mỗi trang và tham số trang từ paginator, còn các liên kết giữ nguyên những tham số khác trên địa chỉ. Nếu bạn khai báo key nào trong `pagination` thì key đó được ưu tiên. `simplePaginate()` và `cursorPaginate()` không có tổng số bản ghi, nên bảng chỉ hiển thị các dòng mà không có số trang. Khi đó, bạn đặt `{{ $posts->links() }}` bên dưới bảng.

Cách này dùng được từ bản 2026.12.26. Với bản cũ hơn, truyền paginator vào sẽ ra mười dòng trống, vì vậy bạn phải truyền `$posts->items()` kèm `:pagination="['total' => $posts->total(), 'pageSize' => $posts->perPage()]"`.

Trên điện thoại, bảng có thể hiển thị mỗi bản ghi thành các cặp nhãn và giá trị. Bạn chỉ cần thêm `stack`, xem [Bảng trên điện thoại và trong drawer](/guides/responsive-table).

## Component trong ô của bảng

Với `@ispaCell('key')`, bạn viết nội dung các ô của một cột bằng Blade như bình thường, và dùng được `$record`, `$value`, `$index` cùng các biến của trang. `{{ }}` vẫn escape như mọi khi. Thẻ Blade nằm trong chuỗi hoặc closure không được biên dịch, vì vậy đừng viết `'<x-ispa::button>'` trong `cells`.

```blade
<x-ispa::table :columns="[['key' => 'name', 'title' => 'Name', 'dataIndex' => 'name'], ['key' => 'actions', 'title' => 'Actions']]" :data-source="$people">
    @ispaCell('actions')
        <x-ispa::button href="{{ route('people.edit', $record['id']) }}">Edit {{ $record['name'] }}</x-ispa::button>
    @endIspaCell
</x-ispa::table>
```

## Props nhận hàm trong Vue

Những props nhận hàm trong Vue có cách viết khác trong Blade, chẳng hạn closure `cells` của `table`, `load-url` của `tree` và `disabled-dates` của các ô chọn ngày. Bạn xem cụ thể trong chú thích ở đầu mỗi view Blade. Riêng component `chart` và biểu đồ nhỏ của stat tile không có trong Blade.

## Embed và ảnh của video YouTube

`<x-ispa::embed>` chỉ tạo trình phát video hoặc bản đồ sau khi khách bấm nút. Tuy vậy, theo mặc định vẫn có một yêu cầu được gửi sớm hơn. Với video YouTube không có `poster` riêng, trang hiển thị ảnh của video và trình duyệt tải ảnh này từ `i.ytimg.com` cùng lúc với trang. Từ bản 2026.12.21, bạn có thể tắt ảnh này nếu thông báo quyền riêng tư hoặc quy định về sự đồng ý không cho phép gửi gì đến bên thứ ba trước khi khách thao tác.

Với một embed:

```blade
<x-ispa::embed src="https://youtu.be/VIDEO_ID" title="Welcome film" :youtube-poster="false" />
```

Với toàn bộ website, bạn publish file cấu hình bằng `php artisan vendor:publish --tag=ispa-element-config`, rồi thêm vào `config/ispa-element.php`:

```php
'embed' => [
    'youtube_poster' => false,
],
```

Nếu đã publish file cấu hình từ trước thì trong file chưa có mục `embed`, bạn cần tự thêm vào. Nếu website cache cấu hình, hãy chạy lại `php artisan config:cache`. Thuộc tính trên thẻ được ưu tiên hơn file cấu hình, nên khi cần, từng embed vẫn có thể hiển thị ảnh bằng `youtube-poster`.

Tùy chọn này chỉ áp dụng cho ảnh nói trên. Nếu `poster` có địa chỉ trên một host khác, hoặc bạn đặt `:facade="false"`, trình duyệt vẫn liên hệ với host đó ngay khi tải trang. Embed của một trang không phải video hay bản đồ thì không có facade, trừ khi thẻ có `:facade="true"`. Trước khi bật tùy chọn, bạn nên đọc các điểm cần kiểm tra trong [hướng dẫn về quyền riêng tư của embed](https://github.com/iSPA-tech/ispa-element/blob/main/packages/blade/docs/embed-privacy-migration.md) (tiếng Anh).

## Ngôn ngữ, số và icon

Các dòng chữ trên giao diện theo ngôn ngữ của ứng dụng, có sẵn `en` và `vi`. Nếu muốn sửa câu chữ, bạn publish các file ngôn ngữ:

```bash
php artisan vendor:publish --tag=ispa-element-lang
```

`count` và `stat-tile` định dạng số trên server theo locale của ứng dụng, cho kết quả giống `Intl.NumberFormat` trên trình duyệt.

Icon được khai báo trong một bảng ánh xạ từ tên sang đường dẫn SVG (24 x 24). Package chỉ kèm những icon mà component của nó sử dụng. Muốn thêm icon khác, bạn publish file cấu hình rồi sửa trong `config/ispa-element.php`:

```bash
php artisan vendor:publish --tag=ispa-element-config
```

## Directive Alpine cho trang web

Plugin Alpine còn đăng ký thêm hai directive dùng được cả bên ngoài component:

| Tên | Mục đích |
| --- | --- |
| `x-ispa-reveal` | Đánh dấu phần tử nằm dưới màn hình đầu tiên là đang chờ, và chuyển sang đã hiện khi người dùng cuộn tới. Hãy viết kiểu dáng cho trạng thái chờ bằng các utility `not-print:data-[reveal=pending]:`, để khi in trang không có phần nào bị ẩn. |
| `x-ispa-count` | Định dạng số theo ngôn ngữ của trang và đếm tăng dần khi số xuất hiện trên màn hình lần đầu. Modifier `.odometer` làm các cột chữ số lăn như đồng hồ công tơ mét. |

Nếu dùng plugin mà không cài package Blade, bạn cần khai báo danh sách class của plugin làm nguồn cho Tailwind:

```css
@source "../../node_modules/@ispa-tech/element-alpine/dist/classes.txt";
```

Đường dẫn này cũng viết cho file `resources/css/app.css` và được tính theo quy tắc đã nêu ở phần trên.
