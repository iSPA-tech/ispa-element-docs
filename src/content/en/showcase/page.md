---
title: Showcase
description: Applications built with iSPA Element that you can open and use, with their source code.
---

These applications run in your browser. They use the released packages, their data is invented, and they have no server and no account. What you change stays in your browser.

## Library Management

A lending desk for a small library, made with Vue. [Open Library Management](https://element.ispa.tech/showcase/library/), or read [its source code](https://github.com/iSPA-tech/ispa-element/tree/main/examples/library-management).

| Screen | What it is for |
| --- | --- |
| Today | Loans that are overdue or due today, with Return and Renew |
| Lend a book | Choose a reader and a book, check the dates, and add a reader on the spot |
| Loans and returns | Search by reader, card, title or ISBN |
| Books | Search and filter, add, edit and delete |
| Readers | Accounts, the books on loan, the history, and blocking |

Some things to try:

- Under **Demo tools**, let the server answer slowly or let it fail, and look at what each screen does.
- Empty the library to see the empty states. **Reset demo data** brings everything back.
- Add a reader with an email address that another reader has. The refusal of the server is shown at its field.
- Return a book with the keyboard. The focus goes to the next loan.

The application is in English. It is a preview, and it was tested in Chromium only.

## Admin list

One list with filters, a table and an edit form, made with Vue, in English and Vietnamese. [Open the admin list](https://examples-element.ispa.tech/demo/admin-list/), or read [its source code](https://github.com/iSPA-tech/ispa-element/tree/main/examples/vue-admin-list).

**Simulate** at the top makes the requests slow or lets them fail. The filters, the page and the form keep their state.

## Smaller applications

The repository also has small applications for [React](https://github.com/iSPA-tech/ispa-element/tree/main/examples/react-admin-list), [Next.js](https://github.com/iSPA-tech/ispa-element/tree/main/examples/next), [Astro](https://github.com/iSPA-tech/ispa-element/tree/main/examples/astro) and [SvelteKit](https://github.com/iSPA-tech/ispa-element/tree/main/examples/sveltekit). They are not online; run them on your own computer.

To begin a project of your own, take a [starter](/starters).
