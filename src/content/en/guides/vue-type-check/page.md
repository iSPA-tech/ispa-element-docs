---
title: Check prop names in Vue templates
description: Let vue-tsc report unknown props with checkUnknownProps. What the option finds, what it does not find, and how to try it before you turn it on.
---

By default, a Vue template accepts an attribute that the component does not declare. A misspelled prop therefore passes the type check, and the value ends up as an attribute in the HTML. The option `checkUnknownProps` of the Vue compiler tools makes `vue-tsc` report such names. It is off by default, and iSPA Element does not need it to work.

The results on this page were checked with Vue 3.5.47 and vue-tsc 3.4.1.

## Turn it on

Add the option to the TypeScript configuration that covers your `.vue` files. In many Vite projects that is `tsconfig.app.json`:

```json
{
  "vueCompilerOptions": {
    "checkUnknownProps": true
  }
}
```

Then run the type check with that file:

```bash
npx vue-tsc --noEmit -p tsconfig.app.json
```

The option applies to every component in the project, not only to those of iSPA Element.

## Try it in a scratch project first

An existing project can get many messages at once, and some of them are about correct code. Try the option before you add it to your build:

1. Copy the project, or create a small project with the same versions of `vue`, `vue-tsc` and `@ispa-tech/element-vue`, and copy a few typical pages into it.
2. Run `vue-tsc` without the option and fix what it reports.
3. Turn the option on, run the check again and compare the two results.
4. Sort the new messages into real mistakes and native attributes, and adjust the list described below.
5. Add the option to the real project when the remaining messages are useful to you.

## What it finds

```vue
<template>
  <IButton colour="danger">Delete</IButton>
  <IButton :disable="saving">Save</IButton>
  <IInput v-model="name" max-lenght="20" />
  <IModal v-model:visible="open">…</IModal>
</template>
```

Without the option, `vue-tsc` accepts all four lines. With it, each line is reported:

| Code | Why it is reported |
| --- | --- |
| `colour` | The button has no such prop. |
| `:disable` | The prop is `disabled`. TypeScript suggests the right name. |
| `max-lenght` | The attribute is misspelled. |
| `v-model:visible` | The modal uses `v-model`; it has no `visible` prop. |

TypeScript reports only the first unknown name of an element. Run the check again after each round of fixes.

## What it does not find

| Mistake | What finds it |
| --- | --- |
| A misspelled event, such as `@chnage` | `checkUnknownEvents`. It also reports native listeners on components, such as `@mouseenter` and `@keydown.enter`. |
| A component that does not exist, such as `<i-buton>` | `checkUnknownComponents` |
| A slot that does not exist, such as `#opton` | None of these options, `strictTemplates` included. Compare the name with the component's reference. |
| A wrong value of a prop whose type is plain `string` | None of these options |

A value of the wrong type, such as a number for a text prop, is reported with or without the option.

`strictTemplates` turns on all of the checks named above together with others. Start with `checkUnknownProps` alone, because it gives the fewest messages about correct code.

## Messages about correct code

A native attribute on a component is correct when the component passes it to its element. The option still reports `id`, `name`, `type`, `role`, `tabindex`, `required`, `autocomplete` and `data-*` when the component does not declare them. It does not report `class`, `style`, `key` or `aria-*`.

List the native attributes your project uses in `htmlAttributes`:

```json
{
  "vueCompilerOptions": {
    "checkUnknownProps": true,
    "htmlAttributes": [
      "aria-*", "data-*", "id", "name", "role", "tabindex",
      "type", "required", "autocomplete", "maxlength"
    ]
  }
}
```

- Your list replaces the default list, so keep `aria-*` in it.
- A name in the list is no longer reported on any component. If you list `type`, a `type` on a component that has no such prop passes the check. Keep the list short.
- An object given with `v-bind` that holds only native attributes is still reported. Write those attributes one by one.

## Limits

A clean result means that the prop names are known to the types of the installed version. It does not show that the page behaves as intended. Open the page, and keep your tests.

If you work with an AI agent, the `check` command of the [agent skill](/guides/ai-agents) also looks at event and slot names, and marks what it cannot confirm.
