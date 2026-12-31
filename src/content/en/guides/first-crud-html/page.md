---
title: Your first CRUD with plain HTML
description: From an empty folder to a list of products that you can search, sort, page, add, edit and delete, without a framework and without a build step.
---

You build one page that manages products: a table with search, sorting and pages, a dialog to add and edit, and a question before a delete. The page talks to a small server, so you also see the slow, empty and failed states, and a value that only the server can refuse.

Every code block below is a complete file. Copy it as it is. The tutorials for [Vue](/guides/first-crud-vue), [React](/guides/first-crud-react) and [Laravel Blade](/guides/first-crud-blade) build a page of the same kind.

You should know HTML, CSS and some JavaScript: `fetch`, `async` and events. You need Node.js 22.12 or later with npm. It downloads the library and runs the small server. The page itself needs neither.

## 1. Get the two files

```bash
mkdir my-products
cd my-products
npm init -y
npm install --save-exact @ispa-tech/element-html@2026.12.28
cp node_modules/@ispa-tech/element-html/dist/element.css .
cp node_modules/@ispa-tech/element-html/dist/element.iife.js .
```

On Windows, use PowerShell, or copy the two files by hand.

`element.css` has the look of every component, and `element.iife.js` has their behaviour. Your page loads these two copies, and nothing from `node_modules`.

At the end the folder holds these files of yours: `server.mjs`, `index.html`, `style.css`, `api.js` and `app.js`.

## 2. Add a small server

This server stands in for your real API, and it also sends the files of the page to the browser. It keeps a few products in memory and forgets the changes when it stops. It answers in the format of Laravel: a page of records has `data`, `total` and `per_page`, and a refused form has the status 422 and `errors` with a list of messages for each field.

Create `server.mjs`:

```js
// Stands in for a real API while you learn. It has no login: do not put it online.
import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'

const PORT = Number(process.env.PORT) || 3001
const PER_PAGE = 5
let nextId = 1
let products = ['Desk lamp', 'Office chair', 'Notebook', 'Pencil case', 'Wall clock', 'Book stand', 'Paper tray', 'Whiteboard'].map(
  (name, index) => ({ id: nextId++, name, sku: `P-${101 + index}`, price: 12.5 + index * 4 }),
)

/** The files that the browser may have. Nothing else in the folder is sent. */
const FILES = {
  '/': ['index.html', 'text/html'],
  '/style.css': ['style.css', 'text/css'],
  '/element.css': ['element.css', 'text/css'],
  '/element.iife.js': ['element.iife.js', 'text/javascript'],
  '/api.js': ['api.js', 'text/javascript'],
  '/app.js': ['app.js', 'text/javascript'],
}

/** What the server refuses: field name, then messages. */
function check({ name, sku, price }, id) {
  const errors = {}
  if (!String(name ?? '').trim()) errors.name = ['Enter a name.']
  const code = String(sku ?? '').trim()
  if (!code) errors.sku = ['Enter a SKU.']
  else if (products.some((product) => product.id !== id && product.sku.toLowerCase() === code.toLowerCase())) {
    errors.sku = ['Another product already has this SKU.']
  }
  if (typeof price !== 'number' || price < 0) errors.price = ['Enter a price of 0 or more.']
  return errors
}

/** `name` or `price` sorts upwards, `-name` or `-price` downwards. Anything else keeps the order of the list. */
function sorted(list, sort) {
  const key = sort.replace('-', '')
  if (key !== 'name' && key !== 'price') return list
  const sign = sort.startsWith('-') ? -1 : 1
  return list.toSorted((a, b) => sign * (key === 'price' ? a.price - b.price : a.name.localeCompare(b.name)))
}

async function answer(request, url) {
  const [path, id] = url.pathname.match(/^\/api\/products(?:\/(\d+))?$/) ?? []
  if (!path) return [404, { message: 'Not found.' }]

  if (request.method === 'GET') {
    const search = (url.searchParams.get('search') ?? '').trim().toLowerCase()
    const page = Number(url.searchParams.get('page')) || 1
    const found = products.filter((product) => `${product.name} ${product.sku}`.toLowerCase().includes(search))
    const list = sorted(found, url.searchParams.get('sort') ?? '')
    return [200, { data: list.slice((page - 1) * PER_PAGE, page * PER_PAGE), total: found.length, per_page: PER_PAGE }]
  }

  const old = products.find((product) => product.id === Number(id))
  if (id && !old) return [404, { message: 'This product is gone.' }]
  if (request.method === 'DELETE') {
    products = products.filter((product) => product !== old)
    return [204]
  }

  let body = ''
  for await (const chunk of request) body += chunk
  const input = JSON.parse(body)
  const errors = check(input, old?.id)
  if (Object.keys(errors).length) return [422, { message: 'The product was refused.', errors }]
  const product = { id: old?.id ?? nextId++, name: input.name.trim(), sku: input.sku.trim(), price: input.price }
  products = old ? products.map((other) => (other === old ? product : other)) : [product, ...products]
  return [old ? 200 : 201, product]
}

createServer(async (request, response) => {
  const url = new URL(request.url, 'http://localhost')
  if (Object.hasOwn(FILES, url.pathname)) {
    const [file, type] = FILES[url.pathname]
    const content = await readFile(new URL(file, import.meta.url)).catch(() => null)
    response.writeHead(content ? 200 : 404, { 'Content-Type': `${type}; charset=utf-8` }).end(content ?? `${file} is missing.`)
    return
  }
  // Slow on purpose, so that you see the loading state.
  await new Promise((resolve) => setTimeout(resolve, 400))
  const [status, body] = await answer(request, url).catch(() => [500, { message: 'The server failed.' }])
  response.writeHead(status, { 'Content-Type': 'application/json' }).end(body && JSON.stringify(body))
}).listen(PORT, 'localhost', () => console.log(`The page: http://localhost:${PORT}`))
```

Start it in a terminal of its own, in the project folder, and leave it running:

```bash
node server.mjs
```

Open `http://localhost:3001/api/products`. You see the first five products as JSON. The page itself comes in the next steps.

