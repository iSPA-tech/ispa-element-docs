---
title: Añádela a un proyecto Laravel existente
description: Pon los componentes de Blade en una página de una aplicación Laravel en funcionamiento, junto a tu propio CSS y tu propio Alpine, y continúa desde ahí con una tabla, un formulario y un diálogo.
---

Tu aplicación se queda como está. Añades los paquetes, proteges las páginas que tienes y migras una página. Las demás puedes migrarlas más tarde, o nunca.

Los ejemplos usan una aplicación creada con Laravel Breeze: el layout `<x-app-layout>`, un inicio de sesión y una página `/customers` con el modelo `Customer` (`name`, `email`, `city`, `company_id`) y el modelo `Company` (`name`). Pon tus propios nombres en su lugar. Para empezar con un proyecto vacío, sigue [Tu primer CRUD con Laravel Blade](/guides/first-crud-blade).

## 1. Lo que necesitas

- PHP 8.3 o posterior con la extensión `intl`, y Laravel 12 o 13.
- Tailwind CSS 4.2 o posterior. `npm ls tailwindcss` muestra tu versión.
- Una compilación con Vite, y Node.js 22.12 o posterior.
- Un repositorio git sin cambios pendientes, para que puedas comparar y volver atrás.

**Breeze todavía instala Tailwind CSS 3.** Actualízalo primero con la [herramienta de Tailwind](https://tailwindcss.com/docs/upgrade-guide) y haz un commit con el resultado:

```bash
npx @tailwindcss/upgrade
npm run build
```

Si tienes que quedarte en la versión 3, el paquete de Blade todavía no es para ti. [Intégrala en un proyecto con su propio CSS](/guides/existing-project#versiones-de-tailwind) muestra qué funciona sin Tailwind 4.

## 2. Instala los paquetes

```bash
composer require ispa-tech/element-blade:2026.12.27
npm install --save-exact @ispa-tech/element-alpine@2026.12.27 @ispa-tech/element-tokens@2026.12.27
```

Los tres paquetes deben tener la misma versión. Alpine.js viene de tu proyecto: Breeze y Livewire lo traen. Si el tuyo no lo tiene, ejecuta también `npm install alpinejs`.

## 3. Añade el CSS

En `resources/css/app.css`, pon estas líneas justo después de `@import 'tailwindcss';`:

```css
@import "@ispa-tech/element-tokens";
@import "@ispa-tech/element-tokens/dark-variant.css";
@source "../../vendor/ispa-tech/element-blade/resources/views";
@source "../../vendor/ispa-tech/element-blade/src";
@source "../../node_modules/@ispa-tech/element-alpine/dist/classes.txt";
```

- **El orden importa.** Tu propio `@theme` va después de estas líneas, así que tus colores prevalecen cuando ambos tienen el mismo nombre, como `--color-primary`.
- **Conserva la línea con `src`.** Tailwind no lee las carpetas que git ignora, y `vendor` es una de ellas. Sin esa línea, un selector de fecha muestra sus días en una sola columna.
- **¿Tus páginas usan `dark:` y siguen la configuración del equipo?** Con `dark-variant.css` siguen en su lugar el tema de la biblioteca. El paso 5 tiene la línea que lo define.
- Omite `dark-variant.css` si tu CSS tiene su propio `@custom-variant dark`.

### Tus reglas para elementos sin clase

¿Tu CSS tiene reglas como `button { … }`, `input { … }` o `table { … }`? También llegan a los componentes y prevalecen sobre sus estilos. Mueve estas reglas, sin cambiarlas, a un contenedor. Las reglas para tus propias clases se quedan donde están:

```css
:where(.old-pages) {
  button { background: #a8326b; color: white; border-radius: 999px; padding: 0.5rem 1.25rem; }
  input { border: 2px solid #a8326b; border-radius: 0; padding: 0.5rem 0.75rem; }
  table { width: 100%; border-collapse: collapse; }
  th, td { border: 1px solid #a8326b; padding: 0.75rem; text-align: left; }
}
```

Después marca las partes antiguas en el layout. En `resources/views/layouts/app.blade.php`, la navegación y `<main>` reciben la clase, y las páginas que migras no:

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

Si tienes otro layout para los visitantes sin sesión, pon `old-pages` también en su contenido. No pongas la clase en `<body>`: los mensajes y las preguntas se insertan al final de ese elemento. `@layer base` no es suficiente aquí; consulta [Reglas para elementos sin clase](/guides/existing-project#reglas-para-elementos-sin-clase).

### El plugin de formularios

Breeze también trae `@tailwindcss/forms`. Con él, un checkbox y un radio de la biblioteca no muestran el contorno de foco al usar el teclado. Añade esto al final de `app.css`:

```css
@layer components {
  :is(.i-checkbox, .i-radio) input:focus-visible { outline: 2px solid var(--color-focus); outline-offset: 2px; }
}
```

## 4. Añade el script

**Tu `app.js` inicia Alpine**, como con Breeze. Añade las dos líneas de `IspaAlpine` y conserva el único inicio:

```js
import IspaAlpine from '@ispa-tech/element-alpine';
import Alpine from 'alpinejs';

window.Alpine = Alpine;

Alpine.plugin(IspaAlpine);
Alpine.start();
```

Tus demás importaciones se quedan.

**Livewire 3 o 4 inicia Alpine.** No importes ni inicies Alpine tú mismo. El plugin espera al Alpine de Livewire:

```js
import IspaAlpine from '@ispa-tech/element-alpine';

document.addEventListener('alpine:init', () => window.Alpine.plugin(IspaAlpine));
```

La consola te avisa cuando el inicio es incorrecto:

| Mensaje | Causa | Qué deja de funcionar |
| --- | --- | --- |
| `Detected multiple instances of Alpine running` | Livewire trae un Alpine y `app.js` inicia otro | `$wire` no está definido en un `x-data`, y los componentes que Livewire añade después no funcionan |
| `ispaToast is not defined` y similares | `Alpine.start()` se ejecuta antes que `Alpine.plugin(…)` | Todos los componentes con comportamiento |
| `Alpine has already been initialized on this page` | `Alpine.start()` se ejecuta dos veces | Nada, si el plugin se registró antes del primer inicio. Elimina uno de los dos |

## 5. Añade las partes del layout

En `resources/views/layouts/app.blade.php`, pon esto antes de `</body>`:

```blade
<x-ispa::strings />
<x-ispa::toast />
@if (session('toast'))
    <div x-data x-init="$ispaToast.success(@js(session('toast')))"></div>
@endif
```

`strings` proporciona los textos de los scripts en el idioma de tu aplicación, y `toast` es el lugar donde aparecen los mensajes. El nombre `toast` para la sesión es intencionado: Breeze guarda en `status` códigos como `profile-updated`, y esos códigos se mostrarían tal cual.

**El componente del tema** depende del modo oscuro de tus páginas:

| Tus páginas | Qué hacer |
| --- | --- |
| Solo tienen modo claro | Omite `<x-ispa::theme-head />` y `<x-ispa::theme-switch />`. Los componentes se quedan claros, también en un equipo en modo oscuro |
| Usan `dark:` y siguen la configuración del equipo | Pon `<x-ispa::theme-head />` en `<head>`, antes de `@vite` |
| Ponen ellas mismas la clase `dark` en `<html>` | Omite ambos. Los componentes siguen tu clase |

Con `theme-head` en páginas que solo tienen modo claro, un visitante con un equipo en modo oscuro ve componentes oscuros en una página clara.

## 6. Pon un componente en una página

Elige una página y añade un botón. Aquí es `resources/views/customers/index.blade.php`:

```blade
<x-ispa::button variant="primary">Add customer</x-ispa::button>
```

```bash
npm run build
php artisan view:clear
```

El botón tiene un color de relleno y las esquinas redondeadas. Si se ve como texto simple, una ruta de una línea `@source` es incorrecta. Ahora compara una página antigua con una captura anterior y haz un commit.

En esta página, tu botón, tu campo y tu tabla antiguos han perdido su aspecto, porque la página ya no está dentro de `old-pages`. Los pasos siguientes los sustituyen. Para conservar alguno más tiempo, envuélvelo en `<div class="old-pages">`.

## 7. Usa tus colores

Pon esto después de tu propio `@theme` en `resources/css/app.css`, con tus valores:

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

`primary` es el relleno de un botón y lleva texto blanco. `primary-ink` es texto en tu color, `primary-soft` es un relleno claro detrás de ese texto y `primary-mark` es una casilla marcada. Comprueba el contraste de tus propios valores. [Temas](/guides/theming) tiene todos los nombres y los valores para páginas oscuras.

Si tu proyecto ya tiene un `--color-primary`, los componentes lo usan. Define los demás nombres para que combinen con él.

## 8. Muestra registros en una tabla

El controlador busca y entrega un paginador. Este es `app/Http/Controllers/CustomerController.php`:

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

Los métodos `create`, `store` y `companies` corresponden a los pasos siguientes. Crea ahora la clase que necesita `store`, y complétala en el paso 9:

```bash
php artisan make:request CustomerRequest
```

En `routes/web.php`, dentro del grupo con el middleware `auth`, estas rutas ocupan el lugar de las que tienes ahora para los clientes. El archivo necesita `use App\Http\Controllers\CustomerController;` al principio, y el modelo `Customer` tiene que admitir los cuatro campos en su `$fillable`:

```php
Route::get('/customers', [CustomerController::class, 'index'])->name('customers.index');
Route::get('/customers/create', [CustomerController::class, 'create'])->name('customers.create');
Route::post('/customers', [CustomerController::class, 'store'])->name('customers.store');
Route::get('/companies/search', [CustomerController::class, 'companies'])->name('companies.search');
```

Sustituye todo el contenido de `resources/views/customers/index.blade.php`:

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

La tabla obtiene los números de página del paginador. La búsqueda está en la dirección, así que el botón Atrás, una recarga y un enlace compartido funcionan, y `withQueryString()` la conserva cuando cambia la página. Una búsqueda vuelve a empezar en la página 1, porque el formulario no envía ninguna página.

[Tu primer CRUD](/guides/first-crud-blade#7-escribe-la-pagina) muestra botones en una fila, un texto para una lista vacía y qué hacer cuando se elimina la última fila de la última página.

## 9. Escribe un formulario que Laravel valida

Sustituye todo el contenido de `app/Http/Requests/CustomerRequest.php`:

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

Crea `resources/views/components/customer-form.blade.php`. Lo usan la página y, más adelante, el diálogo:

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

Crea `resources/views/customers/create.blade.php`:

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

No escribes `@csrf`, ni `@error`, ni `old()`. El formulario escribe el token, `form-item` muestra el mensaje de Laravel para su `name`, y después de un rechazo el campo tiene lo que se escribió. `novalidate` desactiva las comprobaciones del navegador, así que solo se aplican tus reglas. En un formulario de edición, da a cada campo su valor con `:model-value="$customer->name"`; después de un rechazo, lo que se escribió sigue teniendo prioridad.

## 10. Pon el formulario en un diálogo

Crea `resources/views/components/customer-dialog.blade.php`:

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

En `resources/views/customers/index.blade.php`, este botón ocupa el lugar del enlace "Add customer":

```blade
<x-ispa::button id="add-customer" variant="primary" x-data x-on:click="$dispatch('ispa-dialog-open', { id: 'customer-dialog' })">Add customer</x-ispa::button>
```

Pon el diálogo debajo de la tabla, antes del último `</div>`:

```blade
<x-customer-dialog />
```

OK envía el formulario, y el diálogo sigue abierto hasta que llega la respuesta. Después de un rechazo, Laravel devuelve a la persona a la lista, `:open` abre de nuevo el diálogo y el foco está en el primer campo rechazado. `Support::refused()` pregunta por el formulario con ese `form-key`. `$errors->any()` abriría el diálogo también con los errores de cualquier otro formulario. Después de un rechazo, Cancel vuelve a cargar la página, porque solo una página recién cargada está libre de los mensajes.

Una lista con un diálogo de edición por fila necesita una clave por registro, como en [Tu primer CRUD](/guides/first-crud-blade#6-escribe-el-dialogo).

## 11. Informa de que se guardó

Esto ya está hecho: `store` termina con `->with('toast', …)`, y el layout del paso 5 lo muestra. En un script o en un atributo, lanza tú el mensaje:

```blade
<x-ispa::button x-data x-on:click="$ispaToast.success('Copied')">Copy</x-ispa::button>
```

## 12. Muestra que el formulario se está enviando

| Qué | Quién se encarga |
| --- | --- |
| Un doble clic, o Enter después de un clic, envía una sola petición | La biblioteca, con `send-once` |
| El diálogo sigue abierto hasta que llega la respuesta | La biblioteca |
| La persona ve que algo está pasando | Tú, como se indica abajo. El botón no cambia por sí solo |
| La misma petición que llega dos veces se guarda una sola vez | Tu servidor, por ejemplo con una regla `unique` y un índice único |

Mientras el formulario se está enviando, tiene el atributo `data-sending`. Pon esto en `customer-form.blade.php`, antes de `{{ $slot }}`:

```blade
<p class="hidden text-sm text-ink-muted in-data-sending:block">Saving…</p>
```

`send-once` no detiene un `form.submit()` de tu propio script.

## 13. Elige entre muchos registros

`<x-ispa::select show-search :options="$companies" />` busca en el navegador. Todas sus opciones están en la página, así que es adecuado para unos cientos.

**Para más registros no hay ningún componente.** Ni el select ni el auto-complete del paquete de Blade pueden cargar opciones desde tu servidor. Lo más parecido es un campo propio: un campo de búsqueda, con las respuestas como botones de opción. Crea `resources/views/components/company-picker.blade.php`:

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

Ponlo en `customer-form.blade.php`, después del campo de la ciudad:

```blade
<x-company-picker />
```

El formulario envía el id de la empresa, una respuesta antigua nunca sustituye a una más reciente y la empresa elegida permanece en la lista durante otra búsqueda. En Vue y React el select hace esto por sí solo; consulta [Búsqueda en un servidor](/getting-started/vue#busqueda-en-un-servidor).

## Límites conocidos

- El archivo `app.css` crece, porque Tailwind escribe las clases de todos los componentes. En el proyecto de prueba pasó de 12 kB a 34 kB con gzip, y el script, de 19 kB a 97 kB.
- Los tokens añaden un contorno de foco a cada elemento que no tiene uno propio, también en tus páginas antiguas.
- Ningún componente del paquete de Blade consulta tu servidor mientras una persona escribe; el paso 13 tiene un campo que escribes tú. En Blade no hay gráficos.
- El paquete de Blade necesita `'unsafe-eval'` en una Content Security Policy; consulta [la prueba](/guides/existing-project#content-security-policy).
- Livewire: un botón con `wire:click` y un input con `wire:model.live` se probaron con Livewire 4.4, y el inicio del script también con Livewire 3. Un select o un switch dentro de un componente de Livewire pierde su elección en la siguiente petición. Ponlo dentro de `<div wire:ignore>` y vincúlalo con `x-model="$wire.city"`. Los demás componentes no se probaron con Livewire.
- Esta guía se siguió al pie de la letra en Chromium, con Laravel 13, Breeze 2 y SQLite.

Hay más información en [Compatibilidad con navegadores y límites conocidos](/guides/browser-support).

## Siguientes pasos

- Migra la página siguiente: añade su ruta a la línea con `routeIs` en el layout. Cuando no quede ninguna página antigua, elimina el contenedor con sus reglas.
- **Preguntas antes de eliminar, botones en una fila, una lista vacía:** [Tu primer CRUD con Laravel Blade](/guides/first-crud-blade).
- **Más sobre formularios:** [Formularios y diálogos que guardan](/getting-started/blade#formularios-y-dialogos-que-guardan).
- **Conflictos con tu CSS, el modo oscuro o una política de seguridad:** [Intégrala en un proyecto con su propio CSS](/guides/existing-project).
- **Un fallo que no puedes explicar:** [Solución de problemas](/guides/troubleshooting).
- **Antes de la próxima versión:** [Actualización](/guides/upgrading).
