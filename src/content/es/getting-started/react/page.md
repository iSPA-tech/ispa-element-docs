---
title: Primeros pasos con React y Next.js
description: Instala los componentes de React y sus estilos compilados, y úsalos en una aplicación de Vite o en el App Router de Next.js.
---

El paquete de React tiene {% component-count platform="react" /%} componentes para React 18 y posterior. Sus estilos vienen compilados, así que el proyecto no necesita Tailwind CSS ni ningún reset de CSS. Los tipos de TypeScript forman parte del paquete.

Esta página explica la configuración y las opciones. Para construir una página completa desde una carpeta vacía, sigue [Tu primer CRUD con React](/guides/first-crud-react), o copia el [proyecto inicial de React](/starters#react).

## Instalación

```bash
npm install --save-exact @ispa-tech/element-react @ispa-tech/element-css
```

En una aplicación, `--save-exact` escribe la versión exacta en `package.json`; guarda también el lockfile en el repositorio. Los números no son versiones semánticas. `2026.12.28` es el año, el mes y un contador, así que un rango con `^` acepta todas las versiones posteriores del año, incluidas las que cambian el comportamiento. Además, el adaptador exige exactamente su misma versión de `@ispa-tech/element-css`. Actualiza ambos a la vez, a propósito, después de leer [Actualización](/guides/upgrading).

## Carga los estilos

Importa la hoja de estilos una sola vez, donde arranca tu aplicación. Contiene los tokens y todos los componentes, unos 37 kB con gzip:

```ts
import '@ispa-tech/element-css/all.css'
```

Sin una hoja de estilos, los componentes funcionan, pero no tienen apariencia.

Esta es la opción predeterminada y funciona con cualquier herramienta.

### Solo los estilos que usas

A partir de la versión 2026.12.28 hay una segunda entrada, `/styled`. Tiene los mismos componentes, y cada uno trae sus propios estilos. La eliges con el import: carga `tokens.css` una vez en lugar de `all.css` e importa los componentes desde `/styled`:

```tsx
import '@ispa-tech/element-css/tokens.css' // once, where the application starts
import { IButton, ITable } from '@ispa-tech/element-react/styled'
```

Que esto ahorre algo depende de tu herramienta:

| Herramienta | Con `/styled` |
| --- | --- |
| Vite | Solo los estilos de los componentes que importas |
| Next.js con Turbopack | Los estilos que no se usan quedan fuera |
| Next.js con webpack | La página se ve igual y no se ahorra nada |
| esbuild por sí solo | La página se ve igual y no se ahorra nada |
| Node.js o un ejecutor de pruebas que carga el propio paquete | Se detiene en los archivos CSS. Usa allí la entrada principal, o deja que la herramienta incluya el paquete en su bundle, como con `ssr.noExternal` en Vite |

En el [proyecto inicial de React](/starters#react), compilado con Vite, los estilos pasaron de unos 40 kB a 19 kB con gzip. Tu cifra depende de los componentes que uses, así que mide tu propia compilación. Los scripts conservan su tamaño.

- **No cargues además `all.css`.** Contiene otra vez todos los estilos.
- **Orden.** Los estilos de las dos entradas no están en ninguna capa de cascada, así que las utilidades de Tailwind no tienen prioridad sobre ellos. Para que la tengan, conserva la entrada principal e importa los archivos en una capa de tu propio CSS: `@import "@ispa-tech/element-css/button.css" layer(components);`. El [readme del paquete](https://github.com/iSPA-tech/ispa-element/tree/main/packages/react#readme) enumera los archivos de cada componente.

Esto es solo para React. El paquete de Vue obtiene sus estilos de tu compilación de Tailwind.

Si tu propia página usa Tailwind CSS 4 y quieres utilidades como `bg-surface` y `text-ink`, instala `@ispa-tech/element-tokens` con la misma versión y añádelo después de Tailwind:

```css
@import "tailwindcss";
@import "@ispa-tech/element-tokens";
```

## Usa un componente

```tsx
import { useState } from 'react'
import { IButton, IFormItem, IInput, IModal, ISwitch } from '@ispa-tech/element-react'

export function Profile() {
  const [name, setName] = useState('')
  const [news, setNews] = useState(true)
  const [open, setOpen] = useState(false)

  return (
    <>
      <IFormItem label="Name" required error={name ? '' : 'Enter a name'}>
        <IInput name="name" value={name} onChange={(event) => setName(event.target.value)} />
      </IFormItem>
      <ISwitch value={news} onChange={setNews} title="Send me the news" />
      <IButton variant="primary" disabled={!name} onClick={() => setOpen(true)}>
        Save
      </IButton>
      <IModal open={open} title="Save the profile?" onClose={() => setOpen(false)} onOk={() => setOpen(false)}>
        {name} {news ? 'gets' : 'does not get'} the news.
      </IModal>
    </>
  )
}
```

- `IInput`, `ITextarea` e `ICheckbox` envían el evento del navegador, como hacen los campos nativos. Los demás campos entregan directamente el nuevo valor: `onChange={setNews}`.
- El switch, el slider, el rating, el segmented control, los chips y los selectores de fecha y hora muestran el `value` que reciben, y nada más. Sin `value` ni `onChange`, un clic no cambia nada. Los campos de texto, el select, el checkbox y el radio también funcionan sin ambos, con `defaultValue` o `defaultChecked` para el valor inicial.
- Los atributos tienen sus nombres de React: `ariaLabel` en las tablas de las páginas de componentes es aquí `aria-label`.
- Un modal y un drawer no se cierran solos. Cambia `open` en `onClose`.
- Pasa al árbol y a la tabla un array nuevo cuando cambien sus datos. El árbol no ve un cambio dentro del array anterior.
- No hay ningún componente de formulario, sino un hook, `useIspaForm`: comprueba los campos y envía una sola vez; consulta [Formularios en React](/guides/react-form). `IFormItem` también muestra cualquier `error` que le pases, así que una biblioteca de formularios funciona igualmente con él.
- En un teléfono, una tabla puede mostrar cada registro como etiquetas y valores; consulta [Una tabla en un teléfono y en un drawer](/guides/responsive-table).

## Mensajes, preguntas y tema

`message` y `confirm` son funciones que llamas desde cualquier sitio. Cada una necesita su contenedor una sola vez, cerca de la raíz de la aplicación. Sin él no se muestra nada, y la consola no dice nada.

```tsx
import { IConfirm, IThemeSwitch, IToast } from '@ispa-tech/element-react'

export function Hosts() {
  return (
    <>
      <IToast />
      <IConfirm />
      <IThemeSwitch />
    </>
  )
}
```

El selector de tema recuerda la elección. En una aplicación que se renderiza en el navegador, aplícala en el punto de entrada, antes de `createRoot(…).render(…)`:

```ts
import { applyTheme, readTheme } from '@ispa-tech/element-react'

applyTheme(readTheme())
```

El adaptador exporta estas dos funciones desde la versión 2026.12.26. En una versión anterior, impórtalas desde `@ispa-tech/element-core` y añade ese paquete a tus dependencias con la misma versión. Una página que se renderiza en un servidor necesita en su lugar un script en `<head>`; consulta [Temas](/guides/theming#modo-oscuro).

Los componentes no dan color a la página. Dale los colores de los tokens en tu CSS:

```css
body {
  background: var(--color-bg);
  color: var(--color-ink);
}
```

En TypeScript, declara como `ITableColumn<Row>[]` una lista de columnas que se escriba aparte, donde `Row` es el tipo de tus registros.

## Formularios y diálogos que guardan

Mientras un botón de envío de un formulario está en `loading`, el formulario no se vuelve a enviar: otro botón de envío, la tecla Enter en un campo y `requestSubmit()` no hacen nada, y `onSubmit` no se ejecuta. El clic que activa `loading` sí envía el formulario. Si tu código activa `loading` para hacer una comprobación y después llama él mismo a `requestSubmit()`, desactiva `loading` antes de esa llamada.

El `onOk` de un modal puede devolver una promesa. Hasta que se resuelva o se rechace, el botón OK está ocupado y la persona no puede cerrar el diálogo:

```tsx
<IModal
  open={open}
  title="Save the profile?"
  onClose={() => setOpen(false)}
  onOk={async () => {
    await saveProfile()
    setOpen(false)
  }}
>
  The new name is shown to everyone.
</IModal>
```

`destroyOnClose` elimina el contenido de un diálogo cerrado, para que un formulario que esté dentro empiece vacío la próxima vez. Está desactivado de forma predeterminada.

Cuando la promesa se rechaza, el diálogo sigue abierto y vuelve a funcionar. Muestra tú mismo el error y pon un límite de tiempo a la petición, porque una promesa que nunca se resuelve ni se rechaza deja el diálogo abierto.

**Fechas que no se pueden leer.** Desde la versión 2026.12.25, un selector de fecha u hora conserva en el campo el texto rechazado, con el motivo, y detiene el envío del formulario. Una página sin formulario obtiene el motivo de `onTextError` y guarda solo mientras el motivo está vacío. El valor es un `Date`; [Fechas y horas](/guides/dates) muestra cómo enviar un día sin perder ninguno.

**Errores del servidor.** `setErrors` del hook de formulario los coloca en sus campos; consulta [Muestra los errores del servidor en un formulario](/guides/server-errors#react).

## Búsqueda en un servidor

Desde la versión 2026.12.25, `ISelect` informa del texto escrito mediante `onSearch`. `filterOption={false}` deja el filtrado al servidor, y `optionsFor` indica el texto al que responden las `options`, de modo que no se pueda elegir un resultado de una búsqueda anterior. Guarda ambos en un mismo valor. Añade una espera antes de la petición si tu servidor la necesita.

```tsx
import { ISelect } from '@ispa-tech/element-react'
import { useRef, useState } from 'react'

type Person = { value: number; label: string }

export function PersonSelect({ find }: { find: (query: string) => Promise<Person[]> }) {
  const [answer, setAnswer] = useState<{ query: string; people: Person[] }>({ query: '', people: [] })
  const [value, setValue] = useState<number | null>(null)
  const [loading, setLoading] = useState(false)
  const latest = useRef(0)

  async function search(query: string) {
    const request = ++latest.current
    setLoading(true)
    try {
      const people = await find(query)
      if (request === latest.current) setAnswer({ query, people })
    } catch {
      if (request === latest.current) setAnswer({ query, people: [] })
    } finally {
      if (request === latest.current) setLoading(false)
    }
  }

  return (
    <ISelect<number>
      aria-label="Person"
      showSearch
      filterOption={false}
      options={answer.people}
      optionsFor={answer.query}
      loading={loading}
      value={value}
      onSearch={search}
      onChange={(next) => setValue(next ?? null)}
    />
  )
}
```

## Next.js

El paquete funciona en el App Router tal como está. Importa la hoja de estilos en el layout raíz:

```tsx
// app/layout.tsx
import '@ispa-tech/element-css/all.css'
import type { ReactNode } from 'react'

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
```

Un componente puede estar en un server component, y su HTML está en la página antes de que se ejecute el script:

```tsx
// app/page.tsx
import { ICard, IStatistic } from '@ispa-tech/element-react'

export default function Page() {
  return (
    <ICard title="Today">
      <IStatistic title="Orders" value={1284} />
    </ICard>
  )
}
```

- **Las funciones necesitan un client component.** Next.js no puede enviar una función como `onChange`, `onClick` o `render` desde un server component al navegador. Coloca el componente que la tenga en un archivo que empiece por `'use client'`.
- **Formularios y server actions.** Los campos envían su valor con su `name`, así que un server action los lee desde `FormData`. Un switch envía `on`, o nada cuando está desactivado. El campo numérico y los selectores de fecha envían el texto que muestran.
- **Diálogos.** Un modal y un drawer se renderizan en el navegador, así que su contenido no está en el HTML del servidor.
- **Fechas.** El servidor no conoce la zona horaria de quien lee. Pasa a un selector de fecha un `Date` construido a partir de un día, `new Date(2027, 0, 15)`, y no uno construido a partir de un instante, como `new Date('2027-01-15T00:00:00Z')`.

**Enlaces y tu router.** Un breadcrumb, un stat tile y un botón con `href` son enlaces normales, que vuelven a cargar la página. A partir de la versión 2026.12.28, `<main onClick={routeLinks(navigate)}>` entrega estos clics al router de tu aplicación. `navigate` es la función de tu router que recibe una dirección.

El repositorio tiene [una aplicación pequeña](https://github.com/iSPA-tech/ispa-element/tree/main/examples/next) con un formulario, una tabla y un drawer.

## Textos e idioma

Los componentes traen textos en inglés, como "Close" y "Today". `IspaProvider` los sustituye para todo lo que contiene. Las claves están en la tabla de la sección Textos de la página de cada componente:

```tsx
'use client'

import { IspaProvider } from '@ispa-tech/element-react'
import type { ReactNode } from 'react'

const texts: Record<string, string> = {
  'ispa.modal.close': 'Đóng',
  'ispa.datepicker.today': 'Hôm nay',
}

export function Texts({ children }: { children: ReactNode }) {
  return <IspaProvider t={(key, fallback) => texts[key] ?? fallback}>{children}</IspaProvider>
}
```

`t` es una función, así que en Next.js el provider va en un client component, como el anterior. Los componentes que escriben números reciben un `locale`, que es `en-US` cuando lo omites.

## Modo oscuro y tus colores

Pon `class="dark"` o `data-theme="dark"` en `<html>`, o en un elemento que envuelva los componentes. Los componentes no siguen por sí mismos la configuración del sistema operativo. Consulta [Temas](/guides/theming) para ver un script que sí lo hace y cómo usar tus propios colores.

## Diferencias con el paquete de Vue

- Un slot de Vue es una prop que recibe contenido de React: `title`, `extra`, `footer`, `action`, `content`, `icon`. Los paneles de `ICollapse` son sus `items`.
- `value` y `onChange` ocupan el lugar de `v-model`.
- `ISlider` tiene además `onChangeEnd`, que se ejecuta una vez al soltar el slider. Úsalo para guardar.
- `ICard` no tiene `spotlight`.
- No hay plugin. Importa cada componente donde lo uses. El bundler deja fuera los que no importes.