## 3. Write the page

All the markup stands in this file, also the markup of one row and of one message. Those two are in a `<template>`: the browser does not show it, and the script copies one for each product or message.

Create `index.html`:

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Products</title>
    <link rel="icon" href="data:," />
    <!-- Light or dark, as the computer is set. -->
    <script>
      const system = matchMedia('(prefers-color-scheme: dark)')
      const follow = () => {
        document.documentElement.dataset.theme = system.matches ? 'dark' : 'light'
      }
      follow()
      system.addEventListener('change', follow)
    </script>
    <link rel="stylesheet" href="element.css" />
    <link rel="stylesheet" href="style.css" />
    <script src="element.iife.js" defer></script>
    <script src="app.js" type="module"></script>
  </head>
  <body>
    <main>
      <div class="bar">
        <h1>Products</h1>
        <button type="button" id="add" class="ispa-button ispa-button--primary ispa-button--base">Add product</button>
      </div>

      <form id="search-form" class="search" role="search">
        <span class="ispa-input ispa-input--base ispa-input--default ispa-input--full">
          <span class="ispa-input__field ispa-input__field--base ispa-input__field--default">
            <input class="ispa-input__input" id="search" aria-label="Search products" placeholder="Name or SKU" autocomplete="off" />
          </span>
        </span>
        <button type="submit" class="ispa-button ispa-button--default ispa-button--base">Search</button>
      </form>

      <p id="status" class="muted" role="status"></p>

      <div id="failed" role="alert" class="ispa-alert ispa-alert--danger ispa-alert--plain ispa-alert--beside" hidden>
        <div class="ispa-alert__row ispa-alert__row--plain">
          <div class="ispa-alert__body ispa-alert__body--beside">
            <div class="ispa-alert__message">The products did not load.</div>
          </div>
          <div class="ispa-alert__action">
            <button type="button" id="retry" class="ispa-button ispa-button--default ispa-button--base">Try again</button>
          </div>
        </div>
      </div>

      <div id="empty" class="ispa-empty ispa-empty--default" hidden>
        <p id="empty-title" class="ispa-empty__title"></p>
        <p id="empty-text" class="ispa-empty__description"></p>
        <div class="ispa-empty__action">
          <button type="button" id="show-all" class="ispa-button ispa-button--default ispa-button--base">Show all products</button>
        </div>
      </div>

      <div id="list" hidden>
        <ispa-table id="table">
          <div class="ispa-table ispa-table--large">
            <table class="ispa-table__table">
              <caption class="ispa-table__caption">Products</caption>
              <thead>
                <tr>
                  <th class="ispa-table__head ispa-table__head--small" scope="col" aria-sort="none">
                    <button type="button" class="ispa-table__sort">
                      <span class="ispa-table__sort-text">Product</span>
                      <span class="ispa-table__sorter" aria-hidden="true">
                        <svg class="ispa-table__sorter-up" viewBox="0 0 1024 1024" fill="currentColor"><path d="M858.9 689L530.5 308.2c-9.4-10.9-27.5-10.9-37 0L165.1 689c-12.2 14.2-1.2 35 18.5 35h656.8c19.7 0 30.7-20.8 18.5-35z" /></svg>
                        <svg class="ispa-table__sorter-down" viewBox="0 0 1024 1024" fill="currentColor"><path d="M840.4 300H183.6c-19.7 0-30.7 20.8-18.5 35l328.4 380.8c9.4 10.9 27.5 10.9 37 0L858.9 335c12.2-14.2 1.2-35-18.5-35z" /></svg>
                      </span>
                    </button>
                  </th>
                  <th class="ispa-table__head ispa-table__head--small ispa-table__head--end" scope="col" aria-sort="none" style="width: 7rem">
                    <button type="button" class="ispa-table__sort">
                      <span class="ispa-table__sort-text" style="text-align: end">Price</span>
                      <span class="ispa-table__sorter" aria-hidden="true">
                        <svg class="ispa-table__sorter-up" viewBox="0 0 1024 1024" fill="currentColor"><path d="M858.9 689L530.5 308.2c-9.4-10.9-27.5-10.9-37 0L165.1 689c-12.2 14.2-1.2 35 18.5 35h656.8c19.7 0 30.7-20.8 18.5-35z" /></svg>
                        <svg class="ispa-table__sorter-down" viewBox="0 0 1024 1024" fill="currentColor"><path d="M840.4 300H183.6c-19.7 0-30.7 20.8-18.5 35l328.4 380.8c9.4 10.9 27.5 10.9 37 0L858.9 335c12.2-14.2 1.2-35-18.5-35z" /></svg>
                      </span>
                    </button>
                  </th>
                  <th class="ispa-table__head ispa-table__head--small ispa-table__head--end" scope="col" style="width: 8rem">Actions</th>
                </tr>
              </thead>
              <tbody id="rows"></tbody>
            </table>
          </div>
        </ispa-table>

        <nav id="pages" class="ispa-pagination ispa-pagination--base" aria-label="Pages">
          <ul class="ispa-pagination__list">
            <li class="ispa-pagination__entry">
              <button type="button" id="previous" class="ispa-pagination__item ispa-pagination__item--base" aria-label="Previous page">
                <svg class="ispa-pagination__icon" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12.5 4 6.5 10l6 6" /></svg>
              </button>
            </li>
            <li id="page" class="ispa-pagination__total"></li>
            <li class="ispa-pagination__entry">
              <button type="button" id="next" class="ispa-pagination__item ispa-pagination__item--base" aria-label="Next page">
                <svg class="ispa-pagination__icon" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m7.5 4 6 6-6 6" /></svg>
              </button>
            </li>
          </ul>
        </nav>
      </div>
    </main>

    <!-- One dialog adds and edits. A press beside it does not close it, so that nobody loses what was typed. -->
    <ispa-dialog>
      <dialog id="dialog" class="ispa-modal ispa-modal--top" aria-labelledby="dialog-title" closedby="closerequest">
        <div class="ispa-modal__wrap">
          <div class="ispa-modal__layout ispa-modal__layout--top">
            <div class="ispa-modal__panel ispa-modal__panel--top" style="width: 520px">
              <div class="ispa-modal__header">
                <h2 id="dialog-title" class="ispa-modal__title"></h2>
              </div>
              <ispa-form>
                <form id="product-form">
                  <div class="ispa-modal__body">
                    <div id="not-saved" role="alert" class="ispa-alert ispa-alert--danger ispa-alert--plain ispa-alert--beside ispa-alert--pushed" hidden>
                      <div class="ispa-alert__row ispa-alert__row--plain">
                        <div class="ispa-alert__body ispa-alert__body--beside">
                          <div class="ispa-alert__message">The product was not saved. Try again.</div>
                        </div>
                      </div>
                    </div>
                    <div class="ispa-form-item ispa-form-item--vertical ispa-form-item--default">
                      <label class="ispa-form-item__label ispa-form-item__label--vertical" for="name"><span class="ispa-form-item__required" aria-hidden="true">*</span>Name</label>
                      <div class="ispa-form-item__body">
                        <span class="ispa-input ispa-input--base ispa-input--default ispa-input--full">
                          <span class="ispa-input__field ispa-input__field--base ispa-input__field--default">
                            <input class="ispa-input__input" id="name" name="name" required autocomplete="off" data-value-missing="Enter a name." />
                          </span>
                        </span>
                        <div class="ispa-form-item__help ispa-form-item__help--default"></div>
                      </div>
                    </div>
                    <div class="ispa-form-item ispa-form-item--vertical ispa-form-item--default">
                      <label class="ispa-form-item__label ispa-form-item__label--vertical" for="sku"><span class="ispa-form-item__required" aria-hidden="true">*</span>SKU</label>
                      <div class="ispa-form-item__body">
                        <span class="ispa-input ispa-input--base ispa-input--default ispa-input--full">
                          <span class="ispa-input__field ispa-input__field--base ispa-input__field--default">
                            <input class="ispa-input__input" id="sku" name="sku" required autocomplete="off" data-value-missing="Enter a SKU." />
                          </span>
                        </span>
                        <div class="ispa-form-item__help ispa-form-item__help--default"></div>
                      </div>
                    </div>
                    <div class="ispa-form-item ispa-form-item--vertical ispa-form-item--default">
                      <label class="ispa-form-item__label ispa-form-item__label--vertical" for="price"><span class="ispa-form-item__required" aria-hidden="true">*</span>Price</label>
                      <div class="ispa-form-item__body">
                        <span class="ispa-input-number ispa-input-number--base ispa-input-number--default ispa-input-number--plain" style="width: 144px">
                          <span class="ispa-input-number__field ispa-input-number__field--base ispa-input-number__field--default">
                            <input type="number" class="ispa-input-number__input ispa-input-number__input--base" id="price" name="price" required min="0" step="0.01" data-value-missing="Enter a price." data-range-underflow="Enter a price of 0 or more." data-step-mismatch="Use at most two decimals." />
                          </span>
                        </span>
                        <div class="ispa-form-item__help ispa-form-item__help--default"></div>
                      </div>
                    </div>
                  </div>
                  <div class="ispa-modal__footer">
                    <button type="button" class="ispa-button ispa-button--default ispa-button--base" commandfor="dialog" command="request-close">Cancel</button>
                    <button type="submit" id="save" class="ispa-button ispa-button--primary ispa-button--base">Save</button>
                  </div>
                </form>
              </ispa-form>
              <!-- Last, so that the first focus goes to the field Name. -->
              <button type="button" class="ispa-modal__close" aria-label="Close" commandfor="dialog" command="request-close">
                <svg class="ispa-modal__close-icon" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" /></svg>
              </button>
            </div>
          </div>
        </div>
      </dialog>
    </ispa-dialog>

    <!-- The messages after a save or a delete. A screen reader says what is added here. -->
    <div class="ispa-toast">
      <div id="messages" class="ispa-toast__list" role="status"></div>
    </div>

    <template id="message-template">
      <div class="ispa-toast__item">
        <svg data-kind="success" class="ispa-toast__icon ispa-toast__icon--success" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" /></svg>
        <svg data-kind="danger" class="ispa-toast__icon ispa-toast__icon--danger" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" /></svg>
        <div class="ispa-toast__content"></div>
      </div>
    </template>

    <template id="row-template">
      <tr class="ispa-table__row">
        <td class="ispa-table__cell ispa-table__cell--small">
          <strong data-part="name"></strong>
          <span data-part="sku" class="muted"></span>
        </td>
        <td data-part="price" class="ispa-table__cell ispa-table__cell--small ispa-table__cell--end"></td>
        <td class="ispa-table__cell ispa-table__cell--small ispa-table__cell--end">
          <button type="button" data-part="edit" class="ispa-button ispa-button--text ispa-button--sm">Edit</button>
          <ispa-popconfirm description="This cannot be undone." ok-text="Delete" danger>
            <button type="button" data-part="delete" class="ispa-button ispa-button--text-danger ispa-button--sm">Delete</button>
          </ispa-popconfirm>
        </td>
      </tr>
    </template>
  </body>
