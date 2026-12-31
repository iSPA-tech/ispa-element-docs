---
title: Your first CRUD with Vue
description: From an empty folder to a Vue application with a list of products that you can search, page, add, edit and delete, with the errors of a server at the fields.
---

You build one page that manages products: a table with search and pages, a dialog to add and edit, and a question before a delete. The page talks to a small server, so you also see the slow, empty and failed states, and a value that only the server can refuse.

Every code block below is a complete file. Copy it as it is. The tutorials for [React](/guides/first-crud-react) and [Laravel Blade](/guides/first-crud-blade) build the same page.

You need Node.js 22.12 or later with npm. You should have written a Vue component before.

## 1. Create the project

```bash
npm create vite@latest my-products -- --template vue-ts --no-interactive
cd my-products
npm install
npm install --save-exact @ispa-tech/element-vue@2026.12.28 @ispa-tech/element-tokens@2026.12.28 dayjs
npm install --save-dev tailwindcss @tailwindcss/vite
```

If npm asks whether it may install `create-vite`, answer yes. `element-vue` has the components, and `element-tokens` has their colours. Tailwind CSS makes the styles, and `dayjs` is needed by the date pickers. All `@ispa-tech` packages must have the same version.

## 2. Set up Vite and the styles

Replace everything in `vite.config.ts`. The proxy sends each request that starts with `/api` to the server of step 3:

```ts
import tailwindcss from '@tailwindcss/vite'
import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [vue(), tailwindcss()],
  server: { proxy: { '/api': 'http://localhost:3001' } },
})
```

Replace everything in `src/style.css`:

```css
@import "tailwindcss";
@import "@ispa-tech/element-tokens";
@import "@ispa-tech/element-tokens/dark-variant.css";
/* The components carry Tailwind classes, so Tailwind has to read the package. The path starts at this file. */
@source "../node_modules/@ispa-tech/element-vue/dist";

body {
  background: var(--color-bg);
  color: var(--color-ink);
}
```

Replace everything in `src/main.ts`. The new line applies the light or dark theme that the person chose last time:

```ts
import { applyTheme, readTheme } from '@ispa-tech/element-vue'
import { createApp } from 'vue'
import App from './App.vue'
import './style.css'

applyTheme(readTheme())
createApp(App).mount('#app')
```

## 3. Add a small server

This server stands in for your real API. It keeps a few products in memory and forgets the changes when it stops. It answers in the format of Laravel: a page of records has `data`, `total` and `per_page`, and a refused form has the status 422 and `errors` with a list of messages for each field.

Create `server.mjs` in the project folder, beside `package.json`:

```js
// Stands in for a real API while you learn. It has no login: do not put it online.
import { createServer } from 'node:http'

const PER_PAGE = 5
let nextId = 1
let products = ['Desk lamp', 'Office chair', 'Notebook', 'Pencil case', 'Wall clock', 'Book stand', 'Paper tray', 'Whiteboard'].map(
  (name, index) => ({ id: nextId++, name, sku: `P-${101 + index}`, price: 12.5 + index * 4 }),
)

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

async function answer(request) {
  const url = new URL(request.url, 'http://localhost')
  const [, id] = url.pathname.match(/^\/api\/products(?:\/(\d+))?$/) ?? []
  if (!url.pathname.startsWith('/api/products')) return [404, { message: 'Not found.' }]

  if (request.method === 'GET') {
    const search = (url.searchParams.get('search') ?? '').trim().toLowerCase()
    const page = Number(url.searchParams.get('page')) || 1
    const found = products.filter((product) => `${product.name} ${product.sku}`.toLowerCase().includes(search))
    return [200, { data: found.slice((page - 1) * PER_PAGE, page * PER_PAGE), total: found.length, per_page: PER_PAGE }]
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
  // Slow on purpose, so that you see the loading state.
  await new Promise((resolve) => setTimeout(resolve, 400))
  const [status, body] = await answer(request).catch(() => [500, { message: 'The server failed.' }])
  response.writeHead(status, { 'Content-Type': 'application/json' }).end(body && JSON.stringify(body))
}).listen(3001, () => console.log('API: http://localhost:3001/api/products'))
```

