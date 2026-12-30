---
title: Tell Codex when to use the skill
description: Add a short paragraph to AGENTS.md so that Codex knows when to read the iSPA Element skill.
---

Add a short paragraph to the `AGENTS.md` of your project as a normal step of the installation for Codex. Starting in version 0.176.0, Codex CLI leaves skill descriptions out of the model's initial skill list by default. Codex then sees the name `ispa-element` without the text that says when the skill applies, and may write the interface without reading it. Codex reads `AGENTS.md` in the project, so the paragraph gives it that information.

## Install the skill

Install the skill first, as described in [Using iSPA Element with AI agents](/guides/ai-agents). The folder `.agents/skills/ispa-element` must exist in the root folder of the project.

## Add the paragraph

Open `AGENTS.md` in the root folder of the project, or create it, and add this text yourself. The skill does not edit the file.

```md
## iSPA Element

Use when building or changing UI with the iSPA Element library. Looks up the API of the installed version before code is written.

Before such work, read the `ispa-element` skill (installed as the `ispa-element` plugin, or in `.agents/skills/ispa-element/`) and follow it. Never write a component, prop, event or slot of the library that its lookup script does not show.
```

The [library repository](https://github.com/iSPA-tech/ispa-element) keeps the full text in `agent-skills/codex/AGENTS.snippet.md`. Its description is longer and names the packages.

Keep the paragraph short. The rules and the lookup script stay in the skill, so you do not need to copy them into `AGENTS.md`.

## Check that it works

Start a new Codex session in the project and ask:

> Which skill applies to a page built with iSPA Element, and which version of the library is installed here?

The answer should name `ispa-element` and give the version that the lookup script found. If it does not, check that `AGENTS.md` is in the folder where you started Codex or in a folder above it inside the same repository, and that the skill folder contains `SKILL.md`.

## When you update or remove the skill

The paragraph contains no version number, so it stays the same after an update. When you remove the skill, remove the paragraph as well.