</html>
```

- A component is markup with classes. Look up others on the [component pages](/components): choose HTML as the platform, and copy the code of an example.
- The tags `<ispa-table>`, `<ispa-form>`, `<ispa-dialog>` and `<ispa-popconfirm>` add the behaviour. [Getting started with plain HTML](/getting-started/html#how-the-components-work) explains how.
- The checks of the browser are attributes: `required`, `min` and `step`. `<ispa-form>` writes the text of `data-value-missing`, `data-range-underflow` or `data-step-mismatch` under the field.

The components do not style the page around them. Create `style.css`:

```css
body {
  margin: 0;
  background: var(--color-bg);
  color: var(--color-ink);
  font: 16px/1.5 system-ui, sans-serif;
}

/* The space at the end keeps the pages free of the messages in the corner. */
main {
  max-width: 56rem;
  margin: 0 auto;
  padding: 2rem 1rem 7rem;
}

.bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem;
}

.bar h1 {
  margin: 0 auto 0 0;
  font-size: 1.5rem;
}

.search {
  display: flex;
  gap: 0.5rem;
  margin-top: 1.5rem;
}

.muted {
  color: var(--color-ink-muted);
  font-size: 0.875rem;
}

#rows .muted {
  display: block;
}

#pages {
  margin-top: 1rem;
}
```

## 4. Write the requests

Create `api.js`. It is the only file that knows the addresses of the server:

```js
/** When the server refuses a form (status 422), the error has `errors`: field name, then messages. */
async function send(path, options = {}) {
  const response = await fetch(`/api/products${path}`, {
    ...options,
    headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
  })
  if (!response.ok) {
    const error = new Error(`The server answered with status ${response.status}`)
    if (response.status === 422) error.errors = (await response.json()).errors
    throw error
  }
  return response.status === 204 ? null : response.json()
}

