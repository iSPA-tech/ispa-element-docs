---
title: Starters
description: Three small applications to copy and change, for Vue, React and Laravel Blade, with a list, forms and every state of loading.
---

A starter is a small application that works from the first minute: a list of the members of an invented club. The three starters have the same screens. They are in one repository, [element-starters](https://github.com/iSPA-tech/element-starters), under the MIT license.

{% callout title="No login and no access control" type="warning" %}
A starter has neither. Add both before you put it online.
{% /callout %}

## Vue

Vue 3 with TypeScript, Vite and Tailwind CSS. You need Node.js 22.12 or later.

```bash
npx degit iSPA-tech/element-starters/vue my-app
cd my-app
npm ci
npm run dev
```

## React

React 19 with TypeScript, Vite and Tailwind CSS for the layout. You need Node.js 22.12 or later.

```bash
npx degit iSPA-tech/element-starters/react my-app
cd my-app
npm ci
npm run dev
```

## Laravel Blade

Laravel 13 with SQLite, Blade and Alpine.js, without Livewire. You need PHP 8.3 or later with the SQLite extension, Composer, and Node.js 22.12 or later.

```bash
npx degit iSPA-tech/element-starters/laravel-blade my-app
cd my-app
composer install
composer setup
php artisan serve
```

`composer setup` creates the database, empties it and fills it with invented members. Do not run it on data that you want to keep.

## What you get

- A layout with navigation, a light and a dark theme, from 360 px wide.
- A list with search and pages.
- Adding and editing in a dialog, and deleting after a question.
- Checks at the fields, also for a refusal that comes from the server.
- The loading, empty and error states, with a button to try again.
- Browser tests that open the application and use it.

## Connect your own data

In the Vue and React starters, everything about the data is in `src/api.ts`: the types, invented records and four functions. Keep the functions and replace what is in them with your own requests. The Laravel starter reads its database through a controller and a form request.

To see larger screens first, open the [showcase](/showcase).
