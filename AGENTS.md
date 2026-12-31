<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# iSPA Element docs: agent rules

- Public repository (owner, 2026-12-15: Vercel does not build a private repository of the organization). It is built on the Tailwind UI "Syntax" template: `LICENSE.md` allows the site, but never copy the template files into another repository or offer this one as a starter kit. Commit no secrets.
- Content: hand-written guides in `src/content/<locale>/**/page.md` (Markdoc). A Vietnamese page that does not exist falls back to the English page with a notice. Component pages are generated at build time from the contracts (`src/lib/content/`); do not hand-write them.
- Contracts source: `ELEMENT_CONTRACTS_SOURCE=sibling` (default when the sibling checkout exists), `snapshot` (committed copy in `src/generated/contracts`, default when it does not; refresh with `npm run sync`) or `npm` (`@ispa-tech/element-contracts`). See `.env.example`.
- Example sources and the list of components per platform are a snapshot: run `npm run sync:examples` after the harness examples or the components of a package change, then commit `src/generated/examples.json` and `src/generated/platforms.json`. The pictures of the React Native and Flutter samples are in `public/examples`; README.md says how to take them again. Write a number of components in a guide with `{% component-count platform="…" /%}`, never by hand.
- What AI agents read (`llms.txt`, the `.md` twins, `/api/*.json`) is written by `scripts/build-ai.mjs` before every build into git-ignored folders of `public/`; never edit or commit those. The sync scripts read `../ispa-element`, or the library of `ELEMENT_LIBRARY_PATH` / `--library=`. Commit only snapshots of a released version. Component groups come from the registry's `groups.json`; `src/lib/content/groups.mjs` holds the fallback for a version without it. `npm test` covers both. `npm run sync` also snapshots the component registry, and `npm run check:ai` fails when a snapshot or a generated file is stale. After a build, run `npm run start` and `npm run check:site -- http://localhost:3000`.
- The applications in `public/showcase` are builds of `ispa-element/examples`, copied by `npm run sync:showcase` (with the name of the application, `library` or `projects`), `sync:playground` and `sync:patterns` (`scripts/sync-showcase.mjs` says how). Never edit them, `src/generated/playground` or `src/generated/patterns.json` by hand: change the example and copy it again. `npm test` compares the controls of the playground with the registry.
- Credits for other projects have one place: `CREDITS.md` in `ispa-element` lists them, and `src/content/<locale>/credits/page.md` is the page for readers. Never put a credit line on a component page, in a contract or in a sample (owner, 2026-12-26).
- Samples are in English on every platform. Only the Blade samples named `vi` are Vietnamese, and only the Vietnamese pages show them.
- A new platform needs an entry in `src/lib/content/platforms.mjs`, a guide in both languages, a row in `getting-started/packages` and a line in `src/lib/navigation.ts`.
- Before a code sample goes into a guide, run it with the packages from npm. Vietnamese guides keep the same headings and the same code as the English ones.
- Live examples are iframes to the example harness (`ispa-element/apps/docs`, static build). Its base URL is `NEXT_PUBLIC_ELEMENT_EXAMPLES_URL`. Never change the harness URL scheme (`/?example=<id>/<name>&theme=&motion=&look=`, `/blade/<id>/<name>.html`): the quality gate depends on it.
- UI: Tailwind utilities and Tailwind UI markup only. No hand-written CSS class systems. Docs and code comments in English.
- Never edit `ispa-cms-docs` or `ispa-element` from here.