/** `query` has `search`, `sort` and `page`. */
export function listProducts(query, signal) {
  return send(`?${new URLSearchParams(query)}`, { signal })
}

/** Adds a product, or changes the one with this id. */
export function saveProduct(input, id) {
  return send(id ? `/${id}` : '', { method: id ? 'PUT' : 'POST', body: JSON.stringify(input) })
}

export function deleteProduct(id) {
  return send(`/${id}`, { method: 'DELETE' })
}
```

## 5. Write the script

Create `app.js`:

```js
import { deleteProduct, listProducts, saveProduct } from './api.js'

const $ = (id) => document.getElementById(id)
const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' })

/** A copy of the first element in a template. */
const copy = (id) => document.importNode($(id).content, true).firstElementChild

/** A busy button shows a spinner, keeps the focus and ignores presses. */
function setBusy(button, busy) {
  button.querySelector('.ispa-button__spinner')?.remove()
  if (busy) {
    button.setAttribute('aria-busy', 'true')
    button.setAttribute('aria-disabled', 'true')
    button.insertAdjacentHTML('afterbegin', '<span class="ispa-button__spinner" aria-hidden="true"></span>')
  } else {
    button.removeAttribute('aria-busy')
    button.removeAttribute('aria-disabled')
  }
}

/** A message in the corner. `kind` is `success` or `danger`. It leaves after 6 seconds. */
function say(text, kind = 'success') {
  const item = copy('message-template')
  for (const icon of item.querySelectorAll('svg')) if (icon.dataset.kind !== kind) icon.remove()
  item.querySelector('.ispa-toast__content').textContent = text
  $('messages').append(item)
  setTimeout(() => item.remove(), 6000)
}

