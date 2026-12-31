---
title: Forms in React
description: Hold the values of a form, check them, send them once and show what the server refused, with the hook useIspaForm of the React package.
---

From 2026.12.28 the React package has a hook for forms, `useIspaForm`. It holds the values, checks them, shows each message at its field, sends once at a time and places the errors of a server. It draws nothing: you write the `<form>` and put the fields where you want them. There is no form component.

You do not have to use it. `IFormItem` still shows any `error` that you give it, so a form library works as before. The hook needs TypeScript 5.4 or later for its types.

## A first form

```tsx
import { IAlert, IButton, IFormItem, IInput, ISelect, useIspaForm } from '@ispa-tech/element-react'
import { useState } from 'react'

const roles = [{ value: 1, label: 'Trainer' }, { value: 2, label: 'Assistant' }]

export function MemberForm({ onSaved }: { onSaved: () => void }) {
  const [notice, setNotice] = useState('')
  const form = useIspaForm({
    initial: { name: '', email: '', role: null as number | null },
    fields: {
      name: { label: 'Name', rules: [{ required: true, whitespace: true, message: 'Enter a name.' }] },
      email: { label: 'Email', rules: [{ required: true, message: 'Enter an email address.' }, { type: 'email', message: 'This is no email address.' }] },
      role: { label: 'Role' },
    },
    async onSubmit(values, { signal, setErrors }) {
      setNotice('')
      try {
        const answer = await fetch('/api/members', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(values),
          signal,
        })
        if (answer.ok) return onSaved()
        if (answer.status !== 422) return setNotice('Nothing was saved. Try again.')
        const { unknown, stale } = setErrors((await answer.json()).errors)
        const late = Object.keys(stale).length ? ['The form changed while it was saved. Save again.'] : []
        setNotice([...Object.values(unknown).flat(), ...late].join(' '))
      } catch {
        if (!signal.aborted) setNotice('The server could not be reached. Try again.')
      }
    },
  })

  return (
    <form {...form.props}>
      {notice && <IAlert variant="danger" className="mb-4">{notice}</IAlert>}
      <IFormItem {...form.item('name')}><IInput {...form.control('name')} /></IFormItem>
      <IFormItem {...form.item('email')}><IInput {...form.control('email')} type="email" /></IFormItem>
      <IFormItem {...form.item('role')}><ISelect {...form.control('role')} allowClear options={roles} /></IFormItem>
      <IButton type="submit" variant="primary" loading={form.pending}>Save</IButton>
    </form>
  )
}
```

| Part | Where it goes |
| --- | --- |
| `form.props` | On the native `<form>`. It also turns off the checks of the browser |
| `form.item('name')` | On the `IFormItem`: label, star and message |
| `form.control('name')` | On the field inside: id, name, value and `onChange` |
| `form.checked('news')` | On a single `ICheckbox`, in place of `control` |
| `form.pending` | True while the form is checked and sent |

To run a complete application with this hook, with a list, a dialog and a small server, follow [Your first CRUD with React](/guides/first-crud-react).

## Values and their types

The types come from `initial`. `form.control('nmae')` does not compile, and `values.role` is `number | null`. Write the type where the first value does not say enough, as with `null as number | null`.

A select that a person clears gives `null`. A number field gives a number or `null`, and a date picker gives a `Date` or `null`; [Dates and times](/guides/dates) says how to send a day.

## Rules

The rules are the same as in Vue: `required`, `type`, `min`, `max`, `len`, `pattern`, `whitespace`, `enum` and `validator`. Without a `message`, the package writes one in English with the label of the field.

- **For a number, a list or a date, say the type:** `{ required: true, type: 'number', message: 'Enter a price.' }`.
- **A star at the label** comes from `required`.
- **`trigger` has no meaning here.** The first submit checks every field and moves the focus to the first one with a message. After that, a field with a message is checked at each change.

To check a field when a person leaves it, ask for it:

```tsx
<IInput {...form.control('email')} type="email" onBlur={() => void form.validate(['email'])} />
```

**A rule that compares two fields.** Give `fields` as a function. It gets the values that are checked:

```tsx
fields: (values) => ({
  password: { label: 'Password', rules: [{ required: true, min: 12 }] },
  again: { label: 'Password again', rules: [{ validator: (_, value) => value === values.password, message: 'The two passwords differ.' }] },
}),
```

**A check that takes time.** A `validator` can return a promise. The form is `pending` until it has answered, and an answer about an older text is dropped. The check of the server when saving is still needed, because the name can be taken in between:

