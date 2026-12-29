---
title: AI coding agents
description: Point a coding agent at the machine-readable documentation of iSPA Element, so it uses the names that exist.
---

A coding agent that guesses a component API often writes names from another library, or a Vue name in a React file. This site and the contracts package give the agent the real names to read. All of these files are in English.

## Point an agent at the documentation

Add a line like this to the instructions file of your project (for example `AGENTS.md` or `CLAUDE.md`):

```text
This project uses iSPA Element. Before you write code with it, read https://element.ispa.tech/llms.txt and the reference of each component for our platform. Do not invent props, events or slots.
```

`/llms.txt` follows the [llms.txt format](https://llmstxt.org): a short description of the library and a list of links.

## What the agent can fetch

| Address | What it is |
| --- | --- |
| `/llms.txt` | The list of everything below. Start here. |
| `/llms-guides.txt` | The setup and guide pages in one file. |
| `/llms-full.txt` | The guide and component pages in one file. It is large. |
| `/en/<page>.md` | A page of this site as plain Markdown, for example `/en/components/button.md` or `/en/index.md`. |
| `/api/index.json` | Every component with its platforms and the addresses of its references. |
| `/api/components/<component>.json` | One component: its platforms, its adapter status and its behavior contract. |
| `/api/components/<component>/<platform>.json` | One component on one platform: the registry entry when there is one, and the example sources. |

The platform is one of `vue`, `blade`, `react`, `html`, `astro`, `svelte`, `react-native`, `flutter` and `mendix`.

In a platform file, `source` tells where the names come from. With `registry`, they were read from the source of that platform. With `contract`, the registry has no entry yet: the contract uses the names of the Vue API, so the agent should check the examples and the types of the installed package.

## The same data in the npm package

The package `@ispa-tech/element-contracts` carries the contracts and the registry, so an agent can read them without the network and at the version your project has installed:

```bash
npm install --save-dev @ispa-tech/element-contracts
```

| Path in `node_modules/@ispa-tech/element-contracts` | What it is |
| --- | --- |
| `components/<component>.md` | The behavior contract of one component. |
| `registry/index.json` | The components in the registry, and the install command of each adapter. |
| `registry/<adapter>/<component>.json` | The names, the import line and an example of one component in one adapter. |
| `adapter-status.json` | How far each adapter of a component is. |

The registry does not cover every component yet. Install this package at the same version as your other iSPA Element packages.

## Check what the agent writes

In a TypeScript project, such as one with React, the type check reports many names that do not exist. It is not a full check: a Vue template can accept an unknown attribute without an error, and Blade views and plain HTML have no type check at all. Open the page, and compare the names with the reference.

## Agent skill (coming)

An agent skill for iSPA Element is being written in the [library repository](https://github.com/iSPA-tech/ispa-element), under `agent-skills/`. It is not released yet. This page will say how to install it when it is.