// ---- The list ----

const query = { search: '', sort: '', page: 1 } // what the list was asked for
let lastPage = 1
let controller

/** Asks for the list. `change` has the parts of `query` that are new. */
async function load(change = {}) {
  Object.assign(query, change)
  // Only the newest request counts: an older one is stopped, and its answer is dropped.
  controller?.abort()
  const { signal } = (controller = new AbortController())
  $('status').textContent = 'Loading products…'
  setBusy($('retry'), true)
  // The rows are about to be replaced. Until then their buttons ignore presses, so that no question disappears while it is read.
  for (const button of $('rows').querySelectorAll('button')) button.setAttribute('aria-disabled', 'true')
  const answer = await listProducts(query, signal).catch(() => null)
  if (signal.aborted) return
  // The last row of the last page was deleted: show the page before it.
  if (answer && !answer.data.length && query.page > 1) return load({ page: query.page - 1 })
  setBusy($('retry'), false)
  show(answer)
}

/** Draws the answer. Without one, the request has failed. */
function show(answer) {
  const focused = document.activeElement
  const oldRow = focused.closest('#rows tr')
  const oldPosition = oldRow?.sectionRowIndex

  const products = answer?.data ?? []
  $('status').textContent = answer ? `Number of products: ${answer.total}` : ''
  $('failed').hidden = Boolean(answer)
  $('list').hidden = !products.length
  $('rows').replaceChildren(...products.map(drawRow))

  $('empty').hidden = !answer || products.length > 0
  $('empty-title').textContent = query.search ? 'No match' : 'No products yet'
  $('empty-text').textContent = query.search ? 'No product has this name or SKU.' : 'Add the first one with the button at the top.'
  $('show-all').hidden = !query.search

  if (answer) lastPage = Math.max(1, Math.ceil(answer.total / answer.per_page))
  $('pages').hidden = lastPage === 1
  $('page').textContent = `Page ${query.page} of ${lastPage}`
  $('previous').setAttribute('aria-disabled', String(query.page === 1))
  $('next').setAttribute('aria-disabled', String(query.page === lastPage))

  // What had the focus is gone or hidden: go to the same product, to the one that took its place, or to what comes first.
  if (!focused.getClientRects().length) {
    const rows = [...$('rows').rows]
    const row = oldRow && (rows.find((one) => one.dataset.id === oldRow.dataset.id) ?? rows[oldPosition] ?? rows.at(-1))
    const target = row?.querySelector('button') ?? (answer ? $('search') : $('retry'))
    target.focus()
  }
}

