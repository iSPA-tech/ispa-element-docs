# iSPA Element documentation

Documentation site of [iSPA Element](https://github.com/iSPA-tech/ispa-element), meant for https://element.ispa.io. Private repository: it is built on the Tailwind UI "Syntax" template (see `LICENSE.md`), derived from the iSPA CMS docs site.

## What is generated and what is written

- **Component pages** (`/components/<id>`) are generated at build time from the behavior contracts (`components/*.md` of `@ispa-tech/element-contracts`): summary, status, props, slots, events, keyboard, ARIA, motion, states, the ant-design-vue `replaces` mapping and the prose of the contract.
- **Guides** are Markdoc files in `src/content/en/**/page.md`. Vietnamese pages go in `src/content/vi/**/page.md`; a page without one shows the English text with a "translation in progress" notice.
- **Live examples** are iframes to the example harness (`ispa-element/apps/docs`, built as a static site). The source of each example (Vue and Blade) is shown in a Code tab, read from `src/generated/examples.json`.

## Develop

```bash
npm install
cp .env.example .env.development.local   # set NEXT_PUBLIC_ELEMENT_EXAMPLES_URL to where the harness runs
npm run dev      # http://localhost:3000
npm run build    # production build (needs the contracts, see below)
npm run lint
```

Node 24 is expected (`.nvmrc`).

### Contracts source

| `ELEMENT_CONTRACTS_SOURCE` | Reads |
| --- | --- |
| `sibling` (default when the checkout exists) | `../ispa-element/packages/contracts/components` |
| `snapshot` (default when it does not) | `src/generated/contracts`, refreshed with `npm run sync` |
| `npm` | `node_modules/@ispa-tech/element-contracts/components` (`npm install @ispa-tech/element-contracts`) |

`ELEMENT_CONTRACTS_DIR` overrides both with an explicit directory.

### Example harness

Serve the harness anywhere and point `NEXT_PUBLIC_ELEMENT_EXAMPLES_URL` at it (no trailing path). In `ispa-element`: `pnpm --filter @ispa-tech/element-docs dev` serves it with Vite, which also serves the Blade pages (`/blade/<id>/<name>.html`, rendered by `packages/blade/bin/render-examples.php`). A plain `vite build` output does not make the Blade pages work: they load `/src/blade-page.ts`.

After examples change, refresh the source snapshot and commit it:

```bash
npm run sync:examples
```

## Deploy

Vercel, from `main`, with `NEXT_PUBLIC_ELEMENT_EXAMPLES_URL` set, and the committed snapshots (`npm run sync` refreshes the contracts and the example sources before a release).
