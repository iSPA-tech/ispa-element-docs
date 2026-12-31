---
title: Add it to an existing Laravel project
description: Put the Blade components on one page of a running Laravel application, beside your own CSS and your own Alpine, and go on from there with a table, a form and a dialog.
---

Your application stays as it is. You add the packages, protect the pages you have, and move one page. You can move the others later, or never.

The samples use an application made with Laravel Breeze: the layout `<x-app-layout>`, a login, and a page `/customers` with the model `Customer` (`name`, `email`, `city`, `company_id`) and the model `Company` (`name`). Put your own names in their place. To begin with an empty project, follow [Your first CRUD with Laravel Blade](/guides/first-crud-blade).

## 1. What you need

- PHP 8.3 or later with the extension `intl`, and Laravel 12 or 13.
- Tailwind CSS 4.2 or later. `npm ls tailwindcss` shows your version.
- A build with Vite, and Node.js 22.12 or later.
- A clean git state, so that you can compare and go back.

**Breeze still installs Tailwind CSS 3.** Upgrade first, with the [tool of Tailwind](https://tailwindcss.com/docs/upgrade-guide), and commit the result:

```bash
npx @tailwindcss/upgrade
npm run build
```

If you have to stay on version 3, the Blade package is not for you yet. [Fit it into a project that has its own CSS](/guides/existing-project#tailwind-versions) shows what works without Tailwind 4.

## 2. Install

```bash
composer require ispa-tech/element-blade:2026.12.27
npm install --save-exact @ispa-tech/element-alpine@2026.12.27 @ispa-tech/element-tokens@2026.12.27
```

The three packages must have the same version. Alpine.js itself comes from your project: Breeze and Livewire bring it. If yours has none, run `npm install alpinejs` too.

## 3. Add the CSS

In `resources/css/app.css`, put these lines directly after `@import 'tailwindcss';`:

```css
@import "@ispa-tech/element-tokens";
@import "@ispa-tech/element-tokens/dark-variant.css";
@source "../../vendor/ispa-tech/element-blade/resources/views";
@source "../../vendor/ispa-tech/element-blade/src";
@source "../../node_modules/@ispa-tech/element-alpine/dist/classes.txt";
```

- **The order matters.** Your own `@theme` comes after these lines, so your colours win where both have the same name, such as `--color-primary`.
- **Keep the line with `src`.** Tailwind does not read folders that git ignores, and `vendor` is one. Without the line a date picker shows its days in one column.
- **Do your pages use `dark:` and follow the computer?** With `dark-variant.css` they follow the theme of the library instead. Step 5 has the line that sets it.
- Leave out `dark-variant.css` if your CSS has a `@custom-variant dark` of its own.

### Your rules for bare elements

Does your CSS have rules such as `button { … }`, `input { … }` or `table { … }`? They also reach the components, and they win over them. Move these rules, unchanged, into a wrapper. Rules for your own classes stay where they are:

```css
:where(.old-pages) {
  button { background: #a8326b; color: white; border-radius: 999px; padding: 0.5rem 1.25rem; }
  input { border: 2px solid #a8326b; border-radius: 0; padding: 0.5rem 0.75rem; }
  table { width: 100%; border-collapse: collapse; }
  th, td { border: 1px solid #a8326b; padding: 0.75rem; text-align: left; }
}
```

Then mark the old parts in the layout. In `resources/views/layouts/app.blade.php`, the navigation and `<main>` get the class, and the pages that you move do not:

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

If you have another layout for guests, put `old-pages` on its content too. Do not put the class on `<body>`: messages and questions are drawn at its end. `@layer base` is not enough here, see [Rules for bare elements](/guides/existing-project#rules-for-bare-elements).

### The plugin for forms

Breeze also brings `@tailwindcss/forms`. With it, a checkbox and a radio of the library show no focus ring for the keyboard. Add this at the end of `app.css`:

```css
@layer components {
  :is(.i-checkbox, .i-radio) input:focus-visible { outline: 2px solid var(--color-focus); outline-offset: 2px; }
}
```

## 4. Add the script

**Your `app.js` starts Alpine**, as with Breeze. Add the two lines about `IspaAlpine`, and keep the one start:

```js
import IspaAlpine from '@ispa-tech/element-alpine';
import Alpine from 'alpinejs';

window.Alpine = Alpine;

Alpine.plugin(IspaAlpine);
Alpine.start();
```

Your other imports stay.

**Livewire 3 or 4 starts Alpine.** Do not import or start Alpine yourself. The plugin waits for the Alpine of Livewire:

```js
import IspaAlpine from '@ispa-tech/element-alpine';

document.addEventListener('alpine:init', () => window.Alpine.plugin(IspaAlpine));
```

The console tells you when the start is wrong:

| Message | Cause | What breaks |
| --- | --- | --- |
| `Detected multiple instances of Alpine running` | Livewire brings one Alpine, and `app.js` starts another | `$wire` is not defined in an `x-data`, and components that Livewire adds later do not work |
| `ispaToast is not defined` and similar | `Alpine.start()` runs before `Alpine.plugin(…)` | Every component with behaviour |
| `Alpine has already been initialized on this page` | `Alpine.start()` runs twice | Nothing, if the plugin came before the first start. Remove one of the two |

## 5. Add the parts of the layout

In `resources/views/layouts/app.blade.php`, put this before `</body>`:

```blade
<x-ispa::strings />
<x-ispa::toast />
@if (session('toast'))
    <div x-data x-init="$ispaToast.success(@js(session('toast')))"></div>
@endif
```

`strings` gives the texts of the scripts in the language of your application, and `toast` is the place of the messages. The name `toast` for the session is on purpose: Breeze keeps codes such as `profile-updated` in `status`, and those would be shown as they are.

**The theme head** depends on the dark mode of your pages:

| Your pages | What to do |
| --- | --- |
| Are light only | Leave out `<x-ispa::theme-head />` and `<x-ispa::theme-switch />`. The components stay light, also on a dark computer |
| Use `dark:` and follow the computer | Put `<x-ispa::theme-head />` into `<head>`, before `@vite` |
| Set the class `dark` on `<html>` themselves | Leave both out. The components follow your class |

With `theme-head` on pages that are light only, a visitor with a dark computer gets dark components on a light page.

## 6. Put one component on one page

Choose a page, and add a button. Here it is `resources/views/customers/index.blade.php`:

```blade
<x-ispa::button variant="primary">Add customer</x-ispa::button>
```

```bash
npm run build
php artisan view:clear
```

The button is filled and has round corners. If it is plain text, a path in an `@source` line is wrong. Now compare an old page with a picture from before, and commit.

On this page your old button, field and table have lost their look, because the page is no longer inside `old-pages`. The next steps replace them. To keep one for longer, put `<div class="old-pages">` around it.

## 7. Use your colours

Put this after your own `@theme` in `resources/css/app.css`, with your values:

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

`primary` is the fill of a button and has white text. `primary-ink` is text in your colour, `primary-soft` a light fill behind it, `primary-mark` a checked box. Check the contrast of your own values. [Theming](/guides/theming) has all names and the values for dark pages.

If your project already has a `--color-primary`, the components use it. Set the other names to fit.

## 8. Show records in a table

The controller searches and gives a paginator. This is `app/Http/Controllers/CustomerController.php`:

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

The methods `create`, `store` and `companies` belong to the next steps. Make the class that `store` needs now, and fill it in step 9:

```bash
php artisan make:request CustomerRequest
```

In `routes/web.php`, inside the group with the `auth` middleware, these routes take the place of your present ones for customers. The file needs `use App\Http\Controllers\CustomerController;` at its top, and the model `Customer` has to allow the four fields in its `$fillable`:

```php
Route::get('/customers', [CustomerController::class, 'index'])->name('customers.index');
Route::get('/customers/create', [CustomerController::class, 'create'])->name('customers.create');
Route::post('/customers', [CustomerController::class, 'store'])->name('customers.store');
Route::get('/companies/search', [CustomerController::class, 'companies'])->name('companies.search');
```

Replace everything in `resources/views/customers/index.blade.php`:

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

The table draws the page numbers from the paginator. The search is in the address, so Back, a reload and a shared link work, and `withQueryString()` keeps it when the page changes. A search starts at page 1 again, because the form sends no page.

[Your first CRUD](/guides/first-crud-blade#7-write-the-page) shows buttons in a row, a text for an empty list, and what to do when the last row of the last page is deleted.

## 9. Write a form that Laravel validates

Replace everything in `app/Http/Requests/CustomerRequest.php`:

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

Create `resources/views/components/customer-form.blade.php`. The page and later the dialog use it:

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

Create `resources/views/customers/create.blade.php`:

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

You write no `@csrf`, no `@error` and no `old()`. The form writes the token, `form-item` shows the message of Laravel for its `name`, and after a refusal the field has what was typed. `novalidate` turns the checks of the browser off, so only your rules speak. For an edit form, give each field its value with `:model-value="$customer->name"`; what was typed still wins after a refusal.

## 10. Put the form into a dialog

Create `resources/views/components/customer-dialog.blade.php`:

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

In `resources/views/customers/index.blade.php`, this button takes the place of the link "Add customer":

```blade
<x-ispa::button id="add-customer" variant="primary" x-data x-on:click="$dispatch('ispa-dialog-open', { id: 'customer-dialog' })">Add customer</x-ispa::button>
```

Put the dialog below the table, before the last `</div>`:

```blade
<x-customer-dialog />
```

OK sends the form, and the dialog stays open until the answer is there. After a refusal Laravel sends the person back to the list, `:open` opens the dialog again, and the focus is in the first refused field. `Support::refused()` asks for the form with this `form-key`. `$errors->any()` would open the dialog for the errors of every other form too. Cancel after a refusal loads the page again, because only a fresh page is without the messages.

A list with one edit dialog per row needs a key per record, as in [Your first CRUD](/guides/first-crud-blade#6-write-the-dialog).

## 11. Say that it was saved

This is done already: `store` ends with `->with('toast', …)`, and the layout of step 5 shows it. In a script or an attribute, raise a message yourself:

```blade
<x-ispa::button x-data x-on:click="$ispaToast.success('Copied')">Copy</x-ispa::button>
```

## 12. Show that the form is on its way

| What | Who does it |
| --- | --- |
| A double click, or Enter after a click, sends one request | The library, with `send-once` |
| The dialog stays open until the answer is there | The library |
| The person sees that something happens | You, as below. The button does not change by itself |
| The same request that arrives twice is stored once | Your server, for example with a `unique` rule and a unique index |

While the form is on its way it has the attribute `data-sending`. Put this into `customer-form.blade.php`, before `{{ $slot }}`:

```blade
<p class="hidden text-sm text-ink-muted in-data-sending:block">Saving…</p>
```

`send-once` does not stop `form.submit()` in a script of yours.

## 13. Choose from many records

`<x-ispa::select show-search :options="$companies" />` searches in the browser. All its options are in the page, so it suits some hundred.

**For more records there is no component.** Neither the select nor the auto-complete of the Blade package can load options from your server. The closest way is a field of your own: a search field, and the answers as radio buttons. Create `resources/views/components/company-picker.blade.php`:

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

Put it into `customer-form.blade.php`, after the field for the city:

```blade
<x-company-picker />
```

The form posts the id of the company, an old answer never replaces a newer one, and the chosen company stays in the list during another search. In Vue and React the select does this itself, see [Search on a server](/getting-started/vue#search-on-a-server).

## Known limits

- The file `app.css` grows, because Tailwind writes the classes of all components. In the test project it grew from 12 kB to 34 kB with gzip, and the script from 19 kB to 97 kB.
- The tokens add a focus ring to every element that has none of its own, also on your old pages.
- No component of the Blade package asks your server while a person types; step 13 has a field that you write yourself. There is no chart in Blade.
- The Blade package needs `'unsafe-eval'` in a Content Security Policy, see [the test](/guides/existing-project#content-security-policy).
- Livewire: a button with `wire:click` and an input with `wire:model.live` were tried with Livewire 4.4, and the start of the script with Livewire 3 too. A select or a switch inside a Livewire component loses its choice at the next request. Put it into `<div wire:ignore>`, and bind it with `x-model="$wire.city"`. The other components were not tried with Livewire.
- This guide was run word for word in Chromium, with Laravel 13, Breeze 2 and SQLite.

More is in [Browser support and known limits](/guides/browser-support).

## Next steps

- Move the next page: add its route to the line with `routeIs` in the layout. When no page is left, delete the wrapper with its rules.
- **Questions before a delete, buttons in a row, an empty list:** [Your first CRUD with Laravel Blade](/guides/first-crud-blade).
- **More on forms:** [Forms and dialogs that save](/getting-started/blade#forms-and-dialogs-that-save).
- **Conflicts with your CSS, dark mode or a security policy:** [Fit it into a project that has its own CSS](/guides/existing-project).
- **A fault you cannot explain:** [Troubleshooting](/guides/troubleshooting).
- **Before the next version:** [Upgrading](/guides/upgrading).