/** Data goes into the page with `textContent` and `setAttribute`, never with `innerHTML`: a name can hold markup. */
function drawRow(product) {
  const row = copy('row-template')
  const part = (name) => row.querySelector(`[data-part="${name}"]`)
  row.dataset.id = product.id
  part('name').textContent = product.name
  part('sku').textContent = product.sku
  part('price').textContent = money.format(product.price)
  part('edit').setAttribute('aria-label', `Edit ${product.name}`)
  part('edit').addEventListener('click', () => openDialog(product))
  part('delete').setAttribute('aria-label', `Delete ${product.name}`)
  const question = row.querySelector('ispa-popconfirm')
  question.setAttribute('question', `Delete ${product.name}?`)
  // Delete is busy until the promise is done. When it fails, the question stays open.
  question.addEventListener('ispa:confirm', (event) => event.detail.wait(remove(product)))
  return row
}

/** Without a search and without sorting, on page 1. */
function showAll() {
  $('search').value = ''
  for (const head of $('table').querySelectorAll('[aria-sort]')) head.setAttribute('aria-sort', 'none')
  return load({ search: '', sort: '', page: 1 })
}

function turn(step) {
  const page = query.page + step
  if (page >= 1 && page <= lastPage) load({ page })
}

$('search-form').addEventListener('submit', (event) => {
  event.preventDefault()
  load({ search: $('search').value.trim(), page: 1 })
})
// The table can only sort the rows it has. The server knows all pages, so it does the sorting here.
$('table').addEventListener('ispa:sort', (event) => {
  event.preventDefault()
  const { column, order } = event.detail
  const name = ['name', 'price'][column]
  load({ sort: { ascending: name, descending: `-${name}`, none: '' }[order], page: 1 })
})
$('previous').addEventListener('click', () => turn(-1))
$('next').addEventListener('click', () => turn(1))
$('retry').addEventListener('click', () => load())
$('show-all').addEventListener('click', showAll)