```tsx
name: {
  label: 'Name',
  rules: [
    { required: true, message: 'Enter a name.' },
    {
      validator: async (_, value) => {
        if (value && (await isTaken(String(value)))) throw new Error('This name is taken.')
      },
    },
  ],
},
```

**A schema of your own.** `check` gets all values and gives back messages by the name of the field. It runs beside the rules and can be asynchronous:

```tsx
check: (values) => ({ until: values.until && values.from && values.until < values.from ? 'The end is before the start.' : undefined }),
```

## Errors from the server

`setErrors` takes the `errors` of a 422 answer of Laravel as it is, with a list of messages or one text for each name. The message goes when its field changes. The next submit is not stopped by it, so a person can send the same value again.

It gives back what it did not show. Show both, or the person sees a form that does nothing:

| Part | Meaning |
| --- | --- |
| `unknown` | No field with this name is on the page |
| `stale` | The field was changed while the form was being saved |

Catch what your request throws, as in the first example. The hook does not show a message for a failed connection.

## Sent once

While `onSubmit` runs, `pending` is true, and a second press or Enter does nothing. The form is ready again when the promise settles. This spares most double requests and not all: a second tab can still send one. Where a duplicate does harm, the server has to refuse it.

A person can go on typing meanwhile. If your page throws the form away after saving, set `disabled={form.pending}` on the fields.

## Nested fields and rows

A name is a path with dots, as Laravel writes it: `address.city`, `rows.0.price`. Rows are an array in the values. Add, remove and move them with `set`, and give each row a key of its own:

```tsx
type Row = { key: number; item: string; price: number | null }

export function OrderForm({ save }: { save: (rows: Row[]) => Promise<void> }) {
  const next = useRef(1)
  const form = useIspaForm({
    initial: { rows: [{ key: 0, item: '', price: null }] as Row[] },
    fields: (values) =>
      Object.fromEntries(
        values.rows.flatMap((_, index) => [
          [`rows.${index}.item`, { label: 'Item', rules: [{ required: true, message: 'Enter an item.' }] }],
          [`rows.${index}.price`, { label: 'Price', rules: [{ required: true, type: 'number' as const, message: 'Enter a price.' }] }],
        ]),
      ),
    onSubmit: ({ rows }) => save(rows),
  })

  return (
    <form {...form.props}>
      {form.values.rows.map((row, index) => (
        <div key={row.key} className="flex items-start gap-2">
          <IFormItem {...form.item(`rows.${index}.item`)}><IInput {...form.control(`rows.${index}.item`)} /></IFormItem>
          <IFormItem {...form.item(`rows.${index}.price`)}><IInputNumber {...form.control(`rows.${index}.price`)} min={0} /></IFormItem>
          <IButton aria-label={`Remove row ${index + 1}`} onClick={() => form.set('rows', (rows) => rows.filter((other) => other !== row))}>Remove</IButton>
        </div>
      ))}
      <IButton onClick={() => form.set('rows', (rows) => [...rows, { key: next.current++, item: '', price: null }])}>Add a row</IButton>
      <IButton type="submit" variant="primary" loading={form.pending}>Save</IButton>
    </form>
  )
}
```

The imports are `useRef` from React, and `IButton`, `IFormItem`, `IInput`, `IInputNumber` and `useIspaForm` from the package. A message stays with its row when another row is removed.

## Reset, and a form in a dialog

`initial` is read once. When another record comes, you have two ways:

- **Give the dialog a new `key`** each time it opens. React then starts a new form. The [tutorial](/guides/first-crud-react#5-write-the-dialog) does this.
- **Call `form.reset(values)`** when the dialog opens. The values become the new first values, and all messages go.

`form.reset()` without values, or a button with `type="reset"`, goes back to the first values. A reset and a closed form end a submit that is running: its `signal` is aborted, and a late answer is not shown. The server may still have saved.

`destroyOnClose` on `IModal` removes the content of a closed dialog, so nothing of it stays on the page. It is off by default.

## Limits

- It is for React in the browser. In Next.js, the form is in a client component.
- It does not keep a draft and does not warn before a page with changes is left.
- A field in a closed panel of `ICollapse` is found for the focus only when the panel has `forceRender`.
- When the values change again in every round of a check, the form gives up after ten rounds. `onFailed` then gets `outOfDate: true`, and your page has to say so.

The reference is in the [form](/components/form), and the pattern [Server errors](/patterns#server-errors) has a preview.