Start it in a terminal of its own, and leave it running:

```bash
node server.mjs
```

Open `http://localhost:3001/api/products`. You see the first five products as JSON.

## 4. Write the requests

Create `src/api.ts`. It is the only file that knows the addresses of the server:

```ts
export type Product = { id: number; name: string; sku: string; price: number }
export type ProductInput = { name: string; sku: string; price: number | null }
export type ProductPage = { data: Product[]; total: number; per_page: number }

/** What a failed request throws. `errors` is filled for the status 422: field name, then messages. */
export class ApiError extends Error {
  status: number
  errors: Record<string, string[]>
  constructor(status: number, errors: Record<string, string[]> = {}) {
    super(`The server answered with status ${status}`)
    this.status = status
    this.errors = errors
  }
}

async function send<T>(path: string, init: RequestInit = {}): Promise<T> {
  const response = await fetch(`/api${path}`, {
    ...init,
    headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
  })
  if (!response.ok) throw new ApiError(response.status, response.status === 422 ? (await response.json()).errors : {})
  return response.status === 204 ? (undefined as T) : response.json()
}

export function listProducts(search: string, page: number, signal: AbortSignal) {
  return send<ProductPage>(`/products?${new URLSearchParams({ search, page: String(page) })}`, { signal })
}

/** Adds a product, or changes the one with this id. */
export function saveProduct(input: ProductInput, id?: number) {
  return send<Product>(id ? `/products/${id}` : '/products', { method: id ? 'PUT' : 'POST', body: JSON.stringify(input) })
}

export function deleteProduct(id: number) {
  return send<void>(`/products/${id}`, { method: 'DELETE' })
}
```

## 5. Write the dialog

One dialog adds and edits. Create `src/ProductDialog.vue`:

```vue
<script setup lang="ts">
import { IAlert, IButton, IForm, IFormItem, IInput, IInputNumber, IModal } from '@ispa-tech/element-vue'
import { reactive, ref, watch } from 'vue'
import { ApiError, saveProduct, type Product, type ProductInput } from './api'

const props = defineProps<{ open: boolean; product: Product | null }>()
const emit = defineEmits<{ close: []; saved: [product: Product] }>()

const rules = {
  name: [{ required: true, whitespace: true, message: 'Enter a name.' }],
  sku: [{ required: true, whitespace: true, message: 'Enter a SKU.' }],
  price: [{ required: true, message: 'Enter a price.' }],
}

const form = ref<InstanceType<typeof IForm>>()
const model = reactive<ProductInput>({ name: '', sku: '', price: null })
const saving = ref(false)
const failure = ref('')

// Each time the dialog opens, it starts with the product to edit, or empty.
watch(
  () => props.open,
  (open) => {
    if (!open) return
    failure.value = ''
    Object.assign(model, { name: props.product?.name ?? '', sku: props.product?.sku ?? '', price: props.product?.price ?? null })
  },
)

function close() {
  if (!saving.value) emit('close')
}

/** Runs when every rule has passed. `values` goes back to the form, which knows by it which submit is answered. */
async function save(values: Record<string, unknown>) {
  if (saving.value) return
  saving.value = true
  failure.value = ''
  try {
    emit('saved', await saveProduct({ ...model }, props.product?.id))
  } catch (error) {
    // Status 422: each message goes to its field. Everything else is shown above the form.
    if (error instanceof ApiError && error.status === 422) form.value?.setFieldErrors(error.errors, values)
    else failure.value = 'The product was not saved. Try again.'
  } finally {
    saving.value = false
  }
}
</script>

<template>
  <IModal :model-value="open" :title="product ? 'Edit product' : 'Add product'" :footer="null" :mask-closable="false" destroy-on-close @cancel="close">
    <IForm ref="form" :model="model" :rules="rules" layout="vertical" @finish="save">
      <IAlert v-if="failure" variant="danger" :message="failure" class="mb-4" />
      <IFormItem label="Name" name="name"><IInput v-model="model.name" /></IFormItem>
      <IFormItem label="SKU" name="sku"><IInput v-model="model.sku" /></IFormItem>
      <IFormItem label="Price" name="price"><IInputNumber v-model="model.price" :min="0" :precision="2" /></IFormItem>
      <div class="flex justify-end gap-2">
        <IButton @click="close">Cancel</IButton>
        <IButton native-type="submit" variant="primary" :loading="saving">Save</IButton>
      </div>
    </IForm>
  </IModal>
</template>
```

