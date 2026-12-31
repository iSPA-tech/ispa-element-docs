---
title: Getting started with React and Next.js
description: Install the React components and their compiled styles, and use them in a Vite app or in the App Router of Next.js.
---

The React package has {% component-count platform="react" /%} components for React 18 and later. Their styles come compiled, so the project needs no Tailwind CSS and no CSS reset. TypeScript types are part of the package.

This page explains the setup and the options. To build a whole page from an empty folder, follow [Your first CRUD with React](/guides/first-crud-react), or copy the [React starter](/starters#react).

## Install

```bash
npm install --save-exact @ispa-tech/element-react @ispa-tech/element-css
```

In an application, `--save-exact` writes the exact version into `package.json`; commit the lockfile too. The numbers are not semantic versions. `2026.12.28` is the year, the month and a counter, so a `^` range takes every later release of the year, including releases that change behaviour. The adapter also asks for exactly its own version of `@ispa-tech/element-css`. Upgrade both together, on purpose, after reading [Upgrading](/guides/upgrading).

## Load the styles

Import the stylesheet once, where your application starts. It holds the tokens and every component, about 37 kB with gzip:

```ts
import '@ispa-tech/element-css/all.css'
```

Without a stylesheet the components work, but they have no look.

This is the default, and it works with every tool.

### Only the styles you use

From 2026.12.28 there is a second entry, `/styled`. It has the same components, and each one brings its own styles. You choose it by the import: load `tokens.css` once in place of `all.css`, and import the components from `/styled`:

```tsx
import '@ispa-tech/element-css/tokens.css' // once, where the application starts
import { IButton, ITable } from '@ispa-tech/element-react/styled'
```

Whether this saves anything depends on your tool:

| Tool | With `/styled` |
| --- | --- |
| Vite | Only the styles of the components that you import |
| Next.js with Turbopack | Unused styles are left out |
| Next.js with webpack | The page looks the same, and nothing is saved |
| esbuild on its own | The page looks the same, and nothing is saved |
| Node.js or a test runner that loads the package itself | Stops at the CSS files. Use the main entry there, or let the tool bundle the package, as with `ssr.noExternal` in Vite |

In the [React starter](/starters#react), built with Vite, the styles went from about 40 kB to 19 kB with gzip. Your number depends on the components that you use, so measure your own build. The scripts keep their size.

- **Do not load `all.css` as well.** It has every style again.
- **Order.** The styles of both entries stand in no cascade layer, so utilities of Tailwind do not win over them. To let them win, keep the main entry and import the files into a layer of your own CSS: `@import "@ispa-tech/element-css/button.css" layer(components);`. The [readme of the package](https://github.com/iSPA-tech/ispa-element/tree/main/packages/react#readme) lists the files of each component.

This is for React only. The Vue package takes its styles from your Tailwind build.

If your own page uses Tailwind CSS 4 and you want utilities such as `bg-surface` and `text-ink`, install `@ispa-tech/element-tokens` at the same version and add it after Tailwind:

```css
@import "tailwindcss";
@import "@ispa-tech/element-tokens";
```

## Use a component

```tsx
import { useState } from 'react'
import { IButton, IFormItem, IInput, IModal, ISwitch } from '@ispa-tech/element-react'

export function Profile() {
  const [name, setName] = useState('')
  const [news, setNews] = useState(true)
  const [open, setOpen] = useState(false)

  return (
    <>
      <IFormItem label="Name" required error={name ? '' : 'Enter a name'}>
        <IInput name="name" value={name} onChange={(event) => setName(event.target.value)} />
      </IFormItem>
      <ISwitch value={news} onChange={setNews} title="Send me the news" />
      <IButton variant="primary" disabled={!name} onClick={() => setOpen(true)}>
        Save
      </IButton>
      <IModal open={open} title="Save the profile?" onClose={() => setOpen(false)} onOk={() => setOpen(false)}>
        {name} {news ? 'gets' : 'does not get'} the news.
      </IModal>
    </>
  )
}
```

- `IInput`, `ITextarea` and `ICheckbox` send the event of the browser, as native fields do. The other fields give the new value itself: `onChange={setNews}`.
- The switch, slider, rating, segmented control, chips and pickers show the `value` they get, and nothing else. Without `value` and `onChange` a press changes nothing. The text fields, the select, the checkbox and the radio also work without the two, with `defaultValue` or `defaultChecked` for the start.
- Attributes have their React names: `ariaLabel` in the tables of the component pages is `aria-label` here.
- A modal and a drawer do not close by themselves. Change `open` in `onClose`.
- Give the tree and the table a new array when their data changes. The tree does not see a change inside the old one.
- There is no form component, but a hook, `useIspaForm`: it checks the fields and sends once, see [Forms in React](/guides/react-form). `IFormItem` also shows any `error` that you give it, so a form library works with it too.
- On a phone, a table can show each record as labels and values, see [A table on a phone and in a drawer](/guides/responsive-table).

## Messages, questions and the theme

`message` and `confirm` are functions that you call from anywhere. Each needs its host once, near the root of the application. Without a host nothing is shown, and the console says nothing.

```tsx
import { IConfirm, IThemeSwitch, IToast } from '@ispa-tech/element-react'

export function Hosts() {
  return (
    <>
      <IToast />
      <IConfirm />
      <IThemeSwitch />
    </>
  )
}
```

The theme switch remembers the choice. In an application that is drawn in the browser, apply it in the entry, before `createRoot(…).render(…)`:

```ts
import { applyTheme, readTheme } from '@ispa-tech/element-react'

applyTheme(readTheme())
```

The adapter exports these two functions from 2026.12.26. In an earlier release, import them from `@ispa-tech/element-core` and add that package to your own dependencies at the same version. A page that a server draws needs a script in `<head>` instead, see [Theming](/guides/theming#dark-mode).

The components do not colour the page. Give it the colours of the tokens in your CSS:

```css
body {
  background: var(--color-bg);
  color: var(--color-ink);
}
```

In TypeScript, type a column list that is written on its own as `ITableColumn<Row>[]`, where `Row` is the type of your records.

## Forms and dialogs that save

While a submit button of a form is `loading`, the form is not sent again: another submit button, the Enter key in a field and `requestSubmit()` do nothing, and `onSubmit` does not run. The click that turns `loading` on still sends the form. If your code turns `loading` on for a check and then calls `requestSubmit()` itself, turn `loading` off before that call.

`onOk` of a modal can return a promise. Until it settles, OK is busy and the person cannot close the dialog:

```tsx
<IModal
  open={open}
  title="Save the profile?"
  onClose={() => setOpen(false)}
  onOk={async () => {
    await saveProfile()
    setOpen(false)
  }}
>
  The new name is shown to everyone.
</IModal>
```

`destroyOnClose` removes the content of a closed dialog, so that a form in it starts empty the next time. It is off by default.

When the promise rejects, the dialog stays open and works again. Show the error yourself, and give the request a time limit, because a promise that never settles keeps the dialog open.

**Dates that cannot be read.** Since 2026.12.25, a date or time picker keeps refused text in the field with the reason and stops the submit of the form. A page without a form gets the reason from `onTextError` and saves only while it is empty. The value is a `Date`; [Dates and times](/guides/dates) shows how to send a day without losing one.

**Errors from the server.** `setErrors` of the form hook puts them at their fields, see [Show server errors in a form](/guides/server-errors#react).

## Search on a server

Since 2026.12.25, `ISelect` reports the typed text with `onSearch`. `filterOption={false}` leaves the filter to the server, and `optionsFor` names the text that `options` answer, so that a result of an older search cannot be chosen. Keep the two in one value. Add a delay before the request if your server needs one.

```tsx
import { ISelect } from '@ispa-tech/element-react'
import { useRef, useState } from 'react'

type Person = { value: number; label: string }

export function PersonSelect({ find }: { find: (query: string) => Promise<Person[]> }) {
  const [answer, setAnswer] = useState<{ query: string; people: Person[] }>({ query: '', people: [] })
  const [value, setValue] = useState<number | null>(null)
  const [loading, setLoading] = useState(false)
  const latest = useRef(0)

  async function search(query: string) {
    const request = ++latest.current
    setLoading(true)
    try {
      const people = await find(query)
      if (request === latest.current) setAnswer({ query, people })
    } catch {
      if (request === latest.current) setAnswer({ query, people: [] })
    } finally {
      if (request === latest.current) setLoading(false)
    }
  }

  return (
    <ISelect<number>
      aria-label="Person"
      showSearch
      filterOption={false}
      options={answer.people}
      optionsFor={answer.query}
      loading={loading}
      value={value}
      onSearch={search}
      onChange={(next) => setValue(next ?? null)}
    />
  )
}
```

## Next.js

The package works in the App Router as it is. Import the stylesheet in the root layout:

```tsx
// app/layout.tsx
import '@ispa-tech/element-css/all.css'
import type { ReactNode } from 'react'

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
```

A component can stand in a server component, and its HTML is on the page before the script runs:

```tsx
// app/page.tsx
import { ICard, IStatistic } from '@ispa-tech/element-react'

export default function Page() {
  return (
    <ICard title="Today">
      <IStatistic title="Orders" value={1284} />
    </ICard>
  )
}
```

- **Functions need a client component.** Next.js cannot send a function such as `onChange`, `onClick` or `render` from a server component to the browser. Put the component that has it in a file that starts with `'use client'`.
- **Forms and server actions.** The fields send their value by `name`, so a server action reads them from `FormData`. A switch sends `on`, or nothing when it is off. The number field and the date pickers send the text they show.
- **Dialogs.** A modal and a drawer are drawn in the browser, so what they contain is not in the HTML of the server.
- **Dates.** The server does not know the time zone of the reader. Give a date picker a `Date` made of a day, `new Date(2027, 0, 15)`, not one made of a moment such as `new Date('2027-01-15T00:00:00Z')`.

**Links and your router.** A breadcrumb, a stat tile and a button with `href` are plain links, which load the page again. From 2026.12.28, `<main onClick={routeLinks(navigate)}>` gives these clicks to the router of your application. `navigate` is the function of your router that takes an address.

The repository has [a small application](https://github.com/iSPA-tech/ispa-element/tree/main/examples/next) with a form, a table and a drawer.

## Texts and language

The components bring English texts, such as "Close" and "Today". `IspaProvider` replaces them for everything inside it. The keys are in the Strings table of each component page:

```tsx
'use client'

import { IspaProvider } from '@ispa-tech/element-react'
import type { ReactNode } from 'react'

const texts: Record<string, string> = {
  'ispa.modal.close': 'Đóng',
  'ispa.datepicker.today': 'Hôm nay',
}

export function Texts({ children }: { children: ReactNode }) {
  return <IspaProvider t={(key, fallback) => texts[key] ?? fallback}>{children}</IspaProvider>
}
```

`t` is a function, so in Next.js the provider stands in a client component, as above. The components that write numbers take a `locale`, which is `en-US` when you leave it out.

## Dark mode and your colours

Put `class="dark"` or `data-theme="dark"` on `<html>`, or on an element around the components. The components do not follow the setting of the operating system by themselves. See [Theming](/guides/theming) for a script that does, and for your own colours.

## Differences from the Vue package

- A Vue slot is a prop that takes React content: `title`, `extra`, `footer`, `action`, `content`, `icon`. The panels of `ICollapse` are its `items`.
- `value` and `onChange` take the place of `v-model`.
- `ISlider` also has `onChangeEnd`, which runs once when the slider is released. Use it to save.
- `ICard` has no `spotlight`.
- There is no plugin. Import each component where you use it. A bundler leaves out the ones you do not import.
