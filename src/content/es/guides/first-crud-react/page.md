---
title: Tu primer CRUD con React
description: De una carpeta vacía a una aplicación de React con una lista de productos que puedes buscar, paginar, añadir, editar y eliminar, con los errores de un servidor en los campos.
---

Vas a construir una página para gestionar productos: una tabla con búsqueda y páginas, un diálogo para añadir y editar, y una pregunta antes de eliminar. La página se comunica con un pequeño servidor, así que también verás los estados lento, vacío y de error, y un valor que solo el servidor puede rechazar.

Cada bloque de código de abajo es un archivo completo. Cópialo tal cual. Los tutoriales de [Vue](/guides/first-crud-vue) y [Laravel Blade](/guides/first-crud-blade) construyen la misma página.

Necesitas Node.js 22.12 o posterior con npm. Conviene que ya hayas escrito algún componente de React.

## 1. Crea el proyecto

```bash
npm create vite@latest my-products -- --template react-ts --no-interactive
cd my-products
npm install
npm install --save-exact @ispa-tech/element-react@2026.12.27 @ispa-tech/element-css@2026.12.27 @ispa-tech/element-tokens@2026.12.27
npm install --save-dev tailwindcss @tailwindcss/vite
```

Si npm pregunta si puede instalar `create-vite`, responde que sí. `element-react` tiene los componentes y `element-css` sus estilos. No necesitan nada más. Tailwind CSS está aquí para el diseño de tu propia página, y `element-tokens` le da los mismos colores. Todos los paquetes `@ispa-tech` deben tener la misma versión.

## 2. Configura Vite y los estilos

Sustituye todo el contenido de `vite.config.ts`. El proxy envía al servidor del paso 3 cada petición que empiece por `/api`:

```ts
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: { proxy: { '/api': 'http://localhost:3001' } },
})
```

Sustituye todo el contenido de `src/index.css`:

```css
@import "tailwindcss";
@import "@ispa-tech/element-tokens";

body {
  background: var(--color-bg);
  color: var(--color-ink);
}
```

Sustituye todo el contenido de `src/main.tsx`. Carga los estilos de los componentes y aplica el tema claro u oscuro que la persona eligió la última vez:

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

Un mismo diálogo sirve para añadir y para editar. Crea `src/ProductDialog.tsx`:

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

- React no tiene un componente de formulario que valide campos. Aquí lo hace `check`; también sirve una biblioteca de formularios, porque `IFormItem` solo muestra el `error` que recibe.
- Las comprobaciones en el navegador le ahorran una petición a la persona; el servidor sigue comprobándolo todo.
- Cuando el guardado falla, el diálogo sigue abierto y conserva lo escrito.

## 6. Escribe la página

Sustituye todo el contenido de `src/App.tsx`:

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

La plantilla de Vite también creó `src/App.css`. Ya no lo usa nada, así que puedes borrarlo.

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
| Añade un producto y deja el nombre vacío | El mensaje de `check` en el campo; no se envía nada |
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
| Componentes sin colores ni espaciado | Falta la línea `import '@ispa-tech/element-css/all.css'` en `src/main.tsx` |
| La propia página no tiene diseño | Falta `tailwindcss()` en `vite.config.ts`, o la primera línea de `src/index.css` |
| "The products did not load." enseguida | `server.mjs` no está en ejecución, u otro programa usa el puerto 3001. Cambia el puerto al final de `server.mjs` y en `vite.config.ts`, y vuelve a arrancar ambos |
| Delete no hace nada | Falta `<IConfirm />` en `src/App.tsx` |

Hay más en [Solución de problemas](/guides/troubleshooting).

## Siguientes pasos

- **Usa tu propia API.** Cambia solo `src/api.ts`. Un controlador de Laravel que filtre por `search`, devuelva `Product::paginate(5)` y llame a `$request->validate()` responde en este formato; dale a `price` el cast `float` en el modelo, para que llegue como número. Tu API necesita un inicio de sesión y tiene que comprobar ella misma cada permiso.
- **Guarda la búsqueda en la dirección,** para que el botón Atrás y un enlace compartido funcionen, y muestra tarjetas en el teléfono: el [proyecto inicial de React](/starters#react) hace ambas cosas.
- Consulta otros componentes en sus [páginas](/components) y define tus propios colores con los [temas](/guides/theming).