- `rules` are checked in the browser before `finish` runs. They spare the person a request; the server still checks everything.
- `setFieldErrors` puts the messages of the server under the fields. [Show server errors in a form](/guides/server-errors) has the details.
- When saving fails, the dialog stays open and keeps what was typed.

## 6. Write the page

Replace everything in `src/App.vue`:

```vue
<script setup lang="ts">
import { confirm, IAlert, IButton, IConfirm, IEmpty, IInput, IPagination, ITable, IThemeSwitch, IToast, message, type TableColumn } from '@ispa-tech/element-vue'
import { onMounted, ref, shallowRef } from 'vue'
import { deleteProduct, listProducts, type Product, type ProductPage } from './api'
import ProductDialog from './ProductDialog.vue'

const columns: TableColumn[] = [
  { title: 'Product', key: 'product' },
  { title: 'Price', key: 'price', width: 110, align: 'right' },
  { title: 'Actions', key: 'actions', width: 150, align: 'right' },
]
const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' })

// ---- The list ----

const result = shallowRef<ProductPage>()
const loading = ref(false)
const failed = ref(false)
const typed = ref('') // what stands in the search field
const search = ref('') // what the list was asked for
const page = ref(1)
let controller: AbortController | undefined

async function load(): Promise<void> {
  // Only the newest request counts: an older one is stopped, and its answer is dropped.
  controller?.abort()
  const { signal } = (controller = new AbortController())
  loading.value = true
  try {
    const answer = await listProducts(search.value, page.value, signal)
    if (signal.aborted) return
    // The last row of the last page was deleted: show the page before it.
    if (!answer.data.length && page.value > 1) return show(page.value - 1)
    result.value = answer
    failed.value = false
  } catch {
    if (!signal.aborted) failed.value = true
  } finally {
    if (!signal.aborted) loading.value = false
  }
}

function show(newPage: number) {
  page.value = newPage
  return load()
}

/** A new search starts on page 1. */
function find(text: string) {
  typed.value = text
  search.value = text.trim()
  return show(1)
}

onMounted(load)

// ---- Add, edit and delete ----

const dialogOpen = ref(false)
const editing = shallowRef<Product | null>(null)

function openDialog(product: Product | null) {
  editing.value = product
  dialogOpen.value = true
}

function saved(product: Product) {
  dialogOpen.value = false
  message.success(`${product.name} was saved.`)
  // A new product is the first of the full list. After an edit, the list stays where it is.
  if (editing.value) void load()
  else void find('')
}

function remove(product: Product) {
  confirm({
    title: `Delete ${product.name}?`,
    content: 'This cannot be undone.',
    okText: 'Delete',
    okType: 'danger',
    // Delete is busy until this ends. When it throws, the question stays open.
    onOk: async () => {
      try {
        await deleteProduct(product.id)
      } catch (error) {
        message.error(`${product.name} was not deleted.`)
        throw error
      }
      message.success(`${product.name} was deleted.`)
      void load()
    },
  })
}
</script>

<template>
  <main class="mx-auto max-w-4xl px-4 py-8">
    <div class="flex flex-wrap items-center gap-3">
      <h1 class="mr-auto text-2xl font-semibold">Products</h1>
      <IThemeSwitch variant="toggle" />
      <IButton variant="primary" @click="openDialog(null)">Add product</IButton>
    </div>

    <form role="search" class="mt-6 flex gap-2" @submit.prevent="find(typed)">
      <IInput v-model="typed" class="min-w-0 flex-1" aria-label="Search products" placeholder="Name or SKU" />
      <IButton native-type="submit">Search</IButton>
    </form>

    <IAlert v-if="failed" variant="danger" message="The products did not load." class="mt-4">
      <template #action><IButton :loading="loading" @click="load">Try again</IButton></template>
    </IAlert>

    <template v-else>
      <p role="status" class="mt-4 text-sm text-ink-muted">
        {{ loading || !result ? 'Loading products…' : `Number of products: ${result.total}` }}
      </p>

      <template v-if="result?.data.length">
        <ITable class="mt-2" :columns="columns" :data-source="result.data" row-key="id" :loading="loading" :pagination="false">
          <template #bodyCell="{ column, record }">
            <template v-if="column.key === 'product'">
              <span class="block font-medium">{{ record.name }}</span>
              <span class="block text-sm text-ink-muted">{{ record.sku }}</span>
            </template>
            <template v-else-if="column.key === 'price'">{{ money.format(record.price as number) }}</template>
            <template v-else>
              <IButton variant="text" size="sm" :aria-label="`Edit ${record.name}`" @click="openDialog(record as Product)">Edit</IButton>
              <IButton variant="text" size="sm" danger :aria-label="`Delete ${record.name}`" @click="remove(record as Product)">Delete</IButton>
            </template>
          </template>
        </ITable>
        <IPagination
          v-if="result.total > result.per_page"
          class="mt-4"
          :model-value="page"
          :page-size="result.per_page"
          :total="result.total"
          :show-size-changer="false"
          @change="(newPage: number) => show(newPage)"
        />
      </template>

      <IEmpty v-else-if="result && search" class="mt-8" title="No match" description="No product has this name or SKU.">
        <template #action><IButton @click="find('')">Show all products</IButton></template>
      </IEmpty>
      <IEmpty v-else-if="result" class="mt-8" title="No products yet" description="Add the first one with the button at the top." />
    </template>
  </main>

  <ProductDialog :open="dialogOpen" :product="editing" @close="dialogOpen = false" @saved="saved" />
  <!-- `message` and `confirm` draw in these two. Without them nothing is shown. -->
  <IToast />
  <IConfirm />
</template>
```

