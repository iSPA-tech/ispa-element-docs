---
title: CRUD đầu tiên với Laravel Blade
description: Làm một trang danh sách sản phẩm từ ứng dụng Laravel mới, có tìm kiếm, phân trang, thêm, sửa, xóa và hiển thị lỗi kiểm tra dữ liệu ngay tại trường.
---

Trong bài này, bạn sẽ làm một trang quản lý sản phẩm gồm bảng có tìm kiếm và phân trang, hộp thoại dùng để thêm và sửa, cùng bước hỏi lại trước khi xóa. Laravel tạo HTML, kiểm tra dữ liệu và lưu vào SQLite, còn Alpine.js lo việc mở hộp thoại, nên bạn không phải tự viết JavaScript.

Mỗi khối mã dưới đây là một file hoàn chỉnh nên bạn có thể chép nguyên vào dự án. Bài này cũng có bản dành cho [Vue](/guides/first-crud-vue) và [React](/guides/first-crud-react).

Máy của bạn cần có PHP 8.3 trở lên với extension `intl` và `pdo_sqlite`, Composer, và Node.js 22.12 trở lên kèm npm. Bạn cũng nên biết route, controller và migration là gì.

## 1. Tạo dự án

```bash
composer create-project laravel/laravel my-products
cd my-products
composer require ispa-tech/element-blade:2026.12.27
npm install
npm install --save-exact alpinejs @ispa-tech/element-alpine@2026.12.27 @ispa-tech/element-tokens@2026.12.27
```

`element-blade` cung cấp component dưới dạng thẻ Blade, `element-alpine` xử lý thao tác của người dùng trong trình duyệt, còn `element-tokens` chứa bảng màu. Cả ba package phải có cùng số phiên bản. Dự án Laravel mới đã có sẵn Tailwind CSS, Vite và một cơ sở dữ liệu SQLite.

## 2. Nạp CSS và script

Thay toàn bộ nội dung `resources/css/app.css`:

```css
@import "tailwindcss";
@import "@ispa-tech/element-tokens";
@import "@ispa-tech/element-tokens/dark-variant.css";
/* Tailwind has to read the classes of the components. The paths start at this file. */
@source "../../vendor/ispa-tech/element-blade/resources/views";
@source "../../vendor/ispa-tech/element-blade/src";
@source "../../node_modules/@ispa-tech/element-alpine/dist/classes.txt";
```

Thay toàn bộ nội dung `resources/js/app.js`:

```js
import IspaAlpine from '@ispa-tech/element-alpine'
import Alpine from 'alpinejs'

Alpine.plugin(IspaAlpine)
Alpine.start()
```

## 3. Tạo bảng và model

Dùng lệnh của Laravel để tạo các file:

```bash
php artisan make:model Product --migration --controller
php artisan make:request ProductRequest
```

Migration là file mới nhất trong `database/migrations`, tên bắt đầu bằng ngày hôm nay. Thay toàn bộ nội dung `database/migrations/*_create_products_table.php`:

```php
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('products', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('sku')->unique();
            $table->decimal('price', 10, 2);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('products');
    }
};
```

Thay toàn bộ nội dung `app/Models/Product.php`:

```php
<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Product extends Model
{
    protected $fillable = ['name', 'sku', 'price'];
}
```

Thay toàn bộ nội dung `database/seeders/DatabaseSeeder.php`. File này thêm vài sản phẩm mẫu vào bảng:

```php
<?php

namespace Database\Seeders;

use App\Models\Product;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $names = ['Desk lamp', 'Office chair', 'Notebook', 'Pencil case', 'Wall clock', 'Book stand', 'Paper tray', 'Whiteboard'];

        foreach ($names as $index => $name) {
            Product::create(['name' => $name, 'sku' => 'P-'.(101 + $index), 'price' => 12.5 + $index * 4]);
        }
    }
}
```

Tạo bảng và thêm dữ liệu mẫu:

```bash
php artisan migrate --seed
```

## 4. Viết quy tắc, controller và route

Thay toàn bộ nội dung `app/Http/Requests/ProductRequest.php`. Các quy tắc trong file này dùng cho cả thêm và sửa:

```php
<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class ProductRequest extends FormRequest
{
    /** Everyone may, because this application has no login. Put your check here when it has one. */
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'name' => ['required', 'string', 'max:255'],
            // The SKU of the product itself does not count as used.
            'sku' => ['required', 'string', 'max:255', Rule::unique('products')->ignore($this->route('product'))],
            'price' => ['required', 'numeric', 'min:0', 'max:99999999'],
        ];
    }

    public function messages(): array
    {
        return [
            'name.required' => 'Enter a name.',
            'sku.required' => 'Enter a SKU.',
            'sku.unique' => 'Another product already has this SKU.',
            'price.required' => 'Enter a price.',
        ];
    }
}
```

Thay toàn bộ nội dung `app/Http/Controllers/ProductController.php`:

```php
<?php

namespace App\Http\Controllers;

use App\Http\Requests\ProductRequest;
use App\Models\Product;
use Illuminate\Http\Request;

class ProductController extends Controller
{
    public function index(Request $request)
    {
        $search = $request->string('search')->trim()->toString();

        $products = Product::query()
            ->when($search !== '', fn ($query) => $query->where(fn ($where) => $where
                ->whereLike('name', "%{$search}%")
                ->orWhereLike('sku', "%{$search}%")))
            ->orderByDesc('id')
            ->paginate(5)
            ->withQueryString(); // the links of the pages keep the search

        // The last row of the last page was deleted: go to the page before it, and take the message along.
        if ($products->currentPage() > $products->lastPage()) {
            $request->session()->reflash();

            return redirect($products->url($products->lastPage()));
        }

        return view('products.index', ['products' => $products, 'search' => $search]);
    }

    public function store(ProductRequest $request)
    {
        $product = Product::create($request->validated());

        return to_route('products.index')->with('status', "{$product->name} was saved.");
    }

    public function update(ProductRequest $request, Product $product)
    {
        $product->update($request->validated());

        return back()->with('status', "{$product->name} was saved.");
    }

    public function destroy(Product $product)
    {
        $product->delete();

        return back()->with('status', "{$product->name} was deleted.");
    }
}
```

Thay toàn bộ nội dung `routes/web.php`:

```php
<?php

use App\Http\Controllers\ProductController;
use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return view('welcome');
});

Route::resource('products', ProductController::class)->only(['index', 'store', 'update', 'destroy']);
```

## 5. Viết layout

Tạo file `resources/views/components/layout.blade.php`. Mọi trang của ứng dụng đều có thể dùng layout này:

```blade
@props(['title'])
<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>{{ $title }}</title>
    {{-- Applies the stored theme before the page is painted. --}}
    <x-ispa::theme-head />
    @vite(['resources/css/app.css', 'resources/js/app.js'])
</head>
<body class="bg-bg text-ink">
    <main class="mx-auto max-w-4xl px-4 py-8">
        <div class="flex flex-wrap items-center gap-3">
            <h1 class="mr-auto text-2xl font-semibold">{{ $title }}</h1>
            <x-ispa::theme-switch variant="toggle" />
            {{ $actions ?? '' }}
        </div>
        {{ $slot }}
    </main>

    {{-- The texts of the question before a delete, and the place of the messages. --}}
    <x-ispa::strings />
    <x-ispa::toast />
    @if (session('status'))
        <div x-data x-init="$ispaToast.success(@js(session('status')))"></div>
    @endif
</body>
</html>
```

## 6. Viết hộp thoại

Việc thêm và sửa dùng chung một component. Tạo file `resources/views/components/product-dialog.blade.php`:

```blade
{{-- Without a product it adds one. `opener` is the id of the button that opens it: the focus goes back there. --}}
@props(['product' => null, 'opener'])
@php
    // Every dialog of the page has the same field names. The key keeps their messages and typed values apart.
    $key = 'product-'.($product?->id ?? 'new');
    // Laravel refused the form of this dialog: the page comes back with the dialog open.
    $refused = \IspaTech\Element\Blade\Support::refused($key);
    // Cancel drops what was typed. After a refusal, only a fresh page is without the messages.
    $cancel = $refused ? 'location.reload()' : '$el.querySelector("form").reset()';
@endphp
<x-ispa::modal
    :id="'dialog-'.$key"
    :title="$product ? 'Edit product' : 'Add product'"
    ok-text="Save"
    :ok-form="'form-'.$key"
    :open="$refused"
    :opener="$opener"
    x-on:ispa-cancel="{{ $cancel }}"
>
    <x-ispa::form
        :id="'form-'.$key"
        :form-key="$key"
        :method="$product ? 'put' : 'post'"
        :action="$product ? route('products.update', $product) : route('products.store')"
        layout="vertical"
        novalidate
        send-once
    >
        <x-ispa::form-item name="name" label="Name" :html-for="$key.'-name'" required>
            <x-ispa::input :id="$key.'-name'" name="name" :model-value="$product?->name" />
        </x-ispa::form-item>
        <x-ispa::form-item name="sku" label="SKU" :html-for="$key.'-sku'" required>
            <x-ispa::input :id="$key.'-sku'" name="sku" :model-value="$product?->sku" />
        </x-ispa::form-item>
        <x-ispa::form-item name="price" label="Price" :html-for="$key.'-price'" required>
            <x-ispa::input-number :id="$key.'-price'" name="price" :precision="2" :model-value="$product?->price" />
        </x-ispa::form-item>
    </x-ispa::form>
</x-ispa::modal>
```

