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

- Private repo (Tailwind UI "Syntax" template, see `LICENSE.md`). Never publish it or copy the template files into a public repo.
- Content: hand-written guides in `src/content/<locale>/**/page.md` (Markdoc). A Vietnamese page that does not exist falls back to the English page with a notice. Component pages are generated at build time from the contracts (`src/lib/content/`); do not hand-write them.
- Contracts source: `ELEMENT_CONTRACTS_SOURCE=sibling` (default when the sibling checkout exists), `snapshot` (committed copy in `src/generated/contracts`, default when it does not; refresh with `npm run sync`) or `npm` (`@ispa-tech/element-contracts`). See `.env.example`.
- Example sources are a snapshot: run `npm run sync:examples` after the harness examples change, then commit `src/generated/examples.json`.
- Live examples are iframes to the example harness (`ispa-element/apps/docs`, static build). Its base URL is `NEXT_PUBLIC_ELEMENT_EXAMPLES_URL`. Never change the harness URL scheme (`/?example=<id>/<name>&theme=&motion=&look=`, `/blade/<id>/<name>.html`): the quality gate depends on it.
- UI: Tailwind utilities and Tailwind UI markup only. No hand-written CSS class systems. Docs and code comments in English.
- Never edit `ispa-cms-docs` or `ispa-element` from here.
