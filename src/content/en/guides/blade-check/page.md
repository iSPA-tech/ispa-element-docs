---
title: Check Blade views during development
description: Find unknown components, props and slots of iSPA Element in Blade views with the optional check command of the agent skill.
---

Laravel does not check the attributes of a Blade component. When a prop is misspelled, the component treats it as an ordinary attribute and writes it to its root element, and the page shows no error. The agent skill of iSPA Element has a `check` command that compares your views with the component registry. You can run it yourself, without an AI agent.

The check is optional. It reads files only, changes nothing in your project, and is not part of the application at run time.

## Prepare the project

You need Node 20 or later and two things in the project:

1. The package `@ispa-tech/element-contracts`, as a development dependency, at exactly the same number as `ispa-tech/element-blade` in `composer.lock`, without a leading `v`:

   ```bash
   npm install --save-dev --save-exact @ispa-tech/element-contracts@<version>
   ```

2. The skill folder, which holds the script. See [Using iSPA Element with AI agents](/guides/ai-agents) for the way to copy it to `.claude/skills/ispa-element` or `.agents/skills/ispa-element`.

## Run the check

In the root folder of the project, give the command the files to read:

```bash
node .claude/skills/ispa-element/scripts/element-lookup.mjs check resources/views/products/index.blade.php --root .
```

The command takes files, not folders. To check every view:

```bash
find resources/views -name '*.blade.php' -exec node .claude/skills/ispa-element/scripts/element-lookup.mjs check --root . {} +
```

Use the path `.agents/skills/…` if you installed the skill for Codex.

## Read the result

| Level | Meaning | Example |
| --- | --- | --- |
| `ERROR` | The registry shows that the name does not exist. | An unknown prop, which would only be written to the root element, or an unknown slot |
| `WARN` | The name exists but probably does not do what you expect. | Listening to `ok` instead of `ispa-ok` |
| `UNKNOWN` | The check has no evidence for or against the name. | `<x-ispa::selct>`, which is not a component of the registry, or a native listener such as `x-on:click` |

The command ends with exit code 1 when there is an `ERROR`, and with 2 when it cannot run, for example because a file does not exist. With `find`, as above, any problem gives an exit code other than 0. Read the `UNKNOWN` lines too: a misspelled component name is among them.

Lines that start with `project` are about the setup, such as styles or the Alpine plugin that were not found in the source files.

## What it does not check

- It reads the text of the view and does not run it. Attributes that are built at run time, such as `:attributes="$attributes->merge(…)"`, are reported as `UNKNOWN`.
- It does not check the type or the value of a prop.
- Blade comments are skipped.
- It knows only the components of iSPA Element, not those of your application.

Open the page after the check, in the browser and at a phone's width.

## Use it in a pipeline

You can add the same command to a pipeline, because the exit code tells whether there is an error. Try it on the whole project first and fix what it finds. When you upgrade `ispa-tech/element-blade`, upgrade `@ispa-tech/element-contracts` to the same number, otherwise the check compares your views with another version.