- `form-item` tự đọc thông báo lỗi của Laravel và mỗi trường tự lấy lại nội dung đã nhập, nên bạn không cần viết `@error` hay `old()`.
- `novalidate` tắt phần kiểm tra có sẵn của trình duyệt. Nhờ vậy chỉ còn một bộ quy tắc duy nhất, nằm trong `ProductRequest`.
- Nhờ `send-once`, dù người dùng bấm đúp thì cũng chỉ có một yêu cầu được gửi. Form xóa cũng có thuộc tính này, để khi mạng chậm mà người dùng xác nhận thêm lần nữa thì không có gì được gửi thêm.

## 7. Viết trang

Tạo file `resources/views/products/index.blade.php`:

```blade
<x-layout title="Products">
    <x-slot:actions>
        <x-ispa::button id="add-product" variant="primary" x-data x-on:click="$dispatch('ispa-dialog-open', { id: 'dialog-product-new' })">Add product</x-ispa::button>
    </x-slot:actions>

    <form role="search" action="{{ route('products.index') }}" class="mt-6 flex gap-2">
        <x-ispa::input name="search" :model-value="$search" class="min-w-0 flex-1" aria-label="Search products" placeholder="Name or SKU" />
        <x-ispa::button native-type="submit">Search</x-ispa::button>
    </form>

    @if ($products->isNotEmpty())
        <p class="mt-4 text-sm text-ink-muted">Number of products: {{ $products->total() }}</p>

        {{-- The table takes the paginator as it is, and draws the page numbers from it. --}}
        <x-ispa::table
            class="mt-2"
            row-key="id"
            :data-source="$products"
            :columns="[
                ['title' => 'Product', 'key' => 'product'],
                ['title' => 'Price', 'key' => 'price', 'width' => 110, 'align' => 'right'],
                ['title' => 'Actions', 'key' => 'actions', 'width' => 150, 'align' => 'right'],
            ]"
        >
            @ispaCell('product')
                <span class="block font-medium">{{ $record->name }}</span>
                <span class="block text-sm text-ink-muted">{{ $record->sku }}</span>
            @endIspaCell
            @ispaCell('price')
                {{ Number::currency($record->price) }}
            @endIspaCell
            @ispaCell('actions')
                <x-ispa::button :id="'edit-'.$record->id" variant="text" size="sm" :aria-label="'Edit '.$record->name" x-data x-on:click="$dispatch('ispa-dialog-open', { id: 'dialog-product-{{ $record->id }}' })">Edit</x-ispa::button>
                <x-ispa::form method="delete" :action="route('products.destroy', $record)" class="inline" x-data send-once>
                    <x-ispa::button native-type="submit" variant="text" size="sm" danger :aria-label="'Delete '.$record->name" x-ispa-confirm.danger="{{ Js::from('Delete '.$record->name.'?') }}">Delete</x-ispa::button>
                </x-ispa::form>
            @endIspaCell
        </x-ispa::table>

        @foreach ($products as $product)
            <x-product-dialog :product="$product" :opener="'edit-'.$product->id" />
        @endforeach
    @elseif ($search !== '')
        <x-ispa::empty class="mt-8" title="No match" description="No product has this name or SKU.">
            <x-slot:action><x-ispa::button :href="route('products.index')">Show all products</x-ispa::button></x-slot:action>
        </x-ispa::empty>
    @else
        <x-ispa::empty class="mt-8" title="No products yet" description="Add the first one with the button at the top." />
    @endif

    <x-product-dialog opener="add-product" />
</x-layout>
```

Trong view, bạn không cần import `Number` và `Js` vì Laravel đã đặt sẵn tên ngắn cho hai class này.

## 8. Dùng thử

Build CSS và script, rồi khởi động ứng dụng:

```bash
npm run build
php artisan serve
```

