# iSPA Element documentation

Documentation site of [iSPA Element](https://github.com/iSPA-tech/ispa-element), live at https://element.ispa.tech. The site is built on the Tailwind UI "Syntax" template and derived from the iSPA CMS docs site. The license of the template (`LICENSE.md`) allows this public site, but not taking the template out of it or using this repository as a starter kit. The text that iSPA wrote is under CC BY 4.0 and the code examples are under the MIT License: see `LICENSE-CONTENT.md`.

## What is generated and what is written

- **Component pages** (`/components/<id>`) are generated at build time from the behavior contracts (`components/*.md` of `@ispa-tech/element-contracts`): summary, status, props, slots, events, keyboard, ARIA, motion, states, the ant-design-vue `replaces` mapping and the prose of the contract. Vietnamese prose is in `src/content/vi/components/<id>.md`; `node scripts/check-vi.mjs` compares it with the contract.
- **Corrections.** `src/lib/content/corrections.mjs` corrects released contract text that is wrong, until the library publishes the right text. It changes only what readers see (English pages, indexes, `llms*.txt`), never `src/generated`. A correction is bound to the hash of its contract: when a sync brings a changed contract, the build stops and says what to do. Now there is one, for `embed`.
- **Guides** are Markdoc files in `src/content/en/**/page.md`. Vietnamese pages go in `src/content/vi/**/page.md`; a page without one shows the English text with a "translation in progress" notice.
- **Live examples** are iframes to the example harness (`ispa-element/apps/docs`, built as a static site). The source of each example is shown in a Code tab, read from `src/generated/examples.json`, for Vue, Blade, React, HTML, Astro, Svelte, React Native and Flutter. A browser cannot run the last two, so they show pictures from `public/examples` instead.
- **Platforms.** `src/generated/platforms.json` says which package has which component. The component pages, the switch above the examples and the counts in the guides (`{% component-count platform="react" /%}`) read it. The names and links of the platforms are in `src/lib/content/platforms.mjs`.

## Spanish pages

The Spanish text is a translation of the English pages, made and reviewed by AI agents. `i18n/es/manifest.json` records for every page which version of the source and of the translation was accepted and reviewed. Do not edit the manifest or a Spanish page by hand: the next check would report it as `MODIFIED`.

```bash
npm run check:i18n           # daily work: wrong structure, code, links or anchors fail; a missing or outdated page does not
npm run check:i18n:release   # before a release: every page translated, current and reviewed
```

- **A changed or new source page** does not stop the daily check. The release check names it as `OUTDATED` or `MISSING`, and it stays so until the translation is updated and reviewed.
- **A page without a Spanish version** shows the English text with `lang="en"`, and its canonical address is the English page.
- **To withdraw a translation**, delete its Spanish file and its entry in `i18n/es/manifest.json` together. The page then shows the English text. The release check names it as `MISSING` until it is translated again. If the page is in the `pilot` list of `i18n/config.json`, take it out of that list too, or the daily check fails.
- **A page that is left out on purpose** is in two lists of `i18n/config.json`: `exclude`, with the reason, and `release.es.excludedPages`, by name.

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

After the examples change, or a package gets or loses a component, refresh `examples.json` and `platforms.json` and commit them. The script reads the sibling checkouts `../ispa-element` and `../element-mendix-widget`:

```bash
npm run sync:examples
```

The pictures of the native samples are taken in `ispa-element` and converted here. The first two commands need Flutter, and a Mac with Expo Go in an iPhone simulator:

```bash
(cd ../ispa-element/packages/flutter/example && flutter test test/examples_test.dart --dart-define=EXAMPLE_SHOTS=/tmp/flutter-shots)
(cd ../ispa-element/packages/react-native/example && node shots.mjs "iPhone 17" /tmp/react-native-shots)
node scripts/native-pictures.mjs flutter /tmp/flutter-shots
node scripts/native-pictures.mjs react-native /tmp/react-native-shots
```

### Applications, pictures for links, offline copy

- `npm run sync:showcase library` (or `projects`) builds an application of `ispa-element/examples` and copies it to `public/showcase`. The page about it is `src/content/<locale>/showcase/<name>/page.md`, and its facts are in `src/lib/content/showcase.mjs`. The application itself is kept out of search engines; its page is not.
- `node scripts/social-pictures.mjs http://localhost:3000 <folder with @playwright/test>` makes the pictures that a chat shows for a link (`public/social`), from the titles of the pages. Run it after a title or a picture changes, with the site served.
- `npm run build:offline` writes the whole documentation as static pages that open from the disk, and a ZIP, to `.offline/`.

## Deploy

Vercel, from `main`, with `NEXT_PUBLIC_ELEMENT_EXAMPLES_URL` set, and the committed snapshots (`npm run sync` refreshes the contracts and the example sources before a release).
