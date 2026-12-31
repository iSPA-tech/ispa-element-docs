---
title: From a starter to your own application
description: What to change in a starter, in which order, until it is your application. Your data, a login, your name and colours, going online, and later versions.
---

A [starter](/starters) is a small application that works, with invented data and without a login. This page takes it step by step to an application of your own. After each step the starter still runs, so commit each one.

If you want to understand every line instead, build one from an empty folder: [with Vue](/guides/first-crud-vue), [with React](/guides/first-crud-react) or [with Laravel Blade](/guides/first-crud-blade).

## 1. Copy it and put it under git

```bash
npx degit iSPA-tech/element-starters/vue my-app
cd my-app
git init
git add .
git commit -m "Start from the Vue starter"
```

Write `react` or `laravel-blade` in place of `vue`. Then start it as the README in the folder says. That file also lists what each file is for, and `AGENTS.md` says the same to a coding agent.

## 2. Give it your name

| To change | Vue and React | Laravel Blade |
| --- | --- | --- |
| Name on the page | Search for `Riverside Cycling Club` in `index.html` and `src` | `APP_NAME` in `.env` and in `.env.example` |
| Name of the project | `name` in `package.json` | `name` in `composer.json` and `package.json` |
| Menu | `src/components/MainMenu.vue` or `MainMenu.tsx` | `resources/views/components/navigation.blade.php` |

The browser tests look for some of these texts too. Change them together, so that the tests still tell you when something breaks.

## 3. Put your data in

**Vue and React.** Only `src/api.ts` knows where the data comes from. Above the line `Mock` stand the types, and below it invented records and the functions that the pages call.

1. Change the types to your records, and let `npm run build` show you each place that no longer fits.
2. Change the columns of the list and the fields of the dialog. On a phone, the table shows the same columns as labels and values. If the rows get another height, change the two heights of the grey placeholder in the page as well, so that nothing jumps after the first load.
3. Replace everything below the line `Mock` with requests to your server. The README of the starter has this code, and says what the server has to answer.

You need no server for the first two steps.

A second list is a copy of the first one: the page, the dialog, the functions, the query in the address, the route and the line in the menu. The README of the starter has the steps under "Where things are".

**Laravel Blade.** Follow one record through the application: the migration, the model, the rules in `app/Http/Requests`, the controller, and the views. Change them in this order, and run `composer test` after each. `composer reset-database` deletes all data and creates the tables again.

**Check on the server.** The checks in the page help the person who types. Anyone can send a request without the page, so the server has to check every value again.

## 4. Add a login

The starters have none, because it depends on your server. Three things are needed, and hiding a button is none of them:

1. The person proves who they are.
2. The server refuses every request without a login.
3. The server checks for each action whether this person may do it.

**Laravel Blade.** The [starter kits of Laravel](https://laravel.com/docs/starter-kits) bring a login for a new project, and [Authentication](https://laravel.com/docs/authentication) explains how to write a small one. Put the routes of `routes/web.php` behind the `auth` middleware. Then write who may do what in `authorize()` of the form requests and in [policies](https://laravel.com/docs/authorization). Deleting has no form request, so check it in the controller.

**Vue and React.** The login belongs to your API:

- With Laravel as the API, [Sanctum](https://laravel.com/docs/sanctum) keeps the login in a cookie, so no token lies in the browser. Otherwise follow the documentation of your server.
- Add what your login needs, such as a header, in the function `send` of `src/api.ts`. There you also see the status 401: send the person to the login page.
- Keep pages closed to visitors with a [navigation guard of Vue Router](https://router.vuejs.org/guide/advanced/navigation-guards.html), or with [middleware of React Router](https://reactrouter.com/how-to/middleware) if you use one of its modes that have it. This is for the person's comfort. The protection is on the server.

The login page itself needs two fields and a button of the library. Give the fields `autocomplete="username"` and `autocomplete="current-password"`, so that a password manager can fill them.

## 5. Use your colours

Set the tokens at the end of the CSS file, `src/style.css` or `resources/css/app.css`. The README of your starter has an example that you can copy. The components and the utilities such as `bg-surface` both read them, in light and in dark. [Theming](/guides/theming) lists all names.

Check the contrast after each change: text needs 4.5:1 on its background, in both themes.

## 6. Take away what you do not need

Delete the page that you do not use together with its line in the router and in the menu. In the Vue and React starters, the switches `?fail=1` and `?empty=1` go with the invented data.

Change the browser tests with the pages. They open the application, use it with the keyboard and check it with axe, also at 390 px. Few other tests find so much for so little work.

## 7. Go online

**Vue and React.** `npm run build` writes the finished files to `dist/`. Any web server can serve them; [the guide of Vite](https://vite.dev/guide/static-deploy.html) has the common ones. Two settings are easy to forget:

- An address such as `/members` is no file. The server has to answer unknown addresses with `index.html`; otherwise a reload gives a 404.
- The proxy of `vite.config.ts` works only during development. Online, the web server passes `/api` on to your API.

**Laravel Blade.** Follow [Deployment](https://laravel.com/docs/deployment) of Laravel. Set `APP_ENV=production` and `APP_DEBUG=false`, point the web server at `public/`, run `npm run build` and `php artisan migrate --force`, and do not add the invented data.

Before the first real person uses it: the login works, a request without a login is refused, the database has a backup that you have restored once, and you have tried the main pages in the browsers of your users. The starters were tested in [Chromium only](/guides/browser-support).

## 8. Move to a later version

Every version in a starter is exact, so nothing changes by itself. To upgrade iSPA Element:

1. Read [Upgrading](/guides/upgrading) for the versions between yours and the new one.
2. Commit your work, and change all iSPA Element packages to one number. `npx @ispa-tech/element-codemod check` shows what you have, and the same page explains `upgrade`.
3. In a Laravel project, also run `composer require ispa-tech/element-blade:<version>` and `php artisan view:clear`.
4. Build, run the tests, and look at your most important pages.

A copied starter has no link to the original. New versions of a starter do not reach your application, and you need none of them: from the first change on, it is your code.
