---
title: Using iSPA Element with AI agents
description: Install the agent skill of iSPA Element, or give an agent the machine-readable data, so that it looks up the API of the version your project uses.
---

When you use Claude Code, Codex or another AI agent to build an interface, you can let the agent look up the iSPA Element API directly, for the framework and the version you are using. This gives the agent a basis for choosing components, props, events and the way to integrate them. All the files for agents are in English.

## The shortest way

1. **Begin with a [starter](/starters)** if the project is new. Each one has an `AGENTS.md` with the commands, the structure and the place where the names of the components stand. The Vue and React starters also bring the contracts package, so an agent can look up a component without a network. Claude Code reads `CLAUDE.md`; create that file with the one line `@AGENTS.md`.
2. **In an existing project,** install the contracts package and the skill, as described below.
3. **Ask for one screen at a time,** and [check the result](#check-what-the-agent-writes).

| What the agent uses | What it is good for |
| --- | --- |
| The skill with its script `element-lookup` | It knows the installed version, finds a component for a need, prints its API, and checks files. The best choice when your agent can use skills |
| The registry in `@ispa-tech/element-contracts` | The names of every component as JSON files in `node_modules`, for an agent without skills |
| `llms.txt` on this site | An agent that cannot read your project, such as a chat in the browser. It describes the newest release, not the one you have installed |

## Install the contracts package

The package `@ispa-tech/element-contracts` carries the contracts and the component registry. With it, an agent reads the data without the network and for the version your project has installed. Install it as a development dependency, at exactly the same version as your adapter packages, such as `@ispa-tech/element-vue` or `@ispa-tech/element-react`. Replace `<version>` with that number:

```bash
npm install --save-dev --save-exact @ispa-tech/element-contracts@<version>
```

A Blade project installs it with npm too. Take the number of `ispa-tech/element-blade` from `composer.lock`, without a leading `v`.

{% registry-reference /%}

## Install the Claude Code plugin

The skill and the plugin are both named `ispa-element`, and they are in the folder `agent-skills/` of the [library repository](https://github.com/iSPA-tech/ispa-element). The version of the plugin is the version of the library. The skill tells the agent to detect the installed adapter and its number, to look up each component before it writes code, and to check the files afterwards. It does this with a script that only reads files and needs Node 20 or later. Your agent may ask for permission before it runs the script.

Add the marketplace and install the plugin:

```bash
claude plugin marketplace add iSPA-tech/ispa-element
claude plugin install ispa-element@ispa-element
```

To update it later:

```bash
claude plugin marketplace update ispa-element
claude plugin update ispa-element@ispa-element
```

To remove it:

```bash
claude plugin uninstall ispa-element@ispa-element
claude plugin marketplace remove ispa-element
```

To keep the skill inside one project instead, fetch the skill folders from the repository:

```bash
git clone --depth 1 --filter=blob:none --sparse https://github.com/iSPA-tech/ispa-element.git /tmp/ispa-element
git -C /tmp/ispa-element sparse-checkout set agent-skills/claude/ispa-element/skills/ispa-element agent-skills/codex/ispa-element/skills/ispa-element
```

Then, in the root folder of your project, copy the Claude Code folder:

```bash
mkdir -p .claude/skills
cp -R /tmp/ispa-element/agent-skills/claude/ispa-element/skills/ispa-element .claude/skills/
```

## Install the Codex skill

Fetch the skill folders if you have not done so:

```bash
git clone --depth 1 --filter=blob:none --sparse https://github.com/iSPA-tech/ispa-element.git /tmp/ispa-element
git -C /tmp/ispa-element sparse-checkout set agent-skills/claude/ispa-element/skills/ispa-element agent-skills/codex/ispa-element/skills/ispa-element
```

Then, in the root folder of your project, copy the Codex folder:

```bash
mkdir -p .agents/skills
cp -R /tmp/ispa-element/agent-skills/codex/ispa-element/skills/ispa-element .agents/skills/
```

Then add a short paragraph to `AGENTS.md`, because Codex may not see when the skill applies: see [Tell Codex when to use the skill](/guides/codex-agents-md).

A copied folder does not update itself. To update it, delete the old folder and `/tmp/ispa-element`, fetch the repository again and copy the new one. To remove the skill, delete the folder. The version of a copy is written at the top of its `SKILL.md`.

## Run the lookup yourself

The script of the skill also answers people. In the root folder of your project, with the skill copied to `.claude/skills` as above:

```bash
LOOKUP=.claude/skills/ispa-element/scripts/element-lookup.mjs
node $LOOKUP adapters                            # the installed packages, and whether the contracts have the same number
node $LOOKUP find "choose a date range"          # the components for a need
node $LOOKUP show pagination                     # import line, props, events and slots in your framework
node $LOOKUP pattern "server pagination"         # tested source for a behaviour that many screens have
node $LOOKUP check src/App.vue                   # names and values that the installed version does not have
```

For Codex, the folder is `.agents/skills`. In a project with more than one framework, add `--adapter vue`, `react` or `blade`.

## Use the data without the skill

An agent can also use the data with a few lines in the instructions file of your project (`AGENTS.md` or `CLAUDE.md`):

```text
This project uses iSPA Element. Before you write code with it, find the installed version and read the names for that version:
1. If @ispa-tech/element-contracts is installed, read node_modules/@ispa-tech/element-contracts/registry/catalog.json first, then only registry/<adapter>/<component>.json for each component you use.
2. Otherwise read https://element.ispa.tech/llms.txt, which names the version it describes, and then the reference of each component for our platform.
Do not invent props, events or slots. If you cannot find a name, say so.
```

In the package, the agent reads `registry/catalog.json` first, then only the detail file of each component it needs.

This site serves the same data. `/llms.txt` follows the [llms.txt format](https://llmstxt.org): a short description of the library and a list of links.

| Address | What it is |
| --- | --- |
| `/llms.txt` | The list of everything below. Start here. |
| `/llms-guides.txt` | The setup and guide pages in one file. |
| `/llms-full.txt` | The guide and component pages in one file. It is large. |
| `/en/<page>.md` | A page of this site as plain Markdown, for example `/en/components/button.md` or `/en/index.md`. |
| `/api/components.json` | Every component with its platforms and the addresses of its references. |
| `/api/components/<component>.json` | One component: its platforms, its adapter status and its behavior contract. |
| `/api/components/<component>/<platform>.json` | One component on one platform: the registry entry when there is one, and the example sources. |

The platform is one of `vue`, `blade`, `react`, `html`, `astro`, `svelte`, `react-native`, `flutter` and `mendix`.

In a platform file, `source` tells where the names come from. With `registry`, they were read from the source of that platform. With `contract`, the registry has no entry: the contract uses the names of the Vue API, so the agent should check the examples and the types of the installed package.

## How to ask

A good request says five things: the page or the file, the framework, where the data comes from, which states you expect, and how the agent has to check its work. Ask it to say what it could not confirm.

> Add a page "Suppliers" to this application, like the members page. The API is `GET /api/suppliers?search=&page=`, which answers `{ "rows": [], "total": 0 }`, and `POST`, `PUT` and `DELETE` with the status 422 for refused fields. Show the loading, empty and failed states. Look up each component for the installed version before you use it. Then run the build and the browser tests, open the page at 390 px, and tell me what you could not check.

Shorter requests for single tasks:

- "Build a product list page in Vue with a table, filters and paging, using iSPA Element. Look up the API of each component for the installed version before you write code."
- "Port this Vue form to React. First list what each Vue prop and event is called in React, and say which names you cannot map and which parts React does not have."
- "Check `src/pages/ProductList.vue` for iSPA Element props, events or slots that do not exist in the installed version. List separately what you could not confirm."
- "Add a delete confirmation to this Blade list. Use only names that exist in the installed version, and say what is missing instead of inventing it."

## Current limits of the metadata

- The registry has entries for six web adapters: Vue, Blade, React, Svelte, Astro and plain HTML. React Native, Flutter and Mendix have none.
- An `example` can be `null`. Code is given only when a test in the package runs it.
- Names with the state `extracted`, `partial` or `unknown` were not compared with a second source.
- Native DOM handlers, such as `onclick` in Svelte, are listed in `api.native_handlers`, not in `api.events`.
- The mapping of names between adapters exists for 53 components only: action bar, alert, auto-complete, avatar, back to top, badge, breadcrumb, button, card, checkbox, checkbox group, chip group, collapse, date picker, descriptions, drawer, dropdown, empty, form, form item, input, input number, menu, menu item, modal, pagination, popconfirm, popover, progress, radio, radio group, range picker, rate, result, segmented, select, skeleton, slider, spin, stat strip, stat tile, steps, switch, table, tabs, tag, textarea, time picker, time range picker, timeline, tooltip, tree and upload.
- Column fields and other nested option objects are not listed.
- The `check` command of the skill reports ERROR only when it has evidence, and UNKNOWN otherwise. It therefore misses some wrong names.

## When the registry and the adapter have different versions

The lookup script of the skill warns when the installed adapter and the contracts have different numbers. For Vue, Blade, React, Svelte and Astro, its `show` command then prints the declarations of the installed adapter instead of the registry entry. To fix it, install `@ispa-tech/element-contracts` at the exact number of the adapter:

```bash
npm install --save-dev --save-exact @ispa-tech/element-contracts@<version>
```

An agent that works without the skill gets no warning, so compare the two numbers when you upgrade the adapter.

## Check what the agent writes

In a TypeScript project, such as one with React, the type check reports many names that do not exist. It is not a full check: a Vue template can accept an unknown attribute without an error, and Blade views and plain HTML have no type check at all. You can narrow both gaps: see [Check prop names in Vue templates](/guides/vue-type-check) and [Check Blade views during development](/guides/blade-check).

An agent can write a page that looks finished and is not. Go through this list before you accept it:

1. Run the build and the tests of your project.
2. Run `check` of the script on the changed files, see [Run the lookup yourself](#run-the-lookup-yourself). An ERROR is a name or a value that your version does not have.
3. Open the page, also at 390 px and in the dark theme, and use it once with the keyboard only.
4. Try what usually is forgotten: a search without a result, a value that the server refuses, a stopped server, and two quick presses on Save.
5. Read the changes. Look for a second component library, copied markup in place of a component, fixed colours in place of the tokens, and an iSPA Element package with another number.
6. Check the server yourself. A hidden button protects nothing: every request needs its own check of the login and of the values.
