---
title: CRUD đầu tiên với Vue
description: Làm một trang danh sách sản phẩm bằng Vue từ thư mục trống, có tìm kiếm, phân trang, thêm, sửa, xóa và hiển thị lỗi của server ngay tại trường bị lỗi.
---

Trong bài này, bạn sẽ làm một trang quản lý sản phẩm gồm bảng có tìm kiếm và phân trang, hộp thoại dùng để thêm và sửa, cùng bước hỏi lại trước khi xóa. Trang lấy dữ liệu từ một server nhỏ, nhờ vậy bạn thấy được giao diện khi đang tải, khi danh sách trống, khi có lỗi, và cả khi một giá trị không hợp lệ mà chỉ server mới biết.

Mỗi khối mã dưới đây là một file hoàn chỉnh nên bạn có thể chép nguyên vào dự án. Bài này cũng có bản dành cho [React](/guides/first-crud-react) và [Laravel Blade](/guides/first-crud-blade).

Máy của bạn cần có Node.js 22.12 trở lên kèm npm. Bạn cũng nên từng viết component Vue trước khi bắt đầu.

## 1. Tạo dự án

```bash
npm create vite@latest my-products -- --template vue-ts --no-interactive
cd my-products
npm install
npm install --save-exact @ispa-tech/element-vue@2026.12.28 @ispa-tech/element-tokens@2026.12.28 dayjs
npm install --save-dev tailwindcss @tailwindcss/vite
```

Nếu npm hỏi có cài `create-vite` không, bạn chọn đồng ý. `element-vue` chứa các component, còn `element-tokens` chứa bảng màu của chúng. Tailwind CSS tạo ra phần CSS, và các ô chọn ngày cần đến `dayjs`. Mọi package `@ispa-tech` phải có cùng số phiên bản.

## 2. Thiết lập Vite và CSS

Thay toàn bộ nội dung `vite.config.ts`. Phần proxy trong file này chuyển mọi yêu cầu bắt đầu bằng `/api` đến server mà bạn sẽ tạo ở bước 3:

```ts
import tailwindcss from '@tailwindcss/vite'
import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [vue(), tailwindcss()],
  server: { proxy: { '/api': 'http://localhost:3001' } },
})
```

Thay toàn bộ nội dung `src/style.css`:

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

Thay toàn bộ nội dung `src/main.ts`. So với file gốc có thêm một dòng, dùng để áp dụng giao diện sáng hoặc tối mà người dùng đã chọn lần trước:

```ts
import { applyTheme, readTheme } from '@ispa-tech/element-vue'
import { createApp } from 'vue'
import App from './App.vue'
import './style.css'

applyTheme(readTheme())
createApp(App).mount('#app')
```

## 3. Thêm một server nhỏ

Server này tạm thay cho API thật của bạn. Nó chỉ giữ vài sản phẩm trong bộ nhớ nên mọi thay đổi sẽ mất khi server dừng. Dữ liệu trả về theo đúng định dạng của Laravel: một trang bản ghi có `data`, `total` và `per_page`, còn khi form không hợp lệ thì phản hồi có status 422 và `errors`, trong đó mỗi trường kèm một danh sách thông báo.

Tạo file `server.mjs` trong thư mục dự án, cạnh `package.json`:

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

Khởi động server trong một cửa sổ terminal riêng và cứ để nó chạy:

```bash
node server.mjs
```

Khi mở `http://localhost:3001/api/products`, bạn sẽ thấy năm sản phẩm đầu tiên ở dạng JSON.

## 4. Viết phần gửi yêu cầu

Tạo file `src/api.ts`. Trong toàn bộ dự án, chỉ file này biết địa chỉ của server:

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

## 5. Viết hộp thoại

Việc thêm và sửa dùng chung một hộp thoại. Tạo file `src/ProductDialog.vue`:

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

