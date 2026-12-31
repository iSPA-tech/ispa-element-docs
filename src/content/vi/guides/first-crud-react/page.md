---
title: CRUD đầu tiên với React
description: Làm một trang danh sách sản phẩm bằng React từ thư mục trống, có tìm kiếm, phân trang, thêm, sửa, xóa và hiển thị lỗi của server ngay tại trường bị lỗi.
---

Trong bài này, bạn sẽ làm một trang quản lý sản phẩm gồm bảng có tìm kiếm và phân trang, hộp thoại dùng để thêm và sửa, cùng bước hỏi lại trước khi xóa. Trang lấy dữ liệu từ một server nhỏ, nhờ vậy bạn thấy được giao diện khi đang tải, khi danh sách trống, khi có lỗi, và cả khi một giá trị không hợp lệ mà chỉ server mới biết.

Mỗi khối mã dưới đây là một file hoàn chỉnh nên bạn có thể chép nguyên vào dự án. Bài này cũng có bản dành cho [Vue](/guides/first-crud-vue) và [Laravel Blade](/guides/first-crud-blade).

Máy của bạn cần có Node.js 22.12 trở lên kèm npm. Bạn cũng nên từng viết component React trước khi bắt đầu.

## 1. Tạo dự án

```bash
npm create vite@latest my-products -- --template react-ts --no-interactive
cd my-products
npm install
npm install --save-exact @ispa-tech/element-react@2026.12.27 @ispa-tech/element-css@2026.12.27 @ispa-tech/element-tokens@2026.12.27
npm install --save-dev tailwindcss @tailwindcss/vite
```

Nếu npm hỏi có cài `create-vite` không, bạn chọn đồng ý. `element-react` chứa các component, còn `element-css` chứa CSS của chúng. Bản thân component không cần thêm gì khác. Tailwind CSS có mặt ở đây để bạn dàn bố cục cho trang của mình, và `element-tokens` giúp phần bố cục đó dùng chung bảng màu với component. Mọi package `@ispa-tech` phải có cùng số phiên bản.

## 2. Thiết lập Vite và CSS

Thay toàn bộ nội dung `vite.config.ts`. Phần proxy trong file này chuyển mọi yêu cầu bắt đầu bằng `/api` đến server mà bạn sẽ tạo ở bước 3:

```ts
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: { proxy: { '/api': 'http://localhost:3001' } },
})
```

Thay toàn bộ nội dung `src/index.css`:

```css
@import "tailwindcss";
@import "@ispa-tech/element-tokens";

body {
  background: var(--color-bg);
  color: var(--color-ink);
}
```

Thay toàn bộ nội dung `src/main.tsx`. File này nạp CSS của component và áp dụng giao diện sáng hoặc tối mà người dùng đã chọn lần trước:

```tsx
import '@ispa-tech/element-css/all.css'
import { applyTheme, readTheme } from '@ispa-tech/element-react'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import './index.css'

applyTheme(readTheme())
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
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

Việc thêm và sửa dùng chung một hộp thoại. Tạo file `src/ProductDialog.tsx`:

```tsx
import { IAlert, IButton, IFormItem, IInput, IInputNumber, IModal } from '@ispa-tech/element-react'
import { useRef, useState, type FormEvent } from 'react'
import { ApiError, saveProduct, type Product, type ProductInput } from './api'

type Props = { open: boolean; product: Product | null; onClose: () => void; onSaved: (product: Product) => void }
type Errors = Partial<Record<keyof ProductInput, string>>

const empty: ProductInput = { name: '', sku: '', price: null }

function check(input: ProductInput): Errors {
  const errors: Errors = {}
  if (!input.name.trim()) errors.name = 'Enter a name.'
  if (!input.sku.trim()) errors.sku = 'Enter a SKU.'
  if (input.price === null) errors.price = 'Enter a price.'
  return errors
}

