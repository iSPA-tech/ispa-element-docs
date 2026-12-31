---
title: Where to begin
description: Four ways into iSPA Element, for a Laravel project, a new Vue application, a CRUD screen in React, and a page with only HTML and JavaScript.
---

Find the section that describes you, and follow its steps from top to bottom. If none does, [Choose a package](/getting-started/packages) lists every platform.

## I have a Laravel project

You need PHP 8.3 with `ext-intl`, Laravel 12 or 13, Tailwind CSS 4.2 and Alpine.js 3.13.

1. In your project, run `composer require ispa-tech/element-blade:2026.12.27`.
2. Follow [Add it to an existing Laravel project](/guides/existing-laravel) until one page works.
3. Build [Your first CRUD with Laravel Blade](/guides/first-crud-blade) once in an empty folder, and copy from it. Some of its steps replace whole files, so do not run them in your project.
4. Look up what you need next: [styling](/getting-started/blade#set-up-tailwind), [table and pages](/getting-started/blade#a-page-of-records-from-eloquent), [form and dialog](/getting-started/blade#forms-and-dialogs-that-save), [messages](/getting-started/blade#set-up-the-layout), [validation](/guides/server-errors#blade).
5. Then set [your colours](/guides/theming), and change one page at a time.

**Limits.** Blade has no chart, and its select cannot load options from a server while a person types. If Laravel sends only JSON or uses Inertia, take the Vue or the React package instead.

## I start a new Vue admin application

You need Node.js 22.12 or later.

1. Run `npm create vite@latest my-products -- --template vue-ts --no-interactive`.
2. Follow [Your first CRUD with Vue](/guides/first-crud-vue). It starts with this command.
3. Look up what you need next: [styling](/getting-started/vue#set-up-tailwind), [table](/components/table), [form and dialog](/getting-started/vue#forms-and-dialogs-that-save), [messages](/getting-started/vue#messages-questions-and-the-theme), [validation](/guides/server-errors).
4. For the real application, copy the [Vue starter](/starters#vue). It adds a layout, a menu and browser tests.
5. [From a starter to your own application](/guides/from-starter) then adds your data, a login and your colours.

**Limits.** The tutorial and the starter have no login. A Nuxt application was not tested.

## I need a CRUD screen in React

You need Node.js 22.12 or later for a new project, and React 18 or later in an existing one.

1. For a new project, run `npm create vite@latest my-products -- --template react-ts --no-interactive`, and follow [Your first CRUD with React](/guides/first-crud-react). It starts with this command.
2. In an existing project, follow [Getting started with React](/getting-started/react) until one button has its colours. Build the tutorial once in an empty folder, and copy `src/api.ts`, `src/ProductDialog.tsx` and what you need of `src/App.tsx`. Their layout classes need Tailwind CSS 4.
3. Look up what you need next: [styling](/getting-started/react#load-the-styles), [table](/components/table), [form and dialog](/getting-started/react#forms-and-dialogs-that-save), [messages](/getting-started/react#messages-questions-and-the-theme), [validation](/guides/server-errors#react).
4. Then connect your API, or continue from the [React starter](/starters#react).

**Limits.** No component checks the fields of a form: you do it, or a form library. There is no menu, dropdown, upload or chart.

## I have only HTML and JavaScript

You need a text editor. For the tutorial you also need Node.js 22.12 or later, because it brings a small server.

1. Save the [first example](/getting-started/html#try-it) as a file, and open it in a browser. This needs no command.
2. Follow [Your first CRUD with plain HTML](/guides/first-crud-html). Its first command is `mkdir my-products`.
3. Look up what you need next: [styling](/guides/theming#map-a-site-palette-without-tailwind-css), [table](/components/table), [form and validation](/getting-started/html#forms), [dialog](/getting-started/html#dialogs), [messages](/guides/first-crud-html#5-write-the-script).
4. Then connect your API, and copy more markup from the [component pages](/components).

**Limits.** The package has no script for pages and messages; the tutorial writes both. There is no menu, dropdown, upload or chart.

## For all four

- Your project has its own CSS: read [Fit it into a project that has its own CSS](/guides/existing-project) before you load the styles.
- Something looks wrong: [Troubleshooting](/guides/troubleshooting).
- Before you go online: [Browser support and known limits](/guides/browser-support). Most checks run in Chromium only.
