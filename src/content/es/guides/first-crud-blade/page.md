---
title: Tu primer CRUD con Laravel Blade
description: De una aplicación Laravel vacía a una lista de productos que puedes buscar, paginar, añadir, editar y eliminar, con los errores de la validación en los campos.
---

Vas a construir una página para gestionar productos: una tabla con búsqueda y páginas, un diálogo para añadir y editar, y una pregunta antes de eliminar. Laravel genera el HTML de la página, comprueba los datos y los guarda en SQLite. Alpine.js abre los diálogos. No escribes JavaScript propio.

Cada bloque de código de abajo es un archivo completo. Cópialo tal cual. La misma página existe para [Vue](/guides/first-crud-vue) y para [React](/guides/first-crud-react).

Necesitas PHP 8.3 o posterior con las extensiones `intl` y `pdo_sqlite`, Composer y Node.js 22.12 o posterior con npm. Conviene que sepas qué son una ruta, un controlador y una migración.

## 1. Crea el proyecto

```bash
composer create-project laravel/laravel my-products
cd my-products
composer require ispa-tech/element-blade:2026.12.27
npm install
npm install --save-exact alpinejs @ispa-tech/element-alpine@2026.12.27 @ispa-tech/element-tokens@2026.12.27
```

`element-blade` tiene los componentes como etiquetas de Blade, `element-alpine` su comportamiento en el navegador y `element-tokens` sus colores. Los tres deben tener la misma versión. Un proyecto nuevo de Laravel ya trae Tailwind CSS, Vite y una base de datos SQLite.

## 2. Carga los estilos y el script

Sustituye todo el contenido de `resources/css/app.css`:

```css
@import "tailwindcss";
@import "@ispa-tech/element-tokens";
@import "@ispa-tech/element-tokens/dark-variant.css";
/* Tailwind has to read the classes of the components. The paths start at this file. */
@source "../../vendor/ispa-tech/element-blade/resources/views";
@source "../../vendor/ispa-tech/element-blade/src";
@source "../../node_modules/@ispa-tech/element-alpine/dist/classes.txt";
```

Sustituye todo el contenido de `resources/js/app.js`:

```js
import IspaAlpine from '@ispa-tech/element-alpine'
import Alpine from 'alpinejs'

Alpine.plugin(IspaAlpine)
Alpine.start()
```

## 3. Crea la tabla y el modelo

Deja que Laravel genere los archivos:

```bash
php artisan make:model Product --migration --controller
php artisan make:request ProductRequest
```

La migración es el archivo más reciente de `database/migrations`, y su nombre empieza por la fecha de hoy. Sustituye todo el contenido de `database/migrations/*_create_products_table.php`:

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

Sustituye todo el contenido de `app/Models/Product.php`:

```php
<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Product extends Model
{
    protected $fillable = ['name', 'sku', 'price'];
}
```

Sustituye todo el contenido de `database/seeders/DatabaseSeeder.php`. Llena la tabla con unos cuantos ejemplos:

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

Crea la tabla y llénala:

```bash
php artisan migrate --seed
```

## 4. Escribe las reglas, el controlador y las rutas

Sustituye todo el contenido de `app/Http/Requests/ProductRequest.php`. Añadir y editar usan las mismas reglas:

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

Sustituye todo el contenido de `app/Http/Controllers/ProductController.php`:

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

Sustituye todo el contenido de `routes/web.php`:

```php
<?php

use App\Http\Controllers\ProductController;
use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return view('welcome');
});

Route::resource('products', ProductController::class)->only(['index', 'store', 'update', 'destroy']);
```

## 5. Escribe el layout

Crea `resources/views/components/layout.blade.php`. Todas las páginas de tu aplicación pueden ir dentro de él:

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

## 6. Escribe el diálogo

Un mismo componente sirve para añadir y para editar. Crea `resources/views/components/product-dialog.blade.php`:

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

- `form-item` lee por sí mismo los mensajes de Laravel, y cada campo recupera lo que se escribió. No escribes `@error` ni `old()`.
- `novalidate` desactiva las comprobaciones del navegador, así que hay un solo conjunto de reglas, en `ProductRequest`.
- `send-once` hace que un doble clic envíe una sola petición. El formulario que elimina también lo tiene, para que una segunda confirmación en una conexión lenta no envíe nada.

