---
title: Upgrading
description: How iSPA Element versions are numbered, what a version range accepts, and what changes after 2026.12.18.
---

## Version numbers

Every package carries the same number, `YYYY.M.N`: the year, the month, and a counter that grows with each release in that month. The month and the counter have no leading zero. `2027.1.1` is a version; `2027.01.01` is not, and npm rejects it.

Install the packages you use at the same number.

## A caret range stops at the end of the year

Package managers read the first part of a version as the major number. A range such as `^2026.12.18` therefore accepts every later release of 2026 and none of 2027:

| Range | Accepts `2027.1.1` |
|---|---|
| `^2026.12.18` | No |
| `~2026.12.18` | No |
| `>=2026.12.18` | Yes |
| `^2026.12.18 \|\| ^2027.1.0` | Yes |

After the first release of a new year, change the range by hand, in `package.json` for npm and in `composer.json` for `ispa-tech/element-blade`. Read this page first: a new year does not by itself mean a breaking change, and a change of behaviour is always listed here.

## Changes in the release after 2026.12.18

These are changes of behaviour. None removes a prop, an event or a slot.

**Form rules.** A rule that only says `required` again accepts a number, a boolean, a list, a date or an object when the form item has a label. From 2026.12.11 to 2026.12.18 such a value was rejected, see [Troubleshooting](/guides/troubleshooting). A `type` that you added as a workaround can stay.

**Popconfirm, when the confirm handler returns a promise that rejects.** In React, plain HTML, Alpine and Blade the panel now stays open and OK can be pressed again, as it already did in Vue. A page that relied on the panel closing after a failure must close it itself.

**Popconfirm for a destructive action.** In React, plain HTML, Alpine and Blade the focus now starts on Cancel, and returns to Cancel after a rejection. A plain confirmation still starts on OK. A test that presses Enter right after opening a destructive confirmation now cancels it.

**Popconfirm that is closed and opened again while an answer is pending.** The late answer no longer closes the new panel or ends its wait (Vue, Alpine, Blade).

**Required fields in Vue.** A control inside a required `i-form-item` now has `aria-required="true"`: input, textarea, number input, select, auto-complete, cascader, OTP input and colour input. An `aria-required` that you pass yourself wins.

**Alpine class list.** `dist/classes.txt` now also lists the classes that the plugin switches from JavaScript. Projects that follow the Blade guide need no change.

## Deprecated

`variant="danger"` on a button is deprecated since 2026.12.17. Mark a destructive action with the `danger` prop: `<i-button danger>`. The old value keeps working.
