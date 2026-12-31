---
title: Your first CRUD with Laravel Blade
description: From an empty Laravel application to a list of products that you can search, page, add, edit and delete, with the errors of the validation at the fields.
---

You build one page that manages products: a table with search and pages, a dialog to add and edit, and a question before a delete. Laravel draws the page, checks the input and stores it in SQLite. Alpine.js opens the dialogs. You write no JavaScript of your own.

Every code block below is a complete file. Copy it as it is. The same page is there for [Vue](/guides/first-crud-vue) and [React](/guides/first-crud-react).

You need PHP 8.3 or later with the extensions `intl` and `pdo_sqlite`, Composer, and Node.js 22.12 or later with npm. You should know what a route, a controller and a migration are.

## 1. Create the project

```bash
composer create-project laravel/laravel my-products
cd my-products
composer require ispa-tech/element-blade:2026.12.27
npm install
npm install --save-exact alpinejs @ispa-tech/element-alpine@2026.12.27 @ispa-tech/element-tokens@2026.12.27
```

`element-blade` has the components as Blade tags, `element-alpine` their behaviour in the browser, and `element-tokens` their colours. The three must have the same version. A new Laravel project already has Tailwind CSS, Vite and an SQLite database.

## 2. Load the styles and the script

Replace everything in `resources/css/app.css`:

```css
@import "tailwindcss";
@import "@ispa-tech/element-tokens";
@import "@ispa-tech/element-tokens/dark-variant.css";
/* Tailwind has to read the classes of the components. The paths start at this file. */
@source "../../vendor/ispa-tech/element-blade/resources/views";
@source "../../vendor/ispa-tech/element-blade/src";
@source "../../node_modules/@ispa-tech/element-alpine/dist/classes.txt";
```

Replace everything in `resources/js/app.js`:

```js
import IspaAlpine from '@ispa-tech/element-alpine'
import Alpine from 'alpinejs'

Alpine.plugin(IspaAlpine)
Alpine.start()
```

## 3. Create the table and the model

Let Laravel make the files:

```bash
php artisan make:model Product --migration --controller
php artisan make:request ProductRequest
```

The migration is the newest file in `database/migrations`, and its name starts with the date of today. Replace everything in `database/migrations/*_create_products_table.php`:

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

Replace everything in `app/Models/Product.php`:

```php
<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Product extends Model
{
    protected $fillable = ['name', 'sku', 'price'];
}
```

Replace everything in `database/seeders/DatabaseSeeder.php`. It fills the table with a few examples:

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

Create the table and fill it:

```bash
php artisan migrate --seed
```

## 4. Write the rules, the controller and the routes

Replace everything in `app/Http/Requests/ProductRequest.php`. Adding and editing use the same rules:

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

Replace everything in `app/Http/Controllers/ProductController.php`:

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

Replace everything in `routes/web.php`:

```php
<?php

use App\Http\Controllers\ProductController;
use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return view('welcome');
});

Route::resource('products', ProductController::class)->only(['index', 'store', 'update', 'destroy']);
```

## 5. Write the layout

Create `resources/views/components/layout.blade.php`. Every page of your application can stand in it:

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

## 6. Write the dialog

One component adds and edits. Create `resources/views/components/product-dialog.blade.php`:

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

- `form-item` reads the messages of Laravel by itself, and a field takes back what was typed. You do not write `@error` or `old()`.
- `novalidate` turns the checks of the browser off, so there is one set of rules, in `ProductRequest`.
- `send-once` lets a double click send one request. The form that deletes has it too, so that a second confirmation on a slow connection sends nothing.

## 7. Write the page

Create `resources/views/products/index.blade.php`:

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

`Number` and `Js` need no import in a view, because Laravel gives them short names.

## 8. Try it

Build the styles and the script, and start the application:

```bash
npm run build
php artisan serve
```

Open `http://127.0.0.1:8000/products`, and try each state:

| Do this | You see |
| --- | --- |
| Go to page 2, or search for `clock` | The address changes, so Back, a reload and a shared link work |
| Search for `zzz` | "No match" with a way back |
| Add a product with the SKU `P-101` | The page comes back with the dialog open, the message at the field SKU, and what you typed |
| Edit a product | The same dialog, filled in |
| Delete a product | A question first, then a message |

While you edit views, run `npm run dev` in a second terminal beside `php artisan serve`. Without it, run `npm run build` again after each new Tailwind class.

**About the status 422.** A normal form gets a redirect after a refusal, and Laravel carries the messages to the next page. The status 422 with JSON is for requests of a script that send `Accept: application/json`. The same `ProductRequest` answers both.

**Loading and failing.** Laravel sends finished pages, so the browser shows the loading. When something fails, Laravel shows its page for the status 500. Create `resources/views/errors/500.blade.php` to replace it with one that offers another try:

```blade
<x-layout title="Something went wrong">
    <x-ispa::result status="500" sub-title="Try again in a moment.">
        <x-slot:extra><x-ispa::button variant="primary" :href="url()->current()">Try again</x-ispa::button></x-slot:extra>
    </x-ispa::result>
</x-layout>
```

With `APP_DEBUG=true` you see the error report of Laravel instead. To show on a slow connection that a page is on its way, put this into the layout:

```blade
<div x-data="{ loading: false }" x-on:beforeunload.window="loading = true" x-on:pageshow.window="loading = false">
    <p role="status" x-cloak x-show="loading" class="fixed inset-x-0 top-0 z-50 bg-primary py-1 text-center text-sm text-on-primary">Loading…</p>
</div>
```

The style `[x-cloak] { display: none }` keeps the line hidden until Alpine has started. Add it to `resources/css/app.css` if it is not there.

## If something is wrong

| What you see | Reason |
| --- | --- |
| `Vite manifest not found` | The styles are not built. Run `npm run build` |
| Components without colours or spacing | A path of an `@source` line in `resources/css/app.css` is wrong. Correct it, run `php artisan view:clear`, and build again |
| `no such table: products` | Run `php artisan migrate --seed` |
| Buttons do nothing | The script is missing: look at `resources/js/app.js` and at the console of the browser |
| `composer require` says that `ext-intl` is missing | Turn on the PHP extension `intl` |

More is in [Troubleshooting](/guides/troubleshooting).

## Next steps

- **Add a login** before you put this online. The [authentication documentation of Laravel](https://laravel.com/docs/authentication) shows how. Then put the route behind the `auth` middleware, and check in `authorize()` who may do what.
- **More on forms:** [Forms and dialogs that save](/getting-started/blade#forms-and-dialogs-that-save).
- The [Laravel Blade starter](/starters#laravel-blade) has a menu, a second page, a filter, cards on a phone and tests.
- Set your own colours with [theming](/guides/theming).
