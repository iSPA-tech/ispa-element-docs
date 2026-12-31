---
title: Choose from many records in Blade
description: A select that asks your Laravel application while a person types, with the route, the edit form, the check on the server and more than one form on a page.
---

`<x-ispa::select show-search :options="$students" />` writes all its options into the page. This is fine for some hundred. From 2026.12.28 the select can ask your application instead: give it an address in `remote`. You write no JavaScript, and the form posts the id.

This page adds a student to a course. It needs the Blade package and the Alpine plugin of the same version, see [Getting started with Blade](/getting-started/blade). The names and the data are invented.

## 1. Write the route

The select sends a `GET` request with the typed text in `q`, and reads JSON. A paginator of Laravel is a good answer as it is. Create `app/Http/Controllers/StudentOptionController.php`:

```php
<?php

namespace App\Http\Controllers;

use App\Models\Student;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;

class StudentOptionController extends Controller
{
    public function __invoke(Request $request)
    {
        Gate::authorize('viewAny', Student::class);
        $text = $request->validate(['q' => ['nullable', 'string', 'max:80']])['q'] ?? '';

        return Student::query()
            ->whereLike('name', '%'.addcslashes($text, '%_\\').'%')
            ->orderBy('name')
            ->orderBy('id')
            ->simplePaginate(20, ['id', 'name', 'email']);
    }
}
```

In `routes/web.php`, with `use App\Http\Controllers\StudentOptionController;` at the top:

```php
Route::get('/students/options', StudentOptionController::class)
    ->middleware(['auth', 'throttle:120,1'])
    ->name('students.options');
```

**This route is an open door to your data, so it is yours to guard.** The select shows what the route answers, and anyone who may call the route can read all of it.

- Let the route ask who the person is and whether they may see these records. `Gate::authorize` needs a policy for `Student`, with `php artisan make:policy StudentPolicy --model=Student`.
- Send only the columns that the list shows.
- Limit the length of the text, the size of a page and the number of requests, as above.
- Order by something that is unique at the end, such as the id. Otherwise a record can be missing between two pages.

## 2. Put the select into the form

```blade
<x-ispa::form method="post" :action="route('enrolments.store')" send-once>
    <x-ispa::form-item name="student_id" label="Student" html-for="student" required>
        <x-ispa::select
            id="student"
            name="student_id"
            placeholder="Name of the student"
            allow-clear
            :remote="route('students.options')"
            :remote-map="['value' => 'id', 'label' => 'name', 'description' => 'email']"
            :options="fn (array $ids) => \App\Models\Student::whereKey($ids)->get(['id as value', 'name as label'])"
        />
    </x-ispa::form-item>
    <x-ispa::button native-type="submit" variant="primary">Enrol</x-ispa::button>
</x-ispa::form>
```

- **`remote-map`** says which key of a record is the value, the label and the second line. Without it, the keys are `value`, `label` and `description`. A nested key has dots, such as `profile.email`.
- **`options` as a function** gives the name of a student who is chosen already. The page knows only the id then: in an edit form, and when the form comes back with errors. The function is not called when nothing is chosen. Without it the field shows the id.
- The ids can come from the last request, and a person can send any. Give the function the same limits as the route, for example `Student::visibleTo(auth()->user())->whereKey($ids)` with a scope of your own.

If your route already answers in another form, `remote-param="search"` changes the name of the parameter, and the keys `items` and `next` of `remote-map` name the list and the address of the next page.

## 3. Check the id on the server

The form posts `student_id=17`. It can post any number, also one that the list never showed:

```php
public function store(Request $request)
{
    $input = $request->validate(['student_id' => ['required', 'integer', 'exists:students,id']]);
    Gate::authorize('view', Student::findOrFail($input['student_id']));

    Enrolment::create($input);

    return to_route('enrolments.index')->with('status', 'The student was enrolled.');
}
```

After a refusal, the form item shows the message for `student_id`, and the select shows the student who was chosen, by the function of step 2. You write neither `@error` nor `old()`.

## 4. Use it in an edit form

Give the stored id with `:value`. The rest stays the same:

```blade
<x-ispa::select id="student" name="student_id" :value="$enrolment->student_id" … />
```

What a person chose before a refusal wins over the stored value.

## What a person sees

| When | The list shows |
| --- | --- |
| It opens | The first page of the route, without a text |
| A person types | A request 300 ms after the last key. The old names are faint and cannot be chosen meanwhile |
| Nothing is found | A line that says so |
| The request fails, or the login is over | A line that says so. Enter or a press on it tries again |
| The end of the list is reached | The next page, when the answer has one |
| An older answer comes late | Nothing: it is dropped |

`:debounce="500"` waits longer. `:min-length="2"` asks only from the second letter on and says so in the list. The words are in the [language files](/getting-started/blade#language-numbers-and-icons), under `element.select`.

## Several forms on one page

With one form for each row, the field has the same name in every form. Give each form a `form-key`, so that only the one that was sent comes back with its student and its message:

```blade
@foreach ($courses as $course)
    <x-ispa::form method="post" :action="route('enrolments.store', $course)" :form-key="'enrol-'.$course->id" send-once>
        …
    </x-ispa::form>
@endforeach
```

Give each select an `id` of its own too, such as `:id="'student-'.$course->id"`. [Forms with the same field names](/getting-started/blade#forms-and-dialogs-that-save) has the details.

## A list that depends on another field

Bind the address with `x-bind:data-remote`. The parameters that the address has stay in the request:

```blade
<div x-data="{ school: '1', student: '' }">
    <x-ispa::segmented :options="[['value' => '1', 'label' => 'Main campus'], ['value' => '2', 'label' => 'North campus']]" x-model="school" x-on:change="student = ''" aria-label="School" />
    <x-ispa::select name="student_id" aria-label="Student" :remote="route('students.options')"
        x-model="student" x-bind:data-remote="'{{ route('students.options') }}?school=' + school" />
</div>
```

A chosen student stays when the address changes, so empty the field yourself, as `x-on:change` does here.

## Limits

- It is for one or several values from a list, with `multiple`. It is not for tags that a person invents (`mode="tags"`), and it has no groups.
- Without JavaScript, the field shows and posts its first value, and cannot be changed.
- The [auto-complete](/components/auto-complete) of Blade still takes its suggestions from the page.
- Inside a Livewire component, put the select into `<div wire:ignore>`. Livewire is not officially supported, see [the limits](/guides/existing-laravel#known-limits).
- In Vue and React you write the request yourself, see [Vue](/getting-started/vue#search-on-a-server) and [React](/getting-started/react#search-on-a-server).

The [select](/components/select) has the whole reference. The application [Course Registration](/showcase/courses) uses it to find a student.