export default function ProductDialog({ open, product, onClose, onSaved }: Props) {
  // App gives the dialog a new `key` each time it opens, so it starts with the product to edit, or empty.
  const [input, setInput] = useState<ProductInput>(product ? { name: product.name, sku: product.sku, price: product.price } : empty)
  const [errors, setErrors] = useState<Errors>({})
  const [failure, setFailure] = useState('')
  const [saving, setSaving] = useState(false)
  const form = useRef<HTMLFormElement>(null)

  function change(part: Partial<ProductInput>) {
    setInput((old) => ({ ...old, ...part }))
    // The message of a field goes when the field changes.
    setErrors((old) => ({ ...old, ...Object.fromEntries(Object.keys(part).map((name) => [name, undefined])) }))
  }

  /** Shows the messages, and moves the focus to the first field that has one. */
  function show(found: Errors) {
    setErrors(found)
    requestAnimationFrame(() => form.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus())
  }

  function close() {
    if (!saving) onClose()
  }

  async function save(event: FormEvent) {
    event.preventDefault()
    if (saving) return
    setFailure('')
    const found = check(input)
    if (Object.keys(found).length) return show(found)
    setSaving(true)
    try {
      onSaved(await saveProduct(input, product?.id))
    } catch (error) {
      // Status 422: the first message of each field goes to its field. Everything else is shown above the form.
      if (error instanceof ApiError && error.status === 422) {
        show(Object.fromEntries(Object.entries(error.errors).map(([name, messages]) => [name, messages[0]])))
      } else setFailure('The product was not saved. Try again.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <IModal open={open} title={product ? 'Edit product' : 'Add product'} footer={null} maskClosable={false} onClose={close}>
      <form ref={form} noValidate onSubmit={save}>
        {failure && <IAlert variant="danger" className="mb-4">{failure}</IAlert>}
        <IFormItem label="Name" htmlFor="product-name" required error={errors.name}>
          <IInput id="product-name" value={input.name} onChange={(event) => change({ name: event.target.value })} />
        </IFormItem>
        <IFormItem label="SKU" htmlFor="product-sku" required error={errors.sku}>
          <IInput id="product-sku" value={input.sku} onChange={(event) => change({ sku: event.target.value })} />
        </IFormItem>
        <IFormItem label="Price" htmlFor="product-price" required error={errors.price}>
          <IInputNumber id="product-price" min={0} precision={2} value={input.price} onChange={(price) => change({ price: price ?? null })} />
        </IFormItem>
        <div className="flex justify-end gap-2">
          <IButton onClick={close}>Cancel</IButton>
          <IButton type="submit" variant="primary" loading={saving}>Save</IButton>
        </div>
      </form>
    </IModal>
  )
}
```

- Bản React không có component form để kiểm tra các trường, nên ở đây hàm `check` đảm nhận việc đó. Bạn cũng có thể dùng một thư viện form, vì `IFormItem` chỉ hiển thị `error` mà nó nhận được.
- Nhờ có phần kiểm tra trong trình duyệt, người dùng biết lỗi ngay mà không phải chờ server. Dù vậy, server vẫn kiểm tra lại tất cả.
- Nếu lưu không thành công, hộp thoại vẫn mở và giữ nguyên những gì đã nhập.

## 6. Viết trang

Thay toàn bộ nội dung `src/App.tsx`:

```tsx
import { confirm, IAlert, IButton, IConfirm, IEmpty, IInput, IPagination, ITable, IThemeSwitch, IToast, message, type ITableColumn } from '@ispa-tech/element-react'
import { useEffect, useState, type FormEvent } from 'react'
import { deleteProduct, listProducts, type Product, type ProductPage } from './api'
import ProductDialog from './ProductDialog'

const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' })

export default function App() {
  // ---- The list ----

  const [typed, setTyped] = useState('') // what stands in the search field
  const [query, setQuery] = useState({ search: '', page: 1 }) // what the list is asked for; a new object asks again
  const [result, setResult] = useState<ProductPage | null>(null)
  const [loading, setLoading] = useState(true)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    // The clean-up stops the request, so only the newest one counts.
    const controller = new AbortController()
    const { signal } = controller
    listProducts(query.search, query.page, signal)
      .then((answer) => {
        if (signal.aborted) return
        // The last row of the last page was deleted: show the page before it.
        if (!answer.data.length && query.page > 1) return setQuery({ ...query, page: query.page - 1 })
        setResult(answer)
        setFailed(false)
        setLoading(false)
      })
      .catch(() => {
        if (signal.aborted) return
        setFailed(true)
        setLoading(false)
      })
    return () => controller.abort()
  }, [query])

  function ask(search: string, page: number) {
    setLoading(true)
    setQuery({ search, page })
  }

  const reload = () => ask(query.search, query.page)

  /** A new search starts on page 1. */
  function find(text: string) {
    setTyped(text)
    ask(text.trim(), 1)
  }

  function submitSearch(event: FormEvent) {
    event.preventDefault()
    find(typed)
  }

  // ---- Add, edit and delete ----

  const [dialog, setDialog] = useState<{ open: boolean; product: Product | null; key: number }>({ open: false, product: null, key: 0 })
  const openDialog = (product: Product | null) => setDialog((old) => ({ open: true, product, key: old.key + 1 }))
  const closeDialog = () => setDialog((old) => ({ ...old, open: false }))

  function saved(product: Product) {
    closeDialog()
    message.success(`${product.name} was saved.`)
    // A new product is the first of the full list. After an edit, the list stays where it is.
    if (dialog.product) reload()
    else find('')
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
        reload()
      },
    })
  }

  // ---- What is on the page ----

  const columns: ITableColumn<Product>[] = [
    {
      title: 'Product',
      key: 'product',
      render: (_, product) => (
        <>
          <span className="block font-medium">{product.name}</span>
          <span className="block text-sm text-ink-muted">{product.sku}</span>
        </>
      ),
    },
    { title: 'Price', key: 'price', width: 110, align: 'right', render: (_, product) => money.format(product.price) },
    {
      title: 'Actions',
      key: 'actions',
      width: 150,
      align: 'right',
      render: (_, product) => (
        <>
          <IButton variant="text" size="sm" aria-label={`Edit ${product.name}`} onClick={() => openDialog(product)}>Edit</IButton>
          <IButton variant="text" size="sm" danger aria-label={`Delete ${product.name}`} onClick={() => remove(product)}>Delete</IButton>
        </>
      ),
    },
  ]

  function list(answer: ProductPage) {
    if (!answer.data.length) {
      return query.search ? (
        <IEmpty className="mt-8" title="No match" description="No product has this name or SKU." action={<IButton onClick={() => find('')}>Show all products</IButton>} />
      ) : (
        <IEmpty className="mt-8" title="No products yet" description="Add the first one with the button at the top." />
      )
    }
    return (
      <>
        <ITable className="mt-2" columns={columns} dataSource={answer.data} rowKey="id" loading={loading} pagination={false} />
        {answer.total > answer.per_page && (
          <IPagination
            className="mt-4"
            current={query.page}
            pageSize={answer.per_page}
            total={answer.total}
            showSizeChanger={false}
            onChange={(page) => ask(query.search, page)}
          />
        )}
      </>
    )
  }

  return (
    <>
      <main className="mx-auto max-w-4xl px-4 py-8">
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="mr-auto text-2xl font-semibold">Products</h1>
          <IThemeSwitch variant="toggle" />
          <IButton variant="primary" onClick={() => openDialog(null)}>Add product</IButton>
        </div>

        <form role="search" className="mt-6 flex gap-2" onSubmit={submitSearch}>
          <IInput className="min-w-0 flex-1" aria-label="Search products" placeholder="Name or SKU" value={typed} onChange={(event) => setTyped(event.target.value)} />
          <IButton type="submit">Search</IButton>
        </form>

        {failed ? (
          <IAlert variant="danger" className="mt-4" action={<IButton loading={loading} onClick={reload}>Try again</IButton>}>
            The products did not load.
          </IAlert>
        ) : (
          <>
            <p role="status" className="mt-4 text-sm text-ink-muted">
              {loading || !result ? 'Loading products…' : `Number of products: ${result.total}`}
            </p>
            {result && list(result)}
          </>
        )}
      </main>

      <ProductDialog key={dialog.key} open={dialog.open} product={dialog.product} onClose={closeDialog} onSaved={saved} />
      {/* `message` and `confirm` draw in these two. Without them nothing is shown. */}
      <IToast />
      <IConfirm />
    </>
  )
}
```

Mẫu của Vite còn tạo sẵn file `src/App.css`. Đến đây không còn chỗ nào dùng file này nên bạn có thể xóa.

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
| Thêm sản phẩm và để trống tên | Thông báo của `check` hiện tại trường, không có yêu cầu nào được gửi |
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
| Component không có màu hoặc khoảng cách | Thiếu dòng `import '@ispa-tech/element-css/all.css'` trong `src/main.tsx` |
| Trang không có bố cục | Thiếu `tailwindcss()` trong `vite.config.ts`, hoặc thiếu dòng đầu tiên của `src/index.css` |
| Vừa mở trang đã thấy "The products did not load." | `server.mjs` chưa chạy, hoặc chương trình khác đang dùng cổng 3001. Đổi cổng ở cuối `server.mjs` và trong `vite.config.ts`, rồi khởi động lại cả hai |
| Bấm Delete nhưng không có gì xảy ra | Thiếu `<IConfirm />` trong `src/App.tsx` |

Bạn xem thêm các trường hợp khác ở trang [Xử lý sự cố](/guides/troubleshooting).

## Bước tiếp theo

- **Dùng API của bạn.** Bạn chỉ cần sửa `src/api.ts`. Nếu API viết bằng Laravel, một controller lọc theo `search`, trả về `Product::paginate(5)` và gọi `$request->validate()` là đã có đúng định dạng này. Trong model, hãy đặt cast `float` cho `price` để giá được trả về ở dạng số. API thật cần có đăng nhập và phải tự kiểm tra mọi quyền.
- **Đưa nội dung tìm kiếm vào địa chỉ trang** để nút Back và liên kết chia sẻ hoạt động đúng, đồng thời hiển thị danh sách dạng thẻ trên điện thoại. [Starter kit cho React](/starters#react) đã làm sẵn cả hai việc.
- Tra cứu các component khác ở [trang component](/components), và đổi sang màu của bạn theo hướng dẫn ở trang [Theming](/guides/theming).
