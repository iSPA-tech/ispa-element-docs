---
title: Thêm vào dự án Laravel có sẵn
description: Đưa component Blade vào một trang của ứng dụng Laravel đang chạy, dùng cùng CSS và Alpine sẵn có của bạn, rồi làm tiếp bảng, form và hộp thoại.
---

Ứng dụng của bạn vẫn giữ nguyên. Bạn cài các package, bảo vệ những trang đang có, rồi chuyển đổi một trang. Các trang còn lại có thể chuyển sau, hoặc không cần chuyển.

Các ví dụ dùng một ứng dụng tạo bằng Laravel Breeze, có layout `<x-app-layout>`, có đăng nhập và có trang `/customers` với hai model là `Customer` (`name`, `email`, `city`, `company_id`) và `Company` (`name`). Khi làm theo, bạn thay bằng các tên trong dự án của mình. Nếu muốn bắt đầu từ dự án trống, hãy làm bài [CRUD đầu tiên với Laravel Blade](/guides/first-crud-blade).

## 1. Những gì cần có

- PHP 8.3 trở lên có extension `intl`, và Laravel 12 hoặc 13.
- Tailwind CSS 4.2 trở lên. Lệnh `npm ls tailwindcss` cho biết phiên bản bạn đang dùng.
- Dự án build bằng Vite, và Node.js 22.12 trở lên.
- Git không còn thay đổi nào chưa commit, để bạn so sánh được và quay lại được khi cần.

