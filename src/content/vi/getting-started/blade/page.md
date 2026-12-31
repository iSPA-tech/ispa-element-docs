---
title: Bắt đầu với Blade và Alpine
description: Dùng component như anonymous Blade component trong ứng dụng Laravel. Alpine.js lo phần hành vi.
---

Adapter Blade biến mỗi component thành một anonymous Blade component (`<x-ispa::button>`). Props, markup và class giống hệt component Vue (`<i-button>`). Phần hành vi đến từ Alpine.js, thông qua `@ispa-tech/element-alpine`.

Bạn cần PHP 8.3 có `ext-intl`, Laravel 12 hoặc 13, Tailwind CSS 4.2 cùng `@ispa-tech/element-tokens`, và Alpine.js 3. Dự án Laravel mới đã có sẵn Tailwind CSS và Vite.

Trang này giải thích cách thiết lập và các tùy chọn. Để xây dựng cả một trang từ dự án trống, hãy làm theo [CRUD đầu tiên với Laravel Blade](/guides/first-crud-blade), hoặc chép [starter kit cho Blade](/starters#laravel-blade).

## Cài đặt

```bash
composer require ispa-tech/element-blade:<version>
npm install --save-exact alpinejs @ispa-tech/element-alpine@<version> @ispa-tech/element-tokens@<version>
```

Thay `<version>` bằng cùng một số cho cả ba package, ví dụ `2026.12.26`. Số mới nhất nằm ở đầu trang [các bản phát hành](https://github.com/iSPA-tech/ispa-element/releases), ở đó có thêm chữ `v` mà bạn cần bỏ đi. Hãy ghim đúng số này, rồi commit `composer.lock` và lockfile của npm. Số phiên bản được đặt theo ngày tháng, không phải semantic version: khoảng `^` sẽ nhận mọi bản phát hành sau đó trong cùng năm, và view của bản nào được viết cho script của bản đó. Khi nâng cấp, hãy nâng cả ba cùng lúc, sau khi đã đọc [Nâng cấp](/guides/upgrading).

Service provider được tự động phát hiện.

## Thiết lập Tailwind

Trong file CSS đầu vào, thêm các token. Sau đó cho Tailwind đọc các view của package và danh sách class của plugin Alpine. Các đường dẫn tính từ vị trí file CSS đó:

```css
@import "tailwindcss";
@import "@ispa-tech/element-tokens";
@import "@ispa-tech/element-tokens/dark-variant.css";
@source "../../vendor/ispa-tech/element-blade/resources/views";
@source "../../node_modules/@ispa-tech/element-alpine/dist/classes.txt";
```

Nếu dự án đã có trang và CSS riêng, hãy đọc [Dự án có CSS riêng](/getting-started/packages#du-an-co-css-rieng) trước, vì các dòng này làm thay đổi kiểu mặc định của các thẻ HTML.

Dòng `dark-variant.css` giúp `dark:` của Tailwind đổi theo theme của trang. Nếu thiếu, khi trang ở giao diện tối mà máy tính đặt giao diện sáng, đường kẻ của bảng vẫn trắng và tag vẫn có màu sáng. Nếu dự án đã khai báo variant `dark` riêng, hãy bỏ dòng này.

Dòng `@source` thứ hai dành cho phần giao diện mà plugin Alpine dựng bằng JavaScript. View Blade đã chứa phần lớn các class này nhưng bạn vẫn cần giữ dòng đó. Nếu thiếu, hộp thoại của `$ispaConfirm` và `x-ispa-confirm` sẽ hiện ở góc trên bên trái trang, chỉ rộng bằng phần chữ, và lớp nền phía sau mờ đi rất ít.

Mỗi đường dẫn được tính từ thư mục của file CSS chứa dòng `@source`. Từ `resources/css/app.css`, phải đi lên hai cấp mới đến thư mục gốc của project, nên đường dẫn bắt đầu bằng `../../`. Nếu file CSS của bạn là `resources/app.css` thì chỉ cần đi lên một cấp: `../vendor/...` và `../node_modules/...`. Đường dẫn trỏ sai chỗ không làm build báo lỗi, component chỉ hiện ra mà không có style.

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

Đặt `<x-ispa::strings />` một lần trong layout. Thẻ này ghi ra các chuỗi mà phần giao diện do JavaScript dựng cần, như nút OK và Cancel của `$ispaConfirm`, và nút đóng của `$ispaNotify`. Các chuỗi này theo ngôn ngữ của ứng dụng. Nếu thiếu thẻ này, chúng sẽ hiện bằng tiếng Anh.

## Dựng layout

Dưới đây là những phần mà một layout cần có, ví dụ trong `resources/views/components/layout.blade.php`, được các trang dùng qua thẻ `<x-layout>`:

```blade
<head>
    <x-ispa::theme-head />
    @vite(['resources/css/app.css', 'resources/js/app.js'])
</head>
<body class="bg-bg text-ink">
    <x-ispa::theme-switch />
    {{ $slot }}
    <x-ispa::strings />
    <x-ispa::toast />
    @if (session('status'))
        <div x-data x-init="$ispaToast.success(@js(session('status')))"></div>
    @endif
</body>
```

`theme-head` áp dụng theme đã lưu trước khi trang được vẽ lần đầu, còn `bg-bg text-ink` tô màu trang theo cả hai theme. Khối cuối hiện flash message của một lần chuyển hướng, chẳng hạn `->with('status', 'Saved.')`, dưới dạng toast.

## Dùng một component

Trong ví dụ này, `$periods` và route `posts.create` là phần của bạn:

```html
<x-ispa::alert variant="success" title="Saved" dismissible>Your changes are saved.</x-ispa::alert>

<x-ispa::segmented model-value="week" :options="$periods" aria-label="Period" x-model="period" />

<x-ispa::button variant="primary" href="{{ route('posts.create') }}">Write a post</x-ispa::button>
```

- Props là các props trong contract của từng component, viết theo kebab-case (chữ thường, nối bằng dấu gạch ngang): `native-type`, `model-value`.
- Thuộc tính bổ sung (`class`, `wire:*`, `x-*`, `data-*`) được gộp vào phần tử gốc.
- Mọi component đều render trạng thái cuối ngay trên server. Trang đọc và dùng được trước khi Alpine khởi động.
- `segmented`, `switch` và `alert` (khi có nút đóng) gắn giá trị bằng `x-model` ngay trên thẻ. Chúng cũng phát event `change` (hoặc `close`).
- Đặt một `<x-ispa::toast />` trong layout, rồi gọi `$ispaToast.success('Saved')` để hiện thông báo.
- Không có router. `to` (một chuỗi) và `href` trên `button` và `stat-tile` sẽ tạo một liên kết thường.

{% callout title="Trùng tên với x-model" type="warning" %}
Khi dùng `x-model` trên một component, đừng đặt tên biến của trang trùng với thuộc tính riêng của component trên cùng phần tử. Ví dụ: `open` trên dropdown, popover, popconfirm và tooltip, hoặc `value` trên các form control. Khi đó biểu thức sẽ tự bind component vào chính nó. Hãy đặt tên khác, như `isOpen` hoặc `selected`.
{% /callout %}

## Form và hộp thoại khi đang lưu

Khi một nút gửi của form đang ở trạng thái `loading`, form không được gửi thêm lần nào: nút gửi khác, phím Enter trong ô nhập và `requestSubmit()` đều không có tác dụng.

Nút OK của modal đóng hộp thoại ngay khi bấm. Muốn lưu trước rồi mới đóng, hãy truyền promise của yêu cầu vào `wait`. Cho đến khi promise hoàn tất, nút OK ở trạng thái đang xử lý và người dùng không đóng được hộp thoại:

```html
<div x-data="{ save: () => fetch('/tags/12', { method: 'POST' }).then((answer) => { if (! answer.ok) throw answer }) }">
  <x-ispa::button x-on:click="$dispatch('ispa-dialog-open', { id: 'rename' })">Rename</x-ispa::button>

  <x-ispa::modal id="rename" title="Rename the tag" x-on:ispa-ok="$event.detail.wait(save())">
    The new name is shown to everyone.
  </x-ispa::modal>
</div>
```

Hộp thoại đóng khi promise thành công và vẫn mở khi promise bị từ chối (reject), nên bạn cần tự hiện lỗi. `fetch` không reject khi server trả về mã lỗi, vì vậy ví dụ trên có lệnh throw. Nếu dùng `ok-form`, form được gửi khi promise thành công.

**Form do Laravel kiểm tra dữ liệu.** Hãy gửi form bằng nút OK, rồi mở lại hộp thoại khi dữ liệu bị từ chối. Trong ví dụ, `posts.store` là route của bạn:

```blade
<x-ispa::button id="add-button" x-data x-on:click="$dispatch('ispa-dialog-open', { id: 'add' })">Add a post</x-ispa::button>

<x-ispa::modal id="add" title="Add a post" ok-text="Save" ok-form="add-form" opener="add-button" :open="$errors->any()">
    <x-ispa::form id="add-form" method="post" :action="route('posts.store')" send-once>
        <x-ispa::form-item name="title" label="Title" html-for="title">
            <x-ispa::input id="title" name="title" :value="old('title')" />
        </x-ispa::form-item>
    </x-ispa::form>
</x-ispa::modal>
```

**Chặn gửi hai lần.** Từ bản 2026.12.25, `send-once` trên form cho lần submit đầu đi qua và chặn các lần sau cho đến khi trang được thay: cú bấm đúp, phím Enter sau khi bấm, một nút gửi khác, `requestSubmit()`. Nút đã bấm giữ nguyên name và value. `send-once="5000"` mở lại form sau năm giây, dành cho việc tải tệp xuống hoặc câu trả lời giữ nguyên trang. Tính năng này không chặn `form.submit()` và không phải là idempotency trên server.

**Nhiều form trùng tên trường.** Laravel giữ dữ liệu cũ (old input) trong một danh sách chung, nên đặt tên error bag không tách được hai form. `form-key` làm được việc đó: sau một request bị từ chối, chỉ form đã gửi hiện lỗi và nội dung người dùng đã nhập. Controller giữ nguyên, nhưng phải chuyển hướng kèm theo input, như `$request->validate()` vẫn làm.

```blade
<x-ispa::form method="post" :action="route('requests.reject', $request)" :form-key="'reject-'.$request->id" send-once>
    <x-ispa::form-item name="reason" label="Reason">
        <x-ispa::input name="reason" />
    </x-ispa::form-item>
    <x-ispa::button native-type="submit">Reject</x-ispa::button>
</x-ispa::form>
```

**Drawer** hoạt động như modal, với cùng các event và `ok-form`. Hãy dùng modal cho một câu hỏi hoặc form ngắn, và dùng drawer khi có nhiều trường hơn hoặc khi cần xem chi tiết bên cạnh danh sách.

**Lỗi, hộp thoại và upload.** `error-bag` chỉ định bag mà form đọc, dùng cùng `validateWithBag`. Hộp thoại mở sẵn sau khi tải lại trang nhận `opener`, là id của điều khiển sẽ nhận focus khi hộp thoại đóng. Upload có `action` từ chối lần submit khi tệp còn đang tải lên. Repository có [hướng dẫn kèm controller và view](https://github.com/iSPA-tech/ispa-element/blob/main/packages/blade/docs/forms.md) (tiếng Anh).

## Hỏi trước khi thực hiện

Blade không có thẻ `confirm`; hộp thoại này do plugin Alpine cung cấp. Gắn `x-ispa-confirm` vào nút submit hoặc liên kết. Khi người dùng bấm, hộp thoại hỏi trước: Cancel thì dừng, OK thì tiếp tục. Thêm `.danger` để nút OK có màu đỏ. Phần tử phải nằm trong một component Alpine, nên nếu chưa có thì thêm `x-data`: thiếu nó, thao tác vẫn chạy mà không hỏi gì.

```blade
<x-ispa::button native-type="submit" x-data x-ispa-confirm.danger="'Delete this post?'">Delete</x-ispa::button>
```

Trong script, `$ispaConfirm` trả về một promise, resolve `true` khi bấm OK và `false` khi bấm Cancel hoặc Escape:

```html
<button type="button" x-data x-on:click="await $ispaConfirm({ title: 'Publish now?', content: 'Readers see it at once.', okText: 'Publish' }) && publish()">Publish</button>
```

Các tùy chọn gồm `title`, `content`, `okText`, `cancelText`, `danger` và `confirmText`. Chúng khác với tùy chọn của `confirm()` bên Vue: ở đây không có `okType`, `onOk` hay `onCancel`. Focus nằm sẵn ở nút OK; khi dùng `danger`, focus nằm ở nút Cancel để phím Enter không xóa nhầm. Với câu hỏi ngắn ngay cạnh một nút, hãy dùng `popconfirm`.

## Hiển thị một trang bản ghi từ Eloquent

`data-source` của bảng nhận trực tiếp một paginator:

```blade
<x-ispa::table row-key="id" :columns="[['key' => 'title', 'title' => 'Title', 'dataIndex' => 'title']]" :data-source="$posts" />
```

Với `$posts = Post::paginate(10)`, tổng số bản ghi, số dòng mỗi trang và tham số trang được lấy từ paginator, còn các liên kết giữ nguyên những tham số khác trên địa chỉ. Khóa nào bạn khai báo trong `pagination` thì được ưu tiên. `simplePaginate()` và `cursorPaginate()` không có tổng số bản ghi: bảng hiển thị các dòng mà không có số trang, nên hãy đặt `{{ $posts->links() }}` bên dưới bảng.

Tính năng này có từ bản 2026.12.26. Với bản cũ hơn, truyền paginator vào sẽ ra mười dòng trống: hãy truyền `$posts->items()` kèm `:pagination="['total' => $posts->total(), 'pageSize' => $posts->perPage()]"`.

## Component trong ô của bảng

`@ispaCell('key')` vẽ các ô của một cột bằng Blade bất kỳ, có sẵn `$record`, `$value`, `$index` và các biến của trang. `{{ }}` escape như thường lệ. Thẻ Blade đặt trong chuỗi hoặc closure không được biên dịch, vì vậy đừng viết `'<x-ispa::button>'` trong `cells`.

```blade
<x-ispa::table :columns="[['key' => 'name', 'title' => 'Name', 'dataIndex' => 'name'], ['key' => 'actions', 'title' => 'Actions']]" :data-source="$people">
    @ispaCell('actions')
        <x-ispa::button href="{{ route('people.edit', $record['id']) }}">Edit {{ $record['name'] }}</x-ispa::button>
    @endIspaCell
</x-ispa::table>
```

## Props nhận hàm trong Vue

Các props nhận hàm trong Vue có dạng tương ứng trong Blade. Ví dụ: closure `cells` của `table`, `load-url` của `tree` và `disabled-dates` của các date picker. Chú thích đầu mỗi view Blade cho biết cụ thể. Component `chart` và biểu đồ nhỏ của stat tile không có trong Blade.

## Embed và ảnh của video YouTube

`<x-ispa::embed>` chỉ tạo trình phát video hoặc bản đồ sau khi khách bấm nút. Theo mặc định vẫn có một request được gửi sớm hơn: embed YouTube không có `poster` riêng sẽ hiện ảnh của video, và trình duyệt tải ảnh này từ `i.ytimg.com` cùng với trang. Từ bản 2026.12.21, trang có thể tắt ảnh này khi thông báo quyền riêng tư hoặc quy định về đồng ý yêu cầu không gửi gì đến bên thứ ba trước khi khách thao tác.

Với một embed:

```blade
<x-ispa::embed src="https://youtu.be/VIDEO_ID" title="Welcome film" :youtube-poster="false" />
```

Với toàn bộ trang web, hãy publish tệp cấu hình bằng `php artisan vendor:publish --tag=ispa-element-config`, rồi đặt trong `config/ispa-element.php`:

```php
'embed' => [
    'youtube_poster' => false,
],
```

Tệp cấu hình đã publish từ trước không có mục `embed`; bạn cần thêm vào. Nếu trang web cache cấu hình, hãy chạy lại `php artisan config:cache`. Thuộc tính trên thẻ được ưu tiên hơn thiết lập, nên một embed riêng vẫn có thể hiện ảnh bằng `youtube-poster`.

Tùy chọn này chỉ áp dụng cho ảnh nói trên. `poster` có địa chỉ trên một host khác, và `:facade="false"`, vẫn khiến trang liên hệ với host đó ngay khi tải. Embed của một trang không phải video hay bản đồ thì không có facade, trừ khi thẻ đặt `:facade="true"`. Những điểm cần kiểm tra trước khi bật được liệt kê trong [hướng dẫn về quyền riêng tư của embed](https://github.com/iSPA-tech/ispa-element/blob/main/packages/blade/docs/embed-privacy-migration.md) (tiếng Anh).

## Ngôn ngữ, số và icon

Chuỗi hiển thị theo ngôn ngữ của ứng dụng (đã có sẵn `en` và `vi`). Muốn đổi cách diễn đạt, hãy publish các file này ra:

```bash
php artisan vendor:publish --tag=ispa-element-lang
```

`count` và `stat-tile` định dạng số trên server theo locale của ứng dụng. Kết quả giống với `Intl.NumberFormat` trên trình duyệt.

Icon là một bảng ánh xạ từ tên sang đường dẫn SVG (24 x 24). Package kèm các icon mà chính các component của nó vẽ. Muốn thêm icon khác, hãy publish file config rồi sửa trong `config/ispa-element.php`:

```bash
php artisan vendor:publish --tag=ispa-element-config
```

## Directive Alpine cho trang web

Plugin Alpine còn đăng ký thêm các directive. Chúng hữu ích cả ngoài các component:

| Tên | Mục đích |
| --- | --- |
| `x-ispa-reveal` | Đánh dấu một phần tử nằm dưới màn hình đầu là đang chờ. Khi phần tử cuộn tới, nó hiện ra. Hãy tạo kiểu cho trạng thái chờ bằng các utility `not-print:data-[reveal=pending]:`, để khi in trang không bao giờ có phần bị ẩn. |
| `x-ispa-count` | Định dạng số theo ngôn ngữ của trang. Số đếm tăng dần khi lần đầu cuộn vào tầm nhìn. Modifier `.odometer` làm các cột chữ số lăn như bộ đếm cơ học. |

Nếu bạn dùng plugin mà không cài package Blade, hãy thêm danh sách class của plugin làm một nguồn Tailwind:

```css
@source "../../node_modules/@ispa-tech/element-alpine/dist/classes.txt";
```

Đường dẫn này cũng viết cho file `resources/css/app.css`, theo cùng quy tắc ở phần trên.
