---
title: Getting started with Blade and Alpine
description: Use the components as anonymous Blade components in a Laravel application, with Alpine.js for behavior.
---

The Blade adapter turns the components into anonymous Blade components (`<x-ispa::button>`) with the same props, markup and classes as the Vue components (`<i-button>`). Behavior comes from Alpine.js, through `@ispa-tech/element-alpine`.

You need PHP 8.3 with `ext-intl`, Laravel 12 or 13, Tailwind CSS 4.2 with `@ispa-tech/element-tokens`, and Alpine.js 3.13. A new Laravel project already has Tailwind CSS and Vite.

This page explains the setup and the options. To build a whole page from an empty project, follow [Your first CRUD with Laravel Blade](/guides/first-crud-blade), or copy the [Blade starter](/starters#laravel-blade).

## Install

```bash
composer require ispa-tech/element-blade:2026.12.28
npm install --save-exact alpinejs @ispa-tech/element-alpine@2026.12.28 @ispa-tech/element-tokens@2026.12.28
```

The three packages need the same number. The newest one is at the top of the [releases](https://github.com/iSPA-tech/ispa-element/releases), there with a `v` that you leave out. Pin it, and commit `composer.lock` and the npm lockfile. The numbers are not semantic versions. `2026.12.28` is the year, the month and a counter, so a `^` range takes every later release of the year, and the views of one release are written for the script of that release. Upgrade them together, after reading [Upgrading](/guides/upgrading).

The service provider is discovered automatically.

## Set up Tailwind

In the CSS entry, add the tokens, and let Tailwind read the views of the package and the class list of the Alpine plugin (the paths are relative to that CSS file):

```css
@import "tailwindcss";
@import "@ispa-tech/element-tokens";
@import "@ispa-tech/element-tokens/dark-variant.css";
@source "../../vendor/ispa-tech/element-blade/resources/views";
@source "../../node_modules/@ispa-tech/element-alpine/dist/classes.txt";
```

If your project has pages and CSS already, read [A project with its own CSS](/getting-started/packages#a-project-with-its-own-css) first: these lines change the look of bare elements.

The `dark-variant.css` line makes Tailwind's `dark:` follow the theme of the page. Without it, a dark page on a computer that is set to light keeps white table lines and light tags. Leave it out if your project declares a `dark` variant of its own.

These two `@source` lines are enough from 2026.12.28. In an earlier release a date picker showed its days in one column, unless a third line named `element-blade/src`. You can delete that line now.

The last `@source` line covers the interface that the Alpine plugin builds from JavaScript. Keep it even though the Blade views contain most of the same classes: without it the dialog of `$ispaConfirm` and `x-ispa-confirm` opens in the top left corner of the page, only as wide as its text, over a much fainter backdrop.

A path is worked out from the folder of the CSS file that holds the `@source` line. From `resources/css/app.css`, the project root is two levels up, hence `../../`. If your CSS file is `resources/app.css`, the root is one level up, so write `../vendor/...` and `../node_modules/...` instead. A path that points nowhere does not fail the build. The components just come out unstyled.

## Set up Alpine

In the JavaScript entry:

```js
import Alpine from 'alpinejs'
import IspaAlpine from '@ispa-tech/element-alpine'

Alpine.plugin(IspaAlpine)
Alpine.start()
```

If you load Alpine as a static script instead, load the IIFE file of the plugin first. It registers itself when Alpine starts:

```html
<script defer src="/vendor/element-alpine.iife.js"></script>
<script defer src="/vendor/alpine.min.js"></script>
```

Put `<x-ispa::strings />` once in the layout. It writes the texts that JavaScript-built interface needs (the OK and Cancel of `$ispaConfirm`, the dismiss button of `$ispaNotify`) in the application language. Without it those texts are English.

## Set up the layout

This is a complete layout. Save it as `resources/views/components/layout.blade.php`, and use it in a page as `<x-layout title="Posts">`. If you have a layout already, add the lines that begin with `<x-ispa::`, the last block, and the classes of `<body>`:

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

`theme-head` applies the stored theme before the first paint, and `bg-bg text-ink` colour the page for both themes. The last block shows the flash message of a redirect, such as `->with('status', 'Saved.')`, as a toast.

## Use a component

In this sample, `$periods` and the route `posts.create` stand for your own:

```html
<x-ispa::alert variant="success" title="Saved" dismissible>Your changes are saved.</x-ispa::alert>

<x-ispa::segmented model-value="week" :options="$periods" aria-label="Period" x-model="period" />

<x-ispa::button variant="primary" href="{{ route('posts.create') }}">Write a post</x-ispa::button>
```

- Props are the contract props of each component, written in kebab case: `native-type`, `model-value`.
- Extra attributes (`class`, `wire:*`, `x-*`, `data-*`) merge onto the root element.
- Every component renders its final state on the server. A page is readable and usable before Alpine starts.
- `segmented`, `switch` and a dismissible `alert` bind their value with `x-model` on the tag and dispatch `change` (or `close`).
- Put one `<x-ispa::toast />` in the layout, then raise a message with `$ispaToast.success('Saved')`.
- There is no router: `to` (a string) and `href` on `button` and `stat-tile` make a plain link.

{% callout title="Name clashes with x-model" type="warning" %}
With `x-model` on a component, do not give the page variable the same name as the component's own property on the same element: `open` on dropdown, popover, popconfirm and tooltip, `value` on the form controls. The expression would bind the component to itself. Use names such as `isOpen` or `selected`.
{% /callout %}

## Forms and dialogs that save

While a submit button of a form is `loading`, the form is not sent again: another submit button, the Enter key in a field and `requestSubmit()` do nothing.

OK of a modal closes the dialog at once. To save first, give the promise of the request to `wait`. Until it settles, OK is busy and the person cannot close the dialog:

```html
<div x-data="{ save: () => fetch('/tags/12', { method: 'POST' }).then((answer) => { if (! answer.ok) throw answer }) }">
  <x-ispa::button x-on:click="$dispatch('ispa-dialog-open', { id: 'rename' })">Rename</x-ispa::button>

  <x-ispa::modal id="rename" title="Rename the tag" x-on:ispa-ok="$event.detail.wait(save())">
    The new name is shown to everyone.
  </x-ispa::modal>
</div>
```

The dialog closes when the promise fulfils and stays open when it rejects, so show the error yourself. `fetch` does not reject on an error status, which is why the sample throws. With `ok-form`, the form is sent when the promise fulfils.

**A form that Laravel validates.** Send it with OK, and open the dialog again after a refusal. Here `posts.store` is your own route:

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

- `Support::refused('add-post')` is true when the form with this `form-key` was sent and came back. `$errors->any()` is not enough: it also opens this dialog when another form of the page was refused.
- The field shows its message and what was typed by itself. You do not write `@error` or `old()`.
- After a refusal, Cancel only closes the dialog, and the refused text is still in it when it opens again. [The dialog of the tutorial](/guides/first-crud-blade#6-write-the-dialog) has the line that puts this right, and one dialog for adding and editing.

**Send once.** Since 2026.12.25, `send-once` on a form lets the first submit pass and stops the next ones until the page is replaced: a double click, Enter after a click, another submit button, `requestSubmit()`. The pressed button keeps its name and value. `send-once="5000"` opens the form again after five seconds, for a download or an answer that leaves the page in place. It does not stop `form.submit()`, and it is no idempotency on the server.

**Forms with the same field names.** Laravel keeps old input in one flat list, so a named error bag does not keep two forms apart. `form-key` does: after a refused request only the form that was sent shows its errors and what was typed. The controller stays as it is, but it has to redirect with the input, as `$request->validate()` does.

```blade
<x-ispa::form method="post" :action="route('requests.reject', $request)" :form-key="'reject-'.$request->id" send-once>
    <x-ispa::form-item name="reason" label="Reason">
        <x-ispa::input name="reason" />
    </x-ispa::form-item>
    <x-ispa::button native-type="submit">Reject</x-ispa::button>
</x-ispa::form>
```

**A drawer** works like a modal, with the same events and `ok-form`. Take a modal for a short question or form, and a drawer for more fields or for details beside the list.

**Errors, dialogs and uploads.** `error-bag` names the bag that a form reads, for `validateWithBag`. A dialog that is open after a reload takes `opener`, the id of the control that gets the focus when it closes. An upload with an `action` refuses the submit while a file still goes up. The repository has [a guide with a controller and a view](https://github.com/iSPA-tech/ispa-element/blob/main/packages/blade/docs/forms.md).

**A form that your script sends.** `$ispaErrors` shows the errors of a 422 answer at the form items, see [Show server errors in a form](/guides/server-errors#a-blade-form-that-a-script-sends).

## Search on a server

`x-ispa::select` filters the options that are in the page. With `remote`, it asks your application while a person types:

```blade
<x-ispa::select name="student_id" :remote="route('students.options')" :remote-map="['value' => 'id', 'label' => 'name']" />
```

This starts with 2026.12.28 and is off without `remote`. The route has to say who may see the records. [Choose from many records in Blade](/guides/blade-remote-select) has the route, the edit form and the check on the server.

## Ask before an action

Blade has no `confirm` tag; the Alpine plugin gives the dialog. Put `x-ispa-confirm` on a submit button or a link. The click asks first: Cancel stops it, and OK lets it through. Add `.danger` for a red OK button. The element must be inside an Alpine component, so add `x-data` when it is not: without one the click goes through and nothing is asked.

```blade
<x-ispa::button native-type="submit" x-data x-ispa-confirm.danger="'Delete this post?'">Delete</x-ispa::button>
```

In script, `$ispaConfirm` returns a promise that resolves `true` on OK and `false` on Cancel or Escape:

```html
<button type="button" x-data x-on:click="await $ispaConfirm({ title: 'Publish now?', content: 'Readers see it at once.', okText: 'Publish' }) && publish()">Publish</button>
```

The options are `title`, `content`, `okText`, `cancelText`, `danger` and `confirmText`. They are not the options of the Vue `confirm()`: there is no `okType`, `onOk` or `onCancel`. The focus starts on OK, and with `danger` on Cancel, so that Enter does not delete. For a small question beside one button, use `popconfirm`.

## A page of records from Eloquent

`data-source` of a table takes a paginator as it is:

```blade
<x-ispa::table row-key="id" :columns="[['key' => 'title', 'title' => 'Title', 'dataIndex' => 'title']]" :data-source="$posts" />
```

With `$posts = Post::paginate(10)` the total, the page size and the page parameter come from the paginator, and the links keep the other query parameters. A `pagination` key that you give wins. `simplePaginate()` and `cursorPaginate()` have no total: the table draws the rows and no page numbers, so put `{{ $posts->links() }}` under it.

This starts with 2026.12.26. In an earlier release a paginator draws ten empty rows: pass `$posts->items()` with `:pagination="['total' => $posts->total(), 'pageSize' => $posts->perPage()]"`.

On a phone, a table can show each record as labels and values: add `stack`, see [A table on a phone and in a drawer](/guides/responsive-table).

## Components in a table cell

`@ispaCell('key')` draws the cells of one column with any Blade, with `$record`, `$value`, `$index` and the variables of the page. `{{ }}` escapes as usual. Blade tags inside a string or a closure are not compiled, so do not write `'<x-ispa::button>'` in `cells`.

```blade
<x-ispa::table :columns="[['key' => 'name', 'title' => 'Name', 'dataIndex' => 'name'], ['key' => 'actions', 'title' => 'Actions']]" :data-source="$people">
    @ispaCell('actions')
        <x-ispa::button href="{{ route('people.edit', $record['id']) }}">Edit {{ $record['name'] }}</x-ispa::button>
    @endIspaCell
</x-ispa::table>
```

## Functions that take a callback in Vue

Props that take a function in Vue have a Blade form: `cells` closures on `table`, `load-url` on `tree`, `disabled-dates` on the date pickers. The header comment of each Blade view says which. The `chart` component and the small chart of the stat tile are not available in Blade.

## Embeds and the YouTube picture

`<x-ispa::embed>` creates the player of a video or the map only after the visitor presses the button. One request is still made earlier by default: a YouTube embed without its own `poster` shows the picture of the video, and the browser loads it from `i.ytimg.com` with the page. From 2026.12.21 a page can turn this off, when its privacy notice or consent rules require that nothing goes to a third party before the visitor acts.

For one embed:

```blade
<x-ispa::embed src="https://youtu.be/VIDEO_ID" title="Welcome film" :youtube-poster="false" />
```

For the whole site, publish the configuration file with `php artisan vendor:publish --tag=ispa-element-config`, and set in `config/ispa-element.php`:

```php
'embed' => [
    'youtube_poster' => false,
],
```

A configuration file that was published earlier has no `embed` entry; add it. Run `php artisan config:cache` again if the site caches its configuration. The attribute on a tag wins over the setting, so one embed can still show the picture with `youtube-poster`.

The option covers only this picture. A `poster` with an address on another host, and `:facade="false"`, still contact that host with the page. An embed of a page that is not a video or a map has no facade unless the tag sets `:facade="true"`. See the [embed privacy guide](https://github.com/iSPA-tech/ispa-element/blob/main/packages/blade/docs/embed-privacy-migration.md) for what to check before you turn it on.

## Language, numbers and icons

Strings follow the application language (`en` and `vi` are included). To change the wording, publish them:

```bash
php artisan vendor:publish --tag=ispa-element-lang
```

`count` and `stat-tile` format numbers on the server for the application locale, with the same result as `Intl.NumberFormat` in the browser.

Icons are a map from name to an SVG path (24 by 24). The package ships the icons its own components draw. Add more in `config/ispa-element.php`:

```bash
php artisan vendor:publish --tag=ispa-element-config
```

## Alpine extras for site pages

The Alpine plugin also registers directives that are useful outside the components:

| Name | Purpose |
| --- | --- |
| `x-ispa-reveal` | Marks an element below the fold as pending, then as revealed when it scrolls into view. Style the waiting state with `not-print:data-[reveal=pending]:` utilities so a printed page never has a hidden section. |
| `x-ispa-count` | Formats a number for the page language and counts up when it first scrolls into view. The `.odometer` modifier rolls digit columns. |

If you use the plugin without the Blade package, add its class list as a Tailwind source:

```css
@source "../../node_modules/@ispa-tech/element-alpine/dist/classes.txt";
```

This path is for `resources/css/app.css` too. It follows the same rule as the one above.