**Breeze hiện vẫn cài Tailwind CSS 3.** Vì vậy, bạn hãy nâng cấp trước bằng [công cụ của Tailwind](https://tailwindcss.com/docs/upgrade-guide) rồi commit kết quả:

```bash
npx @tailwindcss/upgrade
npm run build
```

Nếu bắt buộc phải ở lại phiên bản 3, bạn chưa dùng được package Blade. Trang [Dùng trong dự án có CSS riêng](/guides/existing-project#phien-ban-tailwind) cho biết những gì dùng được khi không có Tailwind 4.

## 2. Cài đặt

```bash
composer require ispa-tech/element-blade:2026.12.27
npm install --save-exact @ispa-tech/element-alpine@2026.12.27 @ispa-tech/element-tokens@2026.12.27
```

Cả ba package phải có cùng số phiên bản. Riêng Alpine.js thì lấy từ dự án của bạn, vì Breeze và Livewire đều có sẵn. Nếu dự án chưa có, bạn chạy thêm `npm install alpinejs`.

## 3. Thêm CSS

Trong `resources/css/app.css`, đặt các dòng sau ngay bên dưới `@import 'tailwindcss';`:

```css
@import "@ispa-tech/element-tokens";
@import "@ispa-tech/element-tokens/dark-variant.css";
@source "../../vendor/ispa-tech/element-blade/resources/views";
@source "../../vendor/ispa-tech/element-blade/src";
@source "../../node_modules/@ispa-tech/element-alpine/dist/classes.txt";
```

- **Thứ tự các dòng rất quan trọng.** `@theme` của bạn nằm sau những dòng này, nên khi hai bên có biến trùng tên, chẳng hạn `--color-primary`, màu của bạn được ưu tiên.
- **Giữ lại dòng có `src`.** Tailwind không đọc các thư mục mà git bỏ qua, trong đó có `vendor`. Nếu thiếu dòng này, ô chọn ngày sẽ xếp các ngày thành một cột.
- **Các trang của bạn có dùng `dark:` và theo cài đặt của máy không?** Khi có `dark-variant.css`, chúng chuyển sang theo theme của thư viện. Dòng lệnh đặt theme này nằm ở bước 5.
- Bỏ `dark-variant.css` nếu CSS của bạn đã tự khai báo `@custom-variant dark`.

### Rule của bạn cho thẻ HTML không có class

CSS của bạn có những rule như `button { … }`, `input { … }` hay `table { … }` không? Các rule này tác động đến cả component và được ưu tiên hơn kiểu dáng của component. Bạn hãy chuyển nguyên các rule đó vào một khối bao ngoài, còn rule cho các class của riêng bạn thì để nguyên chỗ cũ:

```css
:where(.old-pages) {
  button { background: #a8326b; color: white; border-radius: 999px; padding: 0.5rem 1.25rem; }
  input { border: 2px solid #a8326b; border-radius: 0; padding: 0.5rem 0.75rem; }
  table { width: 100%; border-collapse: collapse; }
  th, td { border: 1px solid #a8326b; padding: 0.75rem; text-align: left; }
}
```

Sau đó, đánh dấu các phần cũ trong layout. Trong `resources/views/layouts/app.blade.php`, bạn thêm class này cho phần điều hướng và `<main>`, trừ những trang đã chuyển đổi:

```blade
<div class="old-pages">
    @include('layouts.navigation')
</div>
```

```blade
<main @class(['old-pages' => ! request()->routeIs('customers.*')])>
    {{ $slot }}
</main>
```

Nếu có layout khác dành cho khách chưa đăng nhập, bạn cũng đặt `old-pages` lên phần nội dung của layout đó. Đừng đặt class này lên `<body>`, vì thông báo và hộp thoại xác nhận được thêm vào cuối `<body>`. Ở đây dùng `@layer base` là chưa đủ, lý do có trong phần [Rule cho thẻ HTML không có class](/guides/existing-project#rule-cho-the-html-khong-co-class).

### Plugin cho form

Breeze còn cài sẵn `@tailwindcss/forms`. Khi có plugin này, checkbox và radio của thư viện không hiện viền focus lúc người dùng di chuyển bằng bàn phím. Bạn thêm đoạn sau vào cuối `app.css`:

```css
@layer components {
  :is(.i-checkbox, .i-radio) input:focus-visible { outline: 2px solid var(--color-focus); outline-offset: 2px; }
}
```

## 4. Thêm script

**Nếu `app.js` của bạn khởi động Alpine**, như trong Breeze, hãy thêm hai dòng có `IspaAlpine` và chỉ giữ một lệnh khởi động:

```js
import IspaAlpine from '@ispa-tech/element-alpine';
import Alpine from 'alpinejs';

window.Alpine = Alpine;

Alpine.plugin(IspaAlpine);
Alpine.start();
```

Các lệnh import khác của bạn vẫn giữ nguyên.

**Nếu Livewire 3 hoặc 4 khởi động Alpine**, bạn không tự import hay khởi động Alpine nữa. Plugin sẽ chờ Alpine của Livewire:

```js
import IspaAlpine from '@ispa-tech/element-alpine';

document.addEventListener('alpine:init', () => window.Alpine.plugin(IspaAlpine));
```

Khi Alpine khởi động sai cách, console sẽ báo cho bạn biết:

| Thông báo | Nguyên nhân | Phần bị hỏng |
| --- | --- | --- |
| `Detected multiple instances of Alpine running` | Livewire đã có một Alpine, còn `app.js` khởi động thêm một Alpine khác | `$wire` không được định nghĩa trong `x-data`, và những component do Livewire thêm vào sau không hoạt động |
| `ispaToast is not defined` và các lỗi tương tự | `Alpine.start()` chạy trước `Alpine.plugin(…)` | Mọi component cần script để xử lý thao tác |
| `Alpine has already been initialized on this page` | `Alpine.start()` chạy hai lần | Không hỏng gì, nếu plugin được đăng ký trước lần khởi động đầu tiên. Bỏ một trong hai lệnh |

## 5. Thêm các phần vào layout

Trong `resources/views/layouts/app.blade.php`, đặt đoạn sau ngay trước `</body>`:

```blade
<x-ispa::strings />
<x-ispa::toast />
@if (session('toast'))
    <div x-data x-init="$ispaToast.success(@js(session('toast')))"></div>
@endif
```

`strings` cung cấp các dòng chữ mà script cần dùng, theo ngôn ngữ của ứng dụng, còn `toast` là nơi hiển thị thông báo. Key trong session được cố ý đặt tên là `toast`, vì Breeze dùng `status` để lưu các mã như `profile-updated`, và nếu dùng chung thì những mã đó sẽ hiện nguyên văn trên màn hình.

**Có dùng `theme-head` hay không** tùy vào chế độ tối của các trang hiện có:

| Trang của bạn | Cách làm |
| --- | --- |
| Chỉ có giao diện sáng | Bỏ cả `<x-ispa::theme-head />` lẫn `<x-ispa::theme-switch />`. Component luôn ở giao diện sáng, kể cả trên máy đang đặt giao diện tối |
| Dùng `dark:` và theo cài đặt của máy | Đặt `<x-ispa::theme-head />` trong `<head>`, trước `@vite` |
| Tự đặt class `dark` trên `<html>` | Bỏ cả hai. Component đổi theo class của bạn |

Nếu trang chỉ có giao diện sáng mà vẫn dùng `theme-head`, người truy cập bằng máy đang đặt giao diện tối sẽ thấy component màu tối trên nền trang sáng.

## 6. Đặt một component vào một trang

Chọn một trang rồi thêm một button. Ở ví dụ này là `resources/views/customers/index.blade.php`:

```blade
<x-ispa::button variant="primary">Add customer</x-ispa::button>
```

```bash
npm run build
php artisan view:clear
```

Button phải có màu nền và góc bo tròn. Nếu chỉ thấy chữ thường, một dòng `@source` đang có đường dẫn sai. Khi button đã đúng, bạn mở một trang cũ, so sánh với ảnh chụp từ trước khi thay đổi, rồi commit.

Trên trang vừa thêm button, các nút, ô nhập và bảng cũ đã mất kiểu dáng, vì trang này không còn nằm trong `old-pages`. Các bước tiếp theo sẽ thay thế chúng. Nếu muốn giữ lại phần nào thêm một thời gian, bạn đặt phần đó trong `<div class="old-pages">`.

## 7. Dùng màu của bạn

Đặt đoạn sau bên dưới `@theme` của bạn trong `resources/css/app.css`, với các giá trị màu của bạn:

```css
@theme static {
  --color-primary: #a8326b;
  --color-primary-hover: #8a2757;
  --color-primary-ink: #a8326b;
  --color-primary-soft: #fdf2f8;
  --color-primary-mark: #a8326b;
  --color-focus: #a8326b;
}
```

`primary` là màu nền của button có chữ trắng. `primary-ink` là màu của chữ, `primary-soft` là màu nền nhạt phía sau chữ đó, còn `primary-mark` là màu của ô checkbox đã chọn. Bạn nên kiểm tra độ tương phản của các màu mình chọn. Trang [Theming](/guides/theming) có đầy đủ tên biến và các giá trị cho giao diện tối.

Nếu dự án đã có `--color-primary`, component sẽ dùng luôn màu đó. Bạn chỉ cần đặt các biến còn lại cho phù hợp.

## 8. Hiển thị bản ghi trong bảng

Controller tìm kiếm và trả về một paginator. Đây là file `app/Http/Controllers/CustomerController.php`:

```php
<?php

namespace App\Http\Controllers;

use App\Http\Requests\CustomerRequest;
use App\Models\Company;
use App\Models\Customer;
use Illuminate\Http\Request;

class CustomerController extends Controller
{
    public function index(Request $request)
    {
        $search = $request->string('search')->trim()->toString();

        $customers = Customer::query()
            ->when($search !== '', fn ($query) => $query->where(fn ($where) => $where
                ->whereLike('name', "%{$search}%")
                ->orWhereLike('email', "%{$search}%")))
            ->orderBy('name')
            ->paginate(10)
            ->withQueryString();

        return view('customers.index', ['customers' => $customers, 'search' => $search]);
    }

    public function create()
    {
        return view('customers.create');
    }

    public function store(CustomerRequest $request)
    {
        $customer = Customer::create($request->validated());

        return to_route('customers.index')->with('toast', "{$customer->name} was saved.");
    }

    /** At most 20 companies for the field of step 13. */
    public function companies(Request $request)
    {
        $search = $request->string('search')->trim()->toString();

        return Company::query()->whereLike('name', "%{$search}%")->orderBy('name')->limit(20)->get(['id', 'name']);
    }
}
```

Các hàm `create`, `store` và `companies` dành cho những bước sau. Riêng class mà `store` cần đến thì bạn tạo ngay bây giờ, và sẽ viết nội dung ở bước 9:

```bash
php artisan make:request CustomerRequest
```

Trong `routes/web.php`, bên trong nhóm có middleware `auth`, thay các route hiện có của khách hàng bằng những route dưới đây. Ở đầu file cần có dòng `use App\Http\Controllers\CustomerController;`, và model `Customer` phải khai báo bốn trường của form trong `$fillable`:

```php
Route::get('/customers', [CustomerController::class, 'index'])->name('customers.index');
Route::get('/customers/create', [CustomerController::class, 'create'])->name('customers.create');
Route::post('/customers', [CustomerController::class, 'store'])->name('customers.store');
Route::get('/companies/search', [CustomerController::class, 'companies'])->name('companies.search');
```

Thay toàn bộ nội dung `resources/views/customers/index.blade.php`:

```blade
<x-app-layout>
    <x-slot name="header"><h2 class="text-xl font-semibold text-gray-800">Customers</h2></x-slot>

    <div class="mx-auto max-w-7xl p-6">
        <div class="flex flex-wrap items-center gap-2">
            <form role="search" action="{{ route('customers.index') }}" class="flex min-w-0 flex-1 gap-2">
                <x-ispa::input name="search" :model-value="$search" class="max-w-sm min-w-0 flex-1" aria-label="Search customers" placeholder="Name or email" />
                <x-ispa::button native-type="submit">Search</x-ispa::button>
            </form>
            <x-ispa::button variant="primary" :href="route('customers.create')">Add customer</x-ispa::button>
        </div>

        <x-ispa::table
            class="mt-4"
            row-key="id"
            :data-source="$customers"
            :columns="[
                ['key' => 'name', 'title' => 'Name', 'dataIndex' => 'name'],
                ['key' => 'email', 'title' => 'Email', 'dataIndex' => 'email'],
                ['key' => 'city', 'title' => 'City', 'dataIndex' => 'city', 'width' => 160],
            ]"
        />
    </div>
</x-app-layout>
```

Bảng tự hiển thị số trang dựa vào paginator. Từ khóa tìm kiếm nằm trong địa chỉ trang, nên nút Back, thao tác tải lại trang và liên kết chia sẻ đều hoạt động, còn `withQueryString()` giữ từ khóa khi chuyển trang. Mỗi lần tìm kiếm, danh sách bắt đầu lại từ trang 1 vì form không gửi số trang.

Bài [CRUD đầu tiên với Laravel Blade](/guides/first-crud-blade#7-viet-trang) có thêm các nút trên từng dòng, nội dung khi danh sách trống, và cách xử lý khi xóa dòng cuối cùng của trang cuối.

## 9. Viết form do Laravel kiểm tra dữ liệu

Thay toàn bộ nội dung `app/Http/Requests/CustomerRequest.php`:

```php
<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class CustomerRequest extends FormRequest
{
    /** The route is behind the login. Ask your policy here if not everyone may add a customer. */
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'email', 'max:255', 'unique:customers'],
            'city' => ['nullable', 'string', 'max:255'],
            'company_id' => ['nullable', 'integer', 'exists:companies,id'],
        ];
    }
}
```

Tạo file `resources/views/components/customer-form.blade.php`. Trang thêm khách hàng dùng form này, và hộp thoại ở bước sau cũng vậy:

```blade
@props(['id' => 'customer-form'])
<x-ispa::form :id="$id" form-key="customer-new" method="post" :action="route('customers.store')" layout="vertical" novalidate send-once>
    <x-ispa::form-item name="name" label="Name" :html-for="$id.'-name'" required>
        <x-ispa::input :id="$id.'-name'" name="name" />
    </x-ispa::form-item>
    <x-ispa::form-item name="email" label="Email" :html-for="$id.'-email'" required>
        <x-ispa::input :id="$id.'-email'" name="email" type="email" />
    </x-ispa::form-item>
    <x-ispa::form-item name="city" label="City" :html-for="$id.'-city'">
        <x-ispa::input :id="$id.'-city'" name="city" />
    </x-ispa::form-item>
    {{ $slot }}
</x-ispa::form>
```

Tạo file `resources/views/customers/create.blade.php`:

```blade
<x-app-layout>
    <x-slot name="header"><h2 class="text-xl font-semibold text-gray-800">Add customer</h2></x-slot>

    <div class="mx-auto max-w-xl p-6">
        <x-customer-form>
            <x-ispa::button native-type="submit" variant="primary">Save</x-ispa::button>
        </x-customer-form>
    </div>
</x-app-layout>
```

Bạn không cần viết `@csrf`, `@error` hay `old()`. Form tự thêm token, `form-item` hiển thị thông báo của Laravel ứng với `name` của nó, và khi dữ liệu không hợp lệ, các trường vẫn giữ nội dung đã nhập. `novalidate` tắt phần kiểm tra của trình duyệt để chỉ còn các quy tắc của bạn. Với form sửa, bạn truyền giá trị cho từng trường bằng `:model-value="$customer->name"`. Nếu form bị trả lại, nội dung người dùng đã nhập vẫn được ưu tiên hơn giá trị này.

## 10. Đưa form vào hộp thoại

Tạo file `resources/views/components/customer-dialog.blade.php`:

```blade
@php
    $refused = \IspaTech\Element\Blade\Support::refused('customer-new');
@endphp
<x-ispa::modal
    id="customer-dialog"
    title="Add customer"
    ok-text="Save"
    ok-form="customer-form"
    opener="add-customer"
    :open="$refused"
    x-on:ispa-cancel="{{ $refused ? 'location.reload()' : '$el.querySelector(`form`).reset()' }}"
>
    <x-customer-form />
</x-ispa::modal>
```

Trong `resources/views/customers/index.blade.php`, thay liên kết "Add customer" bằng nút sau:

```blade
<x-ispa::button id="add-customer" variant="primary" x-data x-on:click="$dispatch('ispa-dialog-open', { id: 'customer-dialog' })">Add customer</x-ispa::button>
```

Đặt hộp thoại bên dưới bảng, trước thẻ `</div>` cuối cùng:

```blade
<x-customer-dialog />
```

Nút OK gửi form, và hộp thoại vẫn mở cho đến khi có phản hồi. Nếu dữ liệu không hợp lệ, Laravel đưa người dùng về lại danh sách, `:open` mở lại hộp thoại và focus nằm ở trường đầu tiên bị lỗi. `Support::refused()` chỉ xét form mang đúng `form-key` này, trong khi `$errors->any()` sẽ mở hộp thoại cả khi lỗi thuộc về một form khác. Sau khi form bị trả lại, nút Cancel tải lại trang, vì chỉ trang mới tải mới không còn các thông báo lỗi.

Nếu mỗi dòng trong danh sách có một hộp thoại sửa riêng, mỗi bản ghi cần một key riêng, như trong bài [CRUD đầu tiên với Laravel Blade](/guides/first-crud-blade#6-viet-hop-thoai).

## 11. Thông báo đã lưu

Phần này đã có sẵn, vì `store` kết thúc bằng `->with('toast', …)` và layout ở bước 5 hiển thị nội dung đó. Khi cần hiện thông báo từ script hoặc từ một thuộc tính, bạn tự gọi như sau:

```blade
<x-ispa::button x-data x-on:click="$ispaToast.success('Copied')">Copy</x-ispa::button>
```

## 12. Cho biết form đang được gửi

| Hành vi | Ai xử lý |
| --- | --- |
| Bấm đúp, hoặc nhấn Enter sau khi bấm, chỉ gửi một yêu cầu | Thư viện, nhờ `send-once` |
| Hộp thoại vẫn mở cho đến khi có phản hồi | Thư viện |
| Người dùng thấy form đang được xử lý | Bạn, theo cách bên dưới. Button không tự thay đổi |
| Cùng một yêu cầu đến hai lần thì chỉ lưu một lần | Server của bạn, chẳng hạn bằng quy tắc `unique` và một unique index |

Trong lúc đang được gửi, form có thuộc tính `data-sending`. Bạn đặt dòng sau vào `customer-form.blade.php`, trước `{{ $slot }}`:

```blade
<p class="hidden text-sm text-ink-muted in-data-sending:block">Saving…</p>
```

`send-once` không chặn được lệnh `form.submit()` trong script của bạn.

## 13. Chọn trong số nhiều bản ghi

`<x-ispa::select show-search :options="$companies" />` tìm kiếm ngay trong trình duyệt. Mọi lựa chọn đều nằm sẵn trong trang, nên cách này phù hợp với khoảng vài trăm lựa chọn.

**Nếu có nhiều bản ghi hơn thì chưa có component nào đáp ứng.** Trong package Blade, cả select lẫn auto-complete đều không tải được lựa chọn từ server của bạn. Cách gần nhất là tự viết một trường gồm ô tìm kiếm và các kết quả ở dạng radio. Tạo file `resources/views/components/company-picker.blade.php`:

```blade
@php
    $chosen = \App\Models\Company::find(old('company_id'), ['id', 'name']);
@endphp
<fieldset
    class="mb-6"
    x-data="{
        found: @js($chosen ? [$chosen] : []),
        picked: @js((string) $chosen?->id),
        note: '',
        latest: 0,
        async search(text) {
            const request = ++this.latest
            const answer = await fetch('{{ route('companies.search') }}?search=' + encodeURIComponent(text), { headers: { Accept: 'application/json' } }).catch(() => null)
            const companies = answer?.ok ? await answer.json() : null
            if (request !== this.latest) return
            const kept = this.found.filter((company) => String(company.id) === this.picked)
            this.found = [...kept, ...(companies ?? []).filter((company) => String(company.id) !== this.picked)]
            this.note = ! companies ? 'The search failed. Try again.' : companies.length ? '' : 'No company has this name.'
        },
    }"
>
    <legend class="mb-1 text-sm">Company</legend>
    <x-ispa::input aria-label="Search companies" placeholder="Type a part of the name" x-on:input.debounce.300ms="search($event.target.value)" x-on:keydown.enter.prevent="" />
    <div class="mt-2 max-h-40 overflow-y-auto">
        <template x-for="company in found" :key="company.id">
            <label class="flex items-center gap-2 py-1 text-sm">
                <input type="radio" name="company_id" :value="company.id" x-model="picked" class="accent-primary text-primary">
                <span x-text="company.name"></span>
            </label>
        </template>
    </div>
    <p role="status" class="text-sm text-ink-muted" x-text="note"></p>
    @error('company_id')<p class="text-sm text-danger-ink">{{ $message }}</p>@enderror
</fieldset>
```

Đặt trường này vào `customer-form.blade.php`, sau trường thành phố:

```blade
<x-company-picker />
```

Form gửi đi id của công ty. Kết quả cũ về muộn không bao giờ thay thế kết quả mới hơn, và công ty đã chọn vẫn nằm trong danh sách khi người dùng tìm từ khóa khác. Trong Vue và React, select đã làm sẵn những việc này, xem phần [Tìm kiếm trên server](/getting-started/vue#tim-kiem-tren-server).

## Giới hạn đã biết

- File `app.css` lớn hơn trước, vì Tailwind ghi vào đó class của mọi component. Trong dự án thử nghiệm, sau khi nén gzip, file này tăng từ 12 kB lên 34 kB, còn script tăng từ 19 kB lên 97 kB.
- Token thêm viền focus cho mọi phần tử chưa có viền riêng, kể cả trên các trang cũ của bạn.
- Package Blade không có component nào tìm trên server trong lúc người dùng gõ, nên bạn phải tự viết trường này như ở bước 13. Bản Blade cũng không có chart.
- Package Blade cần `'unsafe-eval'` trong Content Security Policy, xem [kết quả kiểm tra](/guides/existing-project#content-security-policy).
- Với Livewire, một button có `wire:click` và một ô nhập có `wire:model.live` đã được thử với Livewire 4.4, còn cách khởi động script thì đã thử thêm với Livewire 3. Select hoặc switch nằm trong một component Livewire sẽ mất lựa chọn ở yêu cầu kế tiếp. Vì vậy, bạn hãy đặt nó trong `<div wire:ignore>` và gắn giá trị bằng `x-model="$wire.city"`. Các component khác chưa được thử với Livewire.
- Toàn bộ hướng dẫn này đã được làm theo đúng từng chữ trên Chromium, với Laravel 13, Breeze 2 và SQLite.

Bạn xem thêm ở trang [Trình duyệt được hỗ trợ và giới hạn đã biết](/guides/browser-support).

## Bước tiếp theo

- Chuyển đổi trang kế tiếp bằng cách thêm route của trang đó vào dòng có `routeIs` trong layout. Khi không còn trang cũ nào, bạn xóa khối bao ngoài cùng các rule bên trong.
- **Hỏi lại trước khi xóa, các nút trên từng dòng, danh sách trống:** [CRUD đầu tiên với Laravel Blade](/guides/first-crud-blade).
- **Tìm hiểu thêm về form:** [Form và hộp thoại khi đang lưu](/getting-started/blade#form-va-hop-thoai-khi-dang-luu).
- **Xung đột với CSS của bạn, chế độ tối hoặc chính sách bảo mật:** [Dùng trong dự án có CSS riêng](/guides/existing-project).
- **Gặp lỗi không rõ nguyên nhân:** [Xử lý sự cố](/guides/troubleshooting).
- **Trước khi lên phiên bản mới:** [Nâng cấp](/guides/upgrading).