// ---- Add, edit and delete ----

const dialog = $('dialog')
const form = $('product-form')
let editing = null // the product in the dialog, or null for a new one

function openDialog(product) {
  editing = product
  form.reset() // takes away the old values and the old messages
  $('not-saved').hidden = true
  $('dialog-title').textContent = product ? 'Edit product' : 'Add product'
  if (product) for (const name of ['name', 'sku', 'price']) $(name).value = product[name]
  dialog.showModal()
}

/** While a product is saved, the dialog cannot be closed. */
function setSaving(saving) {
  setBusy($('save'), saving)
  dialog.setAttribute('closedby', saving ? 'none' : 'closerequest')
}

$('add').addEventListener('click', () => openDialog(null))

dialog.addEventListener('cancel', (event) => {
  if ($('save').hasAttribute('aria-busy')) event.preventDefault()
})

// Runs when the browser has found no fault in the fields. While Save is busy, the element script stops a second submit.
form.addEventListener('submit', async (event) => {
  event.preventDefault()
  $('not-saved').hidden = true
  setSaving(true)
  try {
    const product = await saveProduct({ name: $('name').value, sku: $('sku').value, price: $('price').valueAsNumber }, editing?.id)
    setSaving(false)
    dialog.close()
    say(`${product.name} was saved.`)
    // A new product is the first of the full list. After an edit, the list stays where it is.
    if (editing) load()
    else showAll()
  } catch (error) {
    setSaving(false)
    showErrors(error.errors)
  }
})

/** Shows each message of the server at its field. Without one, a line above the form says that nothing was saved. */
function showErrors(errors = {}) {
  let shown = false
  for (const [name, messages] of Object.entries(errors)) {
    const field = form.elements.namedItem(name)
    if (!field) continue
    field.setCustomValidity(messages[0])
    shown = true
  }
  if (!shown) return void ($('not-saved').hidden = false)
  // Writes the messages under the fields, and moves the focus to the first one.
  form.reportValidity()
  // The messages stay until the field changes, but they do not stop the next save.
  for (const field of form.elements) field.setCustomValidity('')
}

