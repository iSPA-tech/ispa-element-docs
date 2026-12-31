---
title: Library Management
description: A lending desk made with Vue and iSPA Element. Lend, return and renew books in your browser, then read the source code.
---

A librarian has a reader at the desk and a pile of returned books beside it. This application is made for that moment: the first screen says what is late or due today, and most tasks take one or two steps.

{% application id="library" alt="The screen Today of the library, with figures at the top and the overdue loans below" /%}

## What it does

| Screen | What it is for |
| --- | --- |
| Today | Loans that are overdue or due today, with Return and Renew |
| Lend a book | Choose a reader and a book, check the dates, and add a reader on the spot |
| Loans and returns | Search by reader, card, title or ISBN |
| Books | Search and filter, add, edit and delete |
| Readers | Accounts, the books on loan, the history, and blocking |

{% screenshot name="library-lend" alt="The form to lend a book, with the list of readers that match the typed letters" caption="Lending a book. The list shows the readers that match what was typed." /%}

{% screenshot name="library-phone" alt="Three screens of the library on a phone: Today, the loans, and one reader" caption="On a phone, each table becomes one column with the facts and the buttons of a record together." /%}

## Things to try

- Lend a book to a reader who has five books already. The form says why it is refused.
- Under **Demo tools**, let the server answer slowly or let it fail, and look at what each screen does.
- Add a reader with an email address that another reader has. The refusal of the server is shown at its field.
- Type something into a form and press Back. The application asks before it throws the text away.
- Return a book with the keyboard. The focus goes to the next loan.

**Reset demo data** brings everything back.

## Run it on your computer

You need Node.js 22.12 or later.

```bash
git clone --depth 1 https://github.com/iSPA-tech/ispa-element.git
cd ispa-element/examples/library-management
npm ci
npm run dev
```

The rules, such as the five books for each reader, are plain functions in `src/domain/rules.ts`. The screens ask them, and the simulated server enforces them.

## Limits

- It has no server and no login. The data is in the storage of your browser.
- It has one librarian. A second tab does not redraw by itself when the first one saves.
- The application is in English.
- It was tested in Chromium only, not in Safari, in Firefox or with a screen reader.