The template of Vite also made `src/components/HelloWorld.vue`. Nothing uses it any more, so you can delete it.

## 7. Try it

The server of step 3 is still running. In a second terminal, in the project folder:

```bash
npm run dev
```

Open the address that is printed, and try each state:

| Do this | You see |
| --- | --- |
| Go to page 2 | The old rows stay until the new ones arrive |
| Search for `clock`, then for `zzz` | One product, then "No match" with a way back |
| Add a product and leave the name empty | The message of `rules` at the field; nothing is sent |
| Add a product with the SKU `P-101` | The message of the server at the field SKU; what you typed is still there |
| Delete a product | A question first, then a message |
| Stop `node server.mjs` with Ctrl+C, and search | "The products did not load." Start the server again and press **Try again** |

Then check the types and build the finished files:

```bash
npm run build
```

They are in `dist/`. The proxy of `vite.config.ts` works only during development: online, your web server has to pass `/api` on to your API.

## If something is wrong

| What you see | Reason |
| --- | --- |
| Components without colours or spacing | The `@source` line of `src/style.css` is missing, or its path does not lead to `node_modules` |
| "The products did not load." at once | `server.mjs` is not running, or another program uses port 3001. Change the port at the end of `server.mjs` and in `vite.config.ts`, and start both again |
| Delete does nothing | `<IConfirm />` is missing in `src/App.vue` |

More is in [Troubleshooting](/guides/troubleshooting).

## Next steps

- **Use your own API.** Change `src/api.ts` only. A Laravel controller that filters by `search`, returns `Product::paginate(5)` and calls `$request->validate()` answers in this format; give `price` the cast `float` in the model, so that it arrives as a number. Your API needs a login and has to check every permission itself.
- **Keep the search in the address,** so that Back and a shared link work: the [Vue starter](/starters#vue) does it.
- **More columns?** [A table on a phone and in a drawer](/guides/responsive-table) shows each record as labels and values when the table gets narrow.
- Look up other components on their [pages](/components), and set your own colours with [theming](/guides/theming).
