---
title: Project Tasks
description: Projects and tasks of a small team, made with React and iSPA Element. Use the list and the board in your browser, then read the source code.
---

A small team wants to know three things every morning: what is late, who does what, and what comes next. This application answers them with a list and a board that share the same filters.

{% application id="projects" alt="The task board, with columns from To do to Done" /%}

## What it does

| Screen | What it is for |
| --- | --- |
| Overview | Figures that lead to their list, late tasks, active projects, open tasks for each person |
| All tasks | A list or a board, with search, filters by project, person, priority and due date, sorting and pages |
| A task | Status, person, due date, priority, description and history |
| Projects | Progress, status and the people of each project |
| A project | Its tasks, as a list or a board |

The search, the filters, the view and the page are in the address. A link or a reload shows the same tasks again.

{% screenshot name="projects-form" alt="The dialog to add a task, with messages at the two fields that are empty" caption="Adding a task. The messages stand at the fields that need a value." /%}

{% screenshot name="projects-phone" alt="Three screens of the project application on a phone: the overview, the task list and the board" caption="On a phone, the board shows one column at a time." /%}

## Things to try

- Move a card on the board with the select on it, which also works with a keyboard, or drag it with a mouse. The message afterwards takes the move back.
- Complete a project that still has open tasks. The application says what is missing.
- Set a due date after the end of the project. The form points it out and allows it.
- Under **Demo tools**, let the server fail while you save. The dialog keeps what you typed.
- Delete a project. You have to type its key first.

**Reset demo data** brings everything back.

## Run it on your computer

You need Node.js 22.12 or later.

```bash
git clone --depth 1 https://github.com/iSPA-tech/ispa-element.git
cd ispa-element/examples/project-tasks
npm ci
npm run dev
```

The forms use the hook of the React package, see [Forms in React](/guides/react-form). The README there names what the application does by itself, because the package has nothing for it.

## Limits

- It has no server and no login, and one invented person uses it. The data is in the storage of your browser, so write nothing confidential into it.
- Cards can be dragged with a mouse only. On a touch screen and with a keyboard, use the select.
- There are no comments, no files and no notifications.
- The application is in English.
- It was tested in Chromium only, not in Safari, in Firefox or with a screen reader.