async function remove(product) {
  try {
    await deleteProduct(product.id)
  } catch (error) {
    say(`${product.name} was not deleted.`, 'danger')
    throw error
  }
  say(`${product.name} was deleted.`)
  load()
}

load()
```

Three things are written by hand here, because the package has only their look:

- **The pages.** The [pagination](/components/pagination) is made of classes, so `show` and `turn` do the counting.
- **The messages.** The styles of the [toast](/components/toast) are in `element.css`, but no script shows one. `say` does it.
- **The errors of the server.** `<ispa-form>` shows what the browser finds. `showErrors` gives the messages of the server to the browser with `setCustomValidity`, and they appear in the same place.

## 6. Try it

The server of step 2 is still running. Open `http://localhost:3001`, and try each state:

| Do this | You see |
| --- | --- |
| Go to page 2 | The old rows stay until the new ones arrive |
| Press **Price** in the table, twice | The cheapest product of all pages first, then the most expensive one |
| Search for `clock`, then for `zzz` | One product, then "No match" with a way back |
| Add a product and leave every field empty | A message at each field; nothing is sent |
| Add a product with the SKU `P-101` | The message of the server at the field SKU; what you typed is still there |
| Add a product with the name `<b>Bold</b>` | The name as you typed it, not in bold |
| Delete a product | A question first, then a message |
| Stop `node server.mjs` with Ctrl+C, and search | "The products did not load." Start the server again and press **Try again** |

Do not reload the page while the server is stopped: the page itself comes from it too.

To put the page online, copy `index.html`, `style.css`, `api.js`, `app.js`, `element.css` and `element.iife.js` to your web server, beside an API that answers under `/api/products`. `server.mjs`, `package.json` and `node_modules` stay at home.

## If something goes wrong

| What you see | Reason |
| --- | --- |
| "Failed to load resource" or 404 for `element.css` or `element.iife.js` in the console | The two files are not beside `index.html`. Repeat the two lines with `cp` of step 1 |
| The heading, the button and the search field, but no table | You opened `index.html` from the disk, where the browser does not run `app.js`. Open `http://localhost:3001` |
| "The products did not load." at once | The page comes from another server than `server.mjs`, so nothing answers under `/api/products`. Open `http://localhost:3001` |
| `EADDRINUSE` in the terminal | Another program uses port 3001. Change `3001` at the top of `server.mjs`, and open the new address |
| Delete asks nothing and does nothing | `element.iife.js` was not loaded |
| A change in a file has no effect | Reload the page. After a change in `server.mjs`, start the server again |

More is in [Troubleshooting](/guides/troubleshooting).

## Limits

- **The page needs its script.** Without JavaScript it shows no products. If it has to work without, your server has to draw the rows and receive the forms.
- **A message leaves after 6 seconds,** also while the pointer is on it, and it has no close button. The toasts of the Vue and React packages can do more.
- **The search and the page are not in the address.** A reload starts again on page 1, and Back leaves the page.
- **The server has to check everything again.** It also has to know who may do what. The page only spares people a request.
- **Tested** in the Chromium, Firefox and WebKit builds of Playwright, at 320 px and 1280 px, in light and dark. It was not tested in an installed Safari, on a phone or with a screen reader.

## Next steps

- **Use your own API.** Change `api.js` only. If it answers in another format, translate it there. A Laravel controller that returns `Product::paginate(5)` and calls `$request->validate()` answers in this one; read `sort` from a fixed list of columns, and give `price` the cast `float` in the model, so that it arrives as a number.
- **Set your own colours** in `style.css`, see [Theming](/guides/theming#map-a-site-palette-without-tailwind-css).
- **Add a select or a date** to the dialog: [Select](/components/select), [Date picker](/components/date-picker). After your script sets their value, call `refresh()`, as [Forms](/getting-started/html#forms) explains.
- **A page that has its own CSS already:** read [Fit it into a project that has its own CSS](/guides/existing-project) first.
- **A new version:** change the number in step 1, copy the two files again, and read [Upgrading](/guides/upgrading).