- `rules` được kiểm tra trong trình duyệt trước khi `finish` chạy, nên người dùng biết lỗi ngay mà không phải chờ server. Dù vậy, server vẫn kiểm tra lại tất cả.
- `setFieldErrors` đưa thông báo của server về bên dưới từng trường. Chi tiết có ở trang [Hiển thị lỗi từ server trong form](/guides/server-errors).
- Nếu lưu không thành công, hộp thoại vẫn mở và giữ nguyên những gì đã nhập.

## 6. Viết trang

Thay toàn bộ nội dung `src/App.vue`:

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

Mẫu của Vite còn tạo sẵn file `src/components/HelloWorld.vue`. Đến đây không còn chỗ nào dùng file này nên bạn có thể xóa.

## 7. Dùng thử

Server ở bước 3 vẫn đang chạy, nên bạn mở thêm một cửa sổ terminal thứ hai tại thư mục dự án:

```bash
npm run dev
```

Mở địa chỉ vừa được in ra rồi thử lần lượt từng trường hợp:

| Thao tác | Kết quả |
| --- | --- |
| Sang trang 2 | Các dòng cũ vẫn hiển thị cho đến khi có dữ liệu mới |
| Tìm `clock`, sau đó tìm `zzz` | Lần đầu có một sản phẩm, lần sau hiện "No match" kèm nút quay lại danh sách đầy đủ |
| Thêm sản phẩm và để trống tên | Thông báo của `rules` hiện tại trường, không có yêu cầu nào được gửi |
| Thêm sản phẩm với SKU `P-101` | Thông báo của server hiện tại trường SKU, nội dung đã nhập vẫn còn |
| Xóa một sản phẩm | Trang hỏi lại trước khi xóa, xóa xong thì hiện thông báo |
| Dừng `node server.mjs` bằng Ctrl+C rồi tìm kiếm | Hiện "The products did not load." Bạn khởi động lại server và bấm **Try again** |

Sau khi thử xong, hãy kiểm tra kiểu và tạo bản build:

```bash
npm run build
```

Kết quả nằm trong thư mục `dist/`. Lưu ý rằng phần proxy trong `vite.config.ts` chỉ hoạt động trong lúc phát triển, nên khi đưa lên mạng, bạn phải cấu hình web server để chuyển `/api` đến API.

## Khi có lỗi

| Hiện tượng | Nguyên nhân |
| --- | --- |
| Component không có màu hoặc khoảng cách | Thiếu dòng `@source` trong `src/style.css`, hoặc đường dẫn trong dòng đó không trỏ tới `node_modules` |
| Vừa mở trang đã thấy "The products did not load." | `server.mjs` chưa chạy, hoặc chương trình khác đang dùng cổng 3001. Đổi cổng ở cuối `server.mjs` và trong `vite.config.ts`, rồi khởi động lại cả hai |
| Bấm Delete nhưng không có gì xảy ra | Thiếu `<IConfirm />` trong `src/App.vue` |

Bạn xem thêm các trường hợp khác ở trang [Xử lý sự cố](/guides/troubleshooting).

## Bước tiếp theo

- **Dùng API của bạn.** Bạn chỉ cần sửa `src/api.ts`. Nếu API viết bằng Laravel, một controller lọc theo `search`, trả về `Product::paginate(5)` và gọi `$request->validate()` là đã có đúng định dạng này. Trong model, hãy đặt cast `float` cho `price` để giá được trả về ở dạng số. API thật cần có đăng nhập và phải tự kiểm tra mọi quyền.
- **Đưa nội dung tìm kiếm vào địa chỉ trang** để nút Back và liên kết chia sẻ hoạt động đúng. [Starter kit cho Vue](/starters#vue) đã làm sẵn việc này.
- **Cần thêm cột?** Xem [Bảng trên điện thoại và trong drawer](/guides/responsive-table), ở đó mỗi bản ghi hiển thị thành các cặp nhãn và giá trị khi bảng bị hẹp.
- Tra cứu các component khác ở [trang component](/components), và đổi sang màu của bạn theo hướng dẫn ở trang [Theming](/guides/theming).
