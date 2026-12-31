---
title: Primeros pasos con Vue
description: Instala el adaptador de Vue 3, los tokens de diseño y la línea source de Tailwind.
---

El paquete de Vue tiene todos los componentes: {% component-count platform="vue" /%}. Necesita Vue 3.5 o posterior y Tailwind CSS 4.2 o posterior. Los componentes están pensados para una aplicación que se ejecuta en el navegador. Su renderizado en un servidor, como hace Nuxt, no forma parte de las comprobaciones.

## Instalación

```bash
npm install @ispa-tech/element-vue @ispa-tech/element-tokens dayjs
```

Los selectores de fecha usan `dayjs`.

## Configura Tailwind

Los componentes llevan sus estilos como clases de utilidad de Tailwind, así que Tailwind tiene que analizar el paquete. Si tu proyecto todavía no tiene Tailwind, primero [instálalo con el plugin de Vite](https://tailwindcss.com/docs/installation/using-vite). En tu archivo CSS principal:

```css
@import "tailwindcss";
@import "@ispa-tech/element-tokens";
@import "@ispa-tech/element-tokens/dark-variant.css";
@source "../node_modules/@ispa-tech/element-vue/dist";
```

Ajusta la ruta relativa de la línea `@source` según dónde esté tu archivo CSS. La línea abarca `dist/index.js` y `dist/classes.txt`. El segundo archivo enumera todas las clases de Tailwind que aparecen en el código fuente de los componentes, extraídas con el analizador del propio Tailwind, para que no se pierdan las clases construidas a partir de bindings y mapas de clases.

La línea de `dark-variant.css` hace que la variante `dark:` de Tailwind siga el tema de la página, como se explica en [Modo oscuro](#modo-oscuro). Omítela si tu proyecto declara su propia variante `dark`.

El paquete no inyecta CSS en tiempo de ejecución.

## Usa un componente

Importa los componentes por su nombre en el componente que los use. El bundler deja fuera los que no importes.

```html
<script setup lang="ts">
import { IButton, IInput } from '@ispa-tech/element-vue'
import { ref } from 'vue'

const name = ref('')
const saving = ref(false)
</script>

<template>
  <IInput v-model="name" aria-label="Name" placeholder="Type a name" />
  <IButton variant="primary" :loading="saving">Save changes</IButton>
</template>
```

En una plantilla, `<IButton>` y `<i-button>` son el mismo componente. Las páginas de componentes usan la segunda forma.

Las props, los slots y los eventos de cada componente están en su página, dentro de [Componentes](/components). Los ejemplos en vivo de esas páginas son los mismos archivos que ejecuta el control de calidad.

## Registra todos los componentes

El plugin registra todos los componentes de una vez, con el prefijo `i-`: `<i-button>`, `<i-input>`, `<i-table>`. Así no necesitas ninguna importación en cada componente:

```ts
import { createApp } from 'vue'
import { IspaElement } from '@ispa-tech/element-vue'
import App from './App.vue'
import './style.css'

createApp(App)
  .use(IspaElement, { locale: () => 'en-US' })
  .mount('#app')
```

El precio es el tamaño del bundle, porque todos los componentes acaban en él. En [una lista de administración con 13 componentes](https://github.com/iSPA-tech/ispa-element/tree/main/examples/vue-admin-list), todo el JavaScript de la aplicación ocupaba 246 kB con el plugin y 102 kB con importaciones por nombre (gzip, versión 2026.12.17). El CSS era el mismo.

## Opciones

Todas las opciones se pueden omitir. Con el plugin, son el segundo argumento de `app.use`. Sin él, proporciónalas tú:

```ts
import { ISPA_ELEMENT_CONFIG } from '@ispa-tech/element-vue'

app.provide(ISPA_ELEMENT_CONFIG, { locale: () => 'en-US' })
```

| Opción | Para qué sirve |
| --- | --- |
| `locale` | Una función que devuelve la etiqueta de la configuración regional actual. Se usa para dar formato a números y fechas en `count`, `stat-tile` y `chart`. |
| `t` | Una función `(key, fallback) => string` para las cadenas predeterminadas de los componentes. Consulta [Textos e idioma](#textos-e-idioma). |
| `icons` | Un mapa de nombre de icono a trazado SVG. El paquete no incluye ningún mapa de iconos; registra los iconos que use tu aplicación. |
| `router` | Ponla en `true` para renderizar `RouterLink` con la prop `to` de `button` cuando vue-router esté instalado. |

Los trazados SVG de este ejemplo provienen de `@mdi/js`. Instálalo con `npm install @mdi/js`.

```ts
import { mdiCheck, mdiHome } from '@mdi/js'

app.provide(ISPA_ELEMENT_CONFIG, {
  icons: { check: mdiCheck, home: mdiHome },
})
```

A partir de ahí, `IIcon` dibuja un icono por su nombre. La prop `icon` de `IButton` recibe un componente o un VNode, así que coloca el icono registrado en su slot:

```html
<script setup lang="ts">
import { IButton, IIcon } from '@ispa-tech/element-vue'
</script>

<template>
  <IButton><template #icon><IIcon icon="home" :size="16" /></template>Home</IButton>
</template>
```

## Textos e idioma

Los componentes traen textos en inglés, como "Close" y "Today". El paquete incluye además un conjunto de textos en inglés y otro en vietnamita. Cada conjunto es un punto de entrada independiente, así que el bundle solo contiene el que importes:

```ts
import { ISPA_ELEMENT_CONFIG, textsOf } from '@ispa-tech/element-vue'
import vi from '@ispa-tech/element-vue/locale/vi'

app.provide(ISPA_ELEMENT_CONFIG, { locale: () => 'vi-VN', t: textsOf(vi) })
```

Con el plugin, pasa las mismas opciones a `app.use(IspaElement, …)`.

Las claves están en la tabla de la sección Textos de la página de cada componente. Para cambiar algunos textos, expande el conjunto. Una clave que el conjunto no tenga conserva el texto en inglés del componente:

```ts
textsOf({ ...vi, 'ispa.modal.ok': 'Đồng ý' })
```

En una aplicación con más de un idioma, `t` lee el idioma actual, y los textos cambian con él:

```ts
import en from '@ispa-tech/element-vue/locale/en'
import vi from '@ispa-tech/element-vue/locale/vi'
import { ref } from 'vue'

const packs = { en, vi }
export const language = ref<'en' | 'vi'>('en')

app.provide(ISPA_ELEMENT_CONFIG, {
  locale: () => (language.value === 'vi' ? 'vi-VN' : 'en-US'),
  t: (key, fallback) => textsOf(packs[language.value])(key, fallback),
})
```

## Formularios y diálogos que guardan

Mientras un botón de envío de un formulario está en `loading`, el formulario no se vuelve a enviar: otro botón de envío, la tecla Enter en un campo y `requestSubmit()` no hacen nada. El clic que activa `loading` sí envía el formulario. Si tu código activa `loading` para hacer una comprobación y después llama él mismo a `requestSubmit()`, desactiva `loading` antes de esa llamada.

Un modal funciona igual. Mientras `confirm-loading` es true, el botón OK está ocupado y la persona no puede cerrar el diálogo. Cuando la petición falle, ponlo en `false` y muestra el error; el diálogo sigue abierto:

```html
<IModal v-model="open" title="Rename the tag" :confirm-loading="saving" @ok="save">
  <IInput v-model="name" aria-label="Name" />
</IModal>
```

**Valores escritos.** Una fecha u hora que no se puede leer y, desde la versión 2026.12.25, un texto de color erróneo impiden el envío de `IForm`, con el motivo en el campo. Una pulsación en el botón de guardar confirma la elección hecha en un selector abierto. Para las opciones que vienen de un servidor, pasa `options-for`; consulta la página de [select](/components/select).

## Importación automática

Para usar los componentes sin una importación en cada archivo y sin registrarlos todos, usa el resolver con `unplugin-vue-components`:

```ts
import Components from 'unplugin-vue-components/vite'
// The resolver has its own entry: a Vite config runs in Node, which cannot load the components.
import { IspaElementResolver } from '@ispa-tech/element-vue/resolver'

Components({ resolvers: [IspaElementResolver()] }) // <i-button> and <IButton>
```

## Modo oscuro

Los tokens definen sus valores oscuros en `.dark` y `[data-theme="dark"]`. Añade la clase o el atributo a `<html>` y todos los componentes lo seguirán.

Algunos componentes, como la tabla y el tag, también usan la variante `dark:` de Tailwind. De forma predeterminada, esa variante sigue al sistema operativo, no a tu clase o atributo. La importación anterior de `@ispa-tech/element-tokens/dark-variant.css` lo corrige. Sin ella, una página oscura en un equipo configurado en modo claro conserva líneas de tabla blancas y tags claros.

Para seguir la configuración del sistema operativo, define el atributo con el script de [Temas](/guides/theming#modo-oscuro). Una página sin selector de tema puede prescindir del script: importa `@ispa-tech/element-tokens/system-dark.css` en lugar de `dark-variant.css`. No importes ambos, porque entonces las líneas de tabla y los tags siguen claros cuando el sistema operativo está en modo oscuro.

## Pruebas unitarias con Vitest

Haz que Vite procese el paquete, para que las pruebas compartan una sola copia de Vue:

```ts
test: { server: { deps: { inline: [/@ispa-tech\/element-/] } } }
```

## Siguientes pasos

- [Una lista de administración](https://examples-element.ispa.tech/demo/admin-list/) creada con este paquete: filtros, una tabla, un formulario de edición y peticiones lentas y fallidas, en inglés y vietnamita. El [código fuente](https://github.com/iSPA-tech/ispa-element/tree/main/examples/vue-admin-list) está en el repositorio.
- [Temas](/guides/theming): asigna tu paleta a los tokens.
- [Capa expresiva](/guides/expressive): activa más movimiento y profundidad.
