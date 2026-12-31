---
title: Course Registration
description: The desk of a small training centre, made with Laravel, Blade and iSPA Element. Watch the main task as a short film, then run the application with SQLite.
---

A parent calls and asks for a seat in the ceramics course on Tuesday. The person at the desk has to find the course, see whether a seat is free, and put the student on the course or on the waiting list while the parent waits. This application is made for that call.

{% application id="courses" alt="The page of a course, with one free seat, its students and its waiting list" /%}

{% walkthrough name="courses" label="Film of 35 seconds without sound: a full course, an enrolment on the waiting list, a cancelled seat and the next person in line" caption="Lan goes on the waiting list of a full course. Then a seat is cancelled, the application names the next in line, and one button gives the seat. No sound, 35 seconds." /%}

## What it does

| Screen | What it is for |
| --- | --- |
| Today | Find a course, see free seats with somebody waiting, and the courses that start in the next seven days |
| Courses | Search by title, weekday, teacher or room, filter by status and term, 10 courses on a page |
| A course | Its students, the waiting list in order, notes about calls, and the latest changes |
| Enrol a student | A dialog that finds the student and offers a seat or the waiting list |
| Students | The students and their courses |
| List for the teacher | A page to print, with a box for each date |

{% screenshot name="courses-list" alt="The list of courses with the search field, two filters, a bar of seats in each row and the page numbers" caption="Page 2 of the course list. The page numbers are links that Laravel made." /%}

{% screenshot name="courses-enrol" alt="The dialog to enrol a student, with two students found and the choice between a seat and the waiting list" caption="Enrolling. The select asks the server for students while a name is typed." /%}

{% screenshot name="courses-phone" alt="Three screens of the course application on a phone: today, a course and the dialog to enrol a student" caption="On a phone, each row of a table becomes a block of labels and values." /%}

## How Laravel and the components share the work

**A paginator goes into the table as it is.** The controller calls `paginate(10)`, the table takes the paginator as its `data-source`, and a pagination component below it writes ordinary links with `?page=2`. They work without JavaScript.

**Messages come from the validator.** A form request or a `ValidationException` sends the person back, and `<x-ispa::form-item name="seats">` shows the first message of `seats` under its field. The form also lists all messages at its top.

{% screenshot name="courses-error" alt="The form of a course after a refused save: a summary at the top and a message under the field Seats" caption="Thirteen people have a seat, so the course cannot shrink to ten. The rule is on the server." /%}

**The limit of seats is kept on the server.** Every change of an enrolment is one database transaction in one class. The first statement writes the row of the course, so a second request waits and then reads the new number. A test sends six requests for the last seat at the same time, and one gets it. It ran on SQLite only, not on MySQL or PostgreSQL.

The pattern [Table with pages from the server](/patterns#server-pagination) and the tutorial [Your first CRUD with Blade](/guides/first-crud-blade) show the same steps in a smaller example.

## Run it on your computer

You need PHP 8.3 or later with the extensions `intl` and `pdo_sqlite`, Composer, and Node.js 22.12 or later. The database is one SQLite file, so there is no database server to set up.

```bash
git clone --depth 1 https://github.com/iSPA-tech/ispa-element.git
cd ispa-element/examples/course-registration
composer install
composer setup
php artisan serve
```

Then open `http://127.0.0.1:8000`. `composer setup` writes `.env`, the database, the example data and the assets. `composer reset-database` deletes everything you entered and brings the example data back.

## Limits

- It is not online, and there is no demonstration on this site. Laravel draws each page on a server.
- It has no login and no permissions. The person at the desk is chosen from a list.
- It does not notice two courses in one room at the same time, and it knows no holidays.
- A free seat does not go to the next person by itself. Somebody calls first.
- Enrolling needs JavaScript.
- The browser tests ran in Chromium only.
- The course list leaves out the year of a first date, also when the course ends in the next year.
