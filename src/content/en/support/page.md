---
title: Status and support
description: What the beta label on the components means, how often a release comes out, who maintains iSPA Element, and where to ask, report a fault or report a vulnerability.
---

This page says how far the library is and what you can expect from the people behind it. It is about version 2026.12.28.

## What beta means

Every component carries the label **beta** today. None is called stable yet, in any package.

- It is published, documented and checked automatically on every change. [Browser support and known limits](/guides/browser-support) says what those checks cover and what nobody has tested.
- Its names and its behaviour can still change with a release. [Upgrading](/guides/upgrading) lists each change that touches your code.
- A fault is corrected in the next release. Older versions get no corrections.

You can use it in production if you install an exact version, read the upgrade notes before you change it, and test the pages that matter to you. If a change of behaviour within a few weeks is a problem for your project, wait for components without the label. There is no date for that.

## Releases

The current packages began on 14 December 2026 and have had a new version almost every day since then. Expect frequent releases, and move to a new one when you need something in it, not each time.

A version such as `2026.12.28` has the year, the month and a counter. The last number counts the releases of the month and is not a day. The [releases on GitHub](https://github.com/iSPA-tech/ispa-element/releases) have the dates.

## Read without a connection

The documentation of a release is also a ZIP file: [the offline copy of 2026.12.28](https://github.com/iSPA-tech/ispa-element/releases/download/v2026.12.28/ispa-element-docs-2026.12.28.zip). Unpack it and open `index.html` in a browser. It has the pages and the search in three languages. The live examples, the playground, the pictures and the applications are only on the web.

You may copy, change and pass on the text of the documentation under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) when you name iSPA as the source. The code examples are under the MIT license.

## Who maintains it

iSPA develops the library in the open, in the GitHub organization [iSPA-tech](https://github.com/iSPA-tech). It is a small open source project. It is free under the MIT license, and there is no paid edition and no part that is held back.

## Questions, faults and ideas

| You want to | Go to |
| --- | --- |
| Report a fault or ask for something | [A new issue](https://github.com/iSPA-tech/ispa-element/issues/new/choose). Say which package, version and browser you use, and add the shortest code that shows it |
| Ask how something is done | [Discussions](https://github.com/iSPA-tech/ispa-element/discussions) |
| Report a mistake on this site | [The issues of the documentation](https://github.com/iSPA-tech/ispa-element-docs/issues) |
| Report a vulnerability | [The private form](https://github.com/iSPA-tech/ispa-element/security/advisories/new). Please do not open a public issue |
| Change the code yourself | [How to contribute](https://github.com/iSPA-tech/ispa-element/blob/main/CONTRIBUTING.md) |

A maintainer reads the reports as soon as possible. There is no promise about the time of an answer, and no support contract.
