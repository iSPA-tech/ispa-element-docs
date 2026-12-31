---
title: Tu primer CRUD con Vue
description: De una carpeta vacía a una aplicación de Vue con una lista de productos que puedes buscar, paginar, añadir, editar y eliminar, con los errores de un servidor en los campos.
---

Vas a construir una página para gestionar productos: una tabla con búsqueda y páginas, un diálogo para añadir y editar, y una pregunta antes de eliminar. La página se comunica con un pequeño servidor, así que también verás los estados lento, vacío y de error, y un valor que solo el servidor puede rechazar.

Cada bloque de código de abajo es un archivo completo. Cópialo tal cual. Los tutoriales de [React](/guides/first-crud-react) y [Laravel Blade](/guides/first-crud-blade) construyen la misma página.

Necesitas Node.js 22.12 o posterior con npm. Conviene que ya hayas escrito algún componente de Vue.

## 1. Crea el proyecto

```bash
npm create vite@latest my-products -- --template vue-ts --no-interactive
cd my-products
npm install
npm install --save-exact @ispa-tech/element-vue@2026.12.28 @ispa-tech/element-tokens@2026.12.28 dayjs
npm install --save-dev tailwindcss @tailwindcss/vite
```

Si npm pregunta si puede instalar `create-vite`, responde que sí. `element-vue` tiene los componentes y `element-tokens` sus colores. Tailwind CSS genera los estilos, y los selectores de fecha necesitan `dayjs`. Todos los paquetes `@ispa-tech` deben tener la misma versión.

## 2. Configura Vite y los estilos

Sustituye todo el contenido de `vite.config.ts`. El proxy envía al servidor del paso 3 cada petición que empiece por `/api`:

```ts
import tailwindcss from '@tailwindcss/vite'
import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [vue(), tailwindcss()],
  server: { proxy: { '/api': 'http://localhost:3001' } },
})
```

Sustituye todo el contenido de `src/style.css`:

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

Sustituye todo el contenido de `src/main.ts`. La línea nueva aplica el tema claro u oscuro que la persona eligió la última vez:

```ts
import { applyTheme, readTheme } from '@ispa-tech/element-vue'
import { createApp } from 'vue'
import App from './App.vue'
import './style.css'

applyTheme(readTheme())
createApp(App).mount('#app')
```

## 3. Añade un pequeño servidor

Este servidor hace las veces de tu API real. Guarda unos pocos productos en memoria y olvida los cambios cuando se detiene. Responde en el formato de Laravel: una página de registros tiene `data`, `total` y `per_page`, y un formulario rechazado tiene el estado 422 y `errors` con una lista de mensajes para cada campo.

Crea `server.mjs` en la carpeta del proyecto, junto a `package.json`:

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

Arráncalo en una terminal propia y déjalo en ejecución:

```bash
node server.mjs
```

Abre `http://localhost:3001/api/products`. Verás los cinco primeros productos en JSON.

## 4. Escribe las peticiones

Crea `src/api.ts`. Es el único archivo que conoce las direcciones del servidor:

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

## 5. Escribe el diálogo

Un mismo diálogo sirve para añadir y para editar. Crea `src/ProductDialog.vue`:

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

- Las reglas de `rules` se comprueban en el navegador antes de que se ejecute `finish`. Le ahorran una petición a la persona; el servidor sigue comprobándolo todo.
- `setFieldErrors` coloca los mensajes del servidor debajo de los campos. [Muestra los errores del servidor en un formulario](/guides/server-errors) da los detalles.
- Cuando el guardado falla, el diálogo sigue abierto y conserva lo escrito.

## 6. Escribe la página

Sustituye todo el contenido de `src/App.vue`:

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

La plantilla de Vite también creó `src/components/HelloWorld.vue`. Ya no lo usa nada, así que puedes borrarlo.

## 7. Pruébalo

El servidor del paso 3 sigue en ejecución. En una segunda terminal, en la carpeta del proyecto:

```bash
npm run dev
```

Abre la dirección que se muestra y prueba cada estado:

| Haz esto | Verás |
| --- | --- |
| Ve a la página 2 | Las filas anteriores se quedan hasta que llegan las nuevas |
| Busca `clock` y después `zzz` | Un producto y después "No match", con una forma de volver |
| Añade un producto y deja el nombre vacío | El mensaje de `rules` en el campo; no se envía nada |
| Añade un producto con el SKU `P-101` | El mensaje del servidor en el campo SKU; lo que escribiste sigue ahí |
| Elimina un producto | Primero una pregunta y después un mensaje |
| Detén `node server.mjs` con Ctrl+C y busca | "The products did not load." Vuelve a arrancar el servidor y pulsa **Try again** |

Después comprueba los tipos y genera los archivos finales:

```bash
npm run build
```

Quedan en `dist/`. El proxy de `vite.config.ts` solo funciona durante el desarrollo: en producción, tu servidor web tiene que pasar `/api` a tu API.

## Si algo falla

| Lo que ves | Causa |
| --- | --- |
| Componentes sin colores ni espaciado | Falta la línea `@source` de `src/style.css`, o su ruta no lleva a `node_modules` |
| "The products did not load." enseguida | `server.mjs` no está en ejecución, u otro programa usa el puerto 3001. Cambia el puerto al final de `server.mjs` y en `vite.config.ts`, y vuelve a arrancar ambos |
| Delete no hace nada | Falta `<IConfirm />` en `src/App.vue` |

Hay más en [Solución de problemas](/guides/troubleshooting).

## Siguientes pasos

- **Usa tu propia API.** Cambia solo `src/api.ts`. Un controlador de Laravel que filtre por `search`, devuelva `Product::paginate(5)` y llame a `$request->validate()` responde en este formato; dale a `price` el cast `float` en el modelo, para que llegue como número. Tu API necesita un inicio de sesión y tiene que comprobar ella misma cada permiso.
- **Guarda la búsqueda en la dirección,** para que el botón Atrás y un enlace compartido funcionen: el [proyecto inicial de Vue](/starters#vue) lo hace.
- **¿Más columnas?** [Una tabla en un teléfono y en un drawer](/guides/responsive-table) muestra cada registro como etiquetas y valores cuando la tabla se vuelve estrecha.
- Consulta otros componentes en sus [páginas](/components) y define tus propios colores con los [temas](/guides/theming).