## 7. Escribe la página

Crea `resources/views/products/index.blade.php`:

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

`Number` y `Js` no necesitan importación en una vista, porque Laravel les da nombres cortos.

## 8. Pruébalo

Genera los estilos y el script, y arranca la aplicación:

```bash
npm run build
php artisan serve
```

Abre `http://127.0.0.1:8000/products` y prueba cada estado:

| Haz esto | Verás |
| --- | --- |
| Ve a la página 2, o busca `clock` | La dirección cambia, así que funcionan el botón Atrás, una recarga y un enlace compartido |
| Busca `zzz` | "No match", con una forma de volver |
| Añade un producto con el SKU `P-101` | La página vuelve con el diálogo abierto, el mensaje en el campo SKU y lo que escribiste |
| Edita un producto | El mismo diálogo, ya rellenado |
| Elimina un producto | Primero una pregunta y después un mensaje |

Mientras editas vistas, ejecuta `npm run dev` en una segunda terminal junto a `php artisan serve`. Sin él, ejecuta `npm run build` de nuevo después de cada clase nueva de Tailwind.

**Sobre el estado 422.** Un formulario normal recibe una redirección después de un rechazo, y Laravel lleva los mensajes a la página siguiente. El estado 422 con JSON es para las peticiones de un script que envían `Accept: application/json`. El mismo `ProductRequest` responde a ambos casos.

**Carga y fallos.** Laravel envía páginas terminadas, así que el navegador muestra la carga. Cuando algo falla, Laravel muestra su página para el estado 500. Crea `resources/views/errors/500.blade.php` para sustituirla por una que ofrezca volver a intentarlo:

```blade
<x-layout title="Something went wrong">
    <x-ispa::result status="500" sub-title="Try again in a moment.">
        <x-slot:extra><x-ispa::button variant="primary" :href="url()->current()">Try again</x-ispa::button></x-slot:extra>
    </x-ispa::result>
</x-layout>
```

Con `APP_DEBUG=true` verás en su lugar el informe de error de Laravel. Para indicar en una conexión lenta que una página está en camino, pon esto en el layout:

```blade
<div x-data="{ loading: false }" x-on:beforeunload.window="loading = true" x-on:pageshow.window="loading = false">
    <p role="status" x-cloak x-show="loading" class="fixed inset-x-0 top-0 z-50 bg-primary py-1 text-center text-sm text-on-primary">Loading…</p>
</div>
```

El estilo `[x-cloak] { display: none }` mantiene oculta la línea hasta que Alpine ha arrancado. Añádelo a `resources/css/app.css` si no está.

## Si algo falla

| Lo que ves | Causa |
| --- | --- |
| `Vite manifest not found` | Los estilos no están generados. Ejecuta `npm run build` |
| Componentes sin colores ni espaciado | Una ruta de una línea `@source` de `resources/css/app.css` es incorrecta. Corrígela, ejecuta `php artisan view:clear` y vuelve a compilar |
| `no such table: products` | Ejecuta `php artisan migrate --seed` |
| Los botones no hacen nada | Falta el script: mira `resources/js/app.js` y la consola del navegador |
| `composer require` dice que falta `ext-intl` | Activa la extensión `intl` de PHP |

Hay más en [Solución de problemas](/guides/troubleshooting).

## Siguientes pasos

- **Añade un inicio de sesión** antes de publicarlo. La [documentación de autenticación de Laravel](https://laravel.com/docs/authentication) muestra cómo. Después protege la ruta con el middleware `auth` y comprueba en `authorize()` quién puede hacer qué.
- **Más sobre formularios:** [Formularios y diálogos que guardan](/getting-started/blade#formularios-y-dialogos-que-guardan).
- El [proyecto inicial de Laravel Blade](/starters#laravel-blade) tiene un menú, una segunda página, un filtro, tarjetas en el teléfono y pruebas.
- Define tus propios colores con los [temas](/guides/theming).
