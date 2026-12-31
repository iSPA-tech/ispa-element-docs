---
title: Starters
description: Three small applications to copy and change, for Vue, React and Laravel Blade, with a list, forms and every state of loading.
---

A starter is a small application that works from the first minute: a list of the members of an invented club. The three starters have the same list and the same dialog. They are in one repository, [element-starters](https://github.com/iSPA-tech/element-starters), under the MIT license.

{% callout title="No login and no access control" type="warning" %}
A starter has neither. Add both before you put it online.
{% /callout %}

{% screenshot name="starters" alt="The list of members with a search field, a table, page numbers and a menu at the side" caption="The Laravel Blade starter. The Vue and React starters look the same." /%}

The commands copy a starter into the new folder `my-app`. If npm asks whether it may install `degit`, answer yes. The last command prints an address: open it in a browser, and you see the list of members.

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

Laravel 13 with SQLite, Blade and Alpine.js, without Livewire. You need PHP 8.3 or later with the extensions `intl` and `pdo_sqlite`, Composer, and Node.js 22.12 or later.

```bash
npx degit iSPA-tech/element-starters/laravel-blade my-app
cd my-app
composer install
composer setup
php artisan serve
```

`composer setup` creates what is missing: `.env`, the database and its tables with invented members, and the built styles. It keeps existing data. `composer reset-database` deletes everything and fills in the invented members again.

## What you get

- A layout with navigation, a light and a dark theme, from 360 px wide.
- A list with search and pages. On a phone, the table shows each record as labels and values.
- Adding and editing in a dialog, and deleting after a question.
- Checks at the fields, also for a refusal that comes from the server.
- The empty and error states, with a button to try again, and in Vue and React the loading state.
- Browser tests that open the application and use it.

## Connect your own data

In the Vue and React starters, everything about the data is in `src/api.ts`: the types, invented records and the functions that the pages call. Keep the functions and replace what is in them with your own requests. The Laravel starter reads its database through a controller and a form request.

[From a starter to your own application](/guides/from-starter) goes through every step: your data, a login, your name and colours, going online, and later versions. To write such an application yourself, line by line, follow a tutorial: [Vue](/guides/first-crud-vue), [React](/guides/first-crud-react) or [Laravel Blade](/guides/first-crud-blade).

To see larger screens first, open the [showcase](/showcase).