Mở `http://127.0.0.1:8000/products` rồi thử lần lượt từng trường hợp:

| Thao tác | Kết quả |
| --- | --- |
| Sang trang 2, hoặc tìm `clock` | Địa chỉ trang thay đổi theo, nên nút Back, thao tác tải lại trang và liên kết chia sẻ đều hoạt động |
| Tìm `zzz` | Hiện "No match" kèm nút quay lại danh sách đầy đủ |
| Thêm sản phẩm với SKU `P-101` | Trang tải lại với hộp thoại đang mở, thông báo lỗi ở trường SKU và nội dung đã nhập vẫn còn |
| Sửa một sản phẩm | Vẫn là hộp thoại đó, đã điền sẵn dữ liệu |
| Xóa một sản phẩm | Trang hỏi lại trước khi xóa, xóa xong thì hiện thông báo |

Trong lúc sửa view, bạn nên chạy `npm run dev` ở cửa sổ terminal thứ hai, song song với `php artisan serve`. Nếu không, mỗi lần thêm class Tailwind mới bạn phải chạy lại `npm run build`.

**Về status 422.** Với form thông thường có dữ liệu không hợp lệ, Laravel chuyển hướng và mang các thông báo lỗi sang trang tiếp theo. Status 422 kèm JSON chỉ dùng cho yêu cầu do script gửi với `Accept: application/json`. Cùng một `ProductRequest` xử lý được cả hai trường hợp.

**Khi đang tải và khi có lỗi.** Laravel gửi về trang HTML hoàn chỉnh, nên chính trình duyệt sẽ cho người dùng biết trang đang tải. Còn khi có lỗi, Laravel hiển thị trang mặc định của status 500. Bạn có thể tạo view `resources/views/errors/500.blade.php` để thay bằng một trang có nút thử lại:

```blade
<x-layout title="Something went wrong">
    <x-ispa::result status="500" sub-title="Try again in a moment.">
        <x-slot:extra><x-ispa::button variant="primary" :href="url()->current()">Try again</x-ispa::button></x-slot:extra>
    </x-ispa::result>
</x-layout>
```

Nếu `APP_DEBUG=true`, bạn sẽ thấy trang báo lỗi chi tiết của Laravel chứ không thấy trang này. Để người dùng mạng chậm biết trang đang được tải, hãy thêm đoạn sau vào layout:

```blade
<div x-data="{ loading: false }" x-on:beforeunload.window="loading = true" x-on:pageshow.window="loading = false">
    <p role="status" x-cloak x-show="loading" class="fixed inset-x-0 top-0 z-50 bg-primary py-1 text-center text-sm text-on-primary">Loading…</p>
</div>
```

Quy tắc `[x-cloak] { display: none }` giữ cho dòng chữ này ẩn đến khi Alpine khởi động xong. Nếu `resources/css/app.css` chưa có quy tắc đó, bạn hãy thêm vào.

## Khi có lỗi

| Hiện tượng | Nguyên nhân và cách xử lý |
| --- | --- |
| `Vite manifest not found` | Chưa build CSS và script. Chạy `npm run build` |
| Component không có màu hoặc khoảng cách | Một dòng `@source` trong `resources/css/app.css` có đường dẫn sai. Sửa lại, chạy `php artisan view:clear` rồi build lại |
| `no such table: products` | Chạy `php artisan migrate --seed` |
| Bấm nút nhưng không có gì xảy ra | Script chưa được nạp. Kiểm tra `resources/js/app.js` và console của trình duyệt |
| `composer require` báo thiếu `ext-intl` | Bật extension `intl` của PHP |

Bạn xem thêm các trường hợp khác ở trang [Xử lý sự cố](/guides/troubleshooting).

## Bước tiếp theo

- **Thêm đăng nhập** trước khi đưa ứng dụng lên mạng, theo [tài liệu về xác thực của Laravel](https://laravel.com/docs/authentication). Sau đó, đặt route sau middleware `auth` và dùng `authorize()` để kiểm tra ai được làm gì.
- **Tìm hiểu thêm về form** ở phần [Form và hộp thoại khi đang lưu](/getting-started/blade#form-va-hop-thoai-khi-dang-luu).
- [Starter kit cho Laravel Blade](/starters#laravel-blade) có thêm menu, trang thứ hai, bộ lọc, danh sách dạng thẻ trên điện thoại và các bài test.
- Đổi sang màu của bạn theo hướng dẫn ở trang [Theming](/guides/theming).
