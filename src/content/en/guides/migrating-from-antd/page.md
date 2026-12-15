---
title: Migrating from Ant Design Vue
description: Move a Vue 3 application from Ant Design Vue to iSPA Element with the codemod and the replaces mapping of each contract.
---

iSPA Element was built to replace Ant Design Vue in the iSPA admin, one component at a time. The migration is driven by data: every contract has a `replaces` block that maps the Ant Design Vue tag, props, events, slots and values to the element component. The codemod reads that block, so it knows a component as soon as its contract does.

## 1. Count what you use

Run the inventory over your source. It reports, per Ant Design Vue tag, how often it is used, in how many files, and which attributes, events and slots appear.

```bash
npx @ispa-tech/element-codemod inventory src 'modules/*/admin/**/*.vue' --tag a-tag,a-switch --out inventory.json
```

Compare the result with the **Replacing ant-design-vue** section of each component page. Anything the page lists as not supported needs a decision before you rewrite.

## 2. Rewrite

Start with a dry run on a few tags:

```bash
npx @ispa-tech/element-codemod rewrite src --only a-tag,message --dry-run
```

Then write the changes and keep a report of what was left for a person:

```bash
npx @ispa-tech/element-codemod rewrite src --only a-tag,message --report left.json
```

What the codemod does:

- An Ant Design Vue element that a contract names becomes the element component. Tag, props, events and slots are renamed as the contract says. `<ATag>` and self-closing tags work too.
- Only the rewritten names change. Everything else in the file keeps its formatting.
- A use that the contract does not map, such as an unknown prop, an `unsupported` one, an object `v-bind` or a dynamic name, is not rewritten at all. The whole element stays as it is and appears in the report as `{ file, line, tag, reason }`, for a person to fix.
- `message`, `notification` and `Modal` (when it is used only for `Modal.confirm`) move from the `ant-design-vue` import to `@ispa-tech/element-vue`. Call sites do not change, because the signatures are the same.

## 3. Read the mapping on the component page

Each component page has a **Replacing ant-design-vue** section with the exact mapping. For the button it shows, among others:

| Ant Design Vue | iSPA Element |
| --- | --- |
| `a-button` | `i-button` |
| prop `type` | prop `variant` |
| prop `htmlType` | prop `nativeType` |
| `type="primary"` | `variant="primary"` |
| `size="small"` | `size="xs"` |
| `size="large"` | `size="lg"` |

Some mappings add a prop to keep the look. For the button, a button without a size gets `size="base"` because the default size of `i-button` is smaller than the Ant Design Vue default. The page lists these under "The codemod adds".

## 4. Theme and check

- Install the tokens and the Tailwind source line from [Getting started with Vue](/getting-started/vue).
- While part of the application still uses Ant Design Vue, keep its theme values in step with your element tokens, so both libraries show one palette during the move.
- Work in waves. Rewrite one group of tags, compare screenshots, then continue.

## Components with the same API shape

Some components keep Ant Design Vue's API on purpose. The table, for example, takes columns and data in the shape of ant-design-vue 4.2.6, so most rewrites only change the tag name. The component page says so at the top of its guide.
