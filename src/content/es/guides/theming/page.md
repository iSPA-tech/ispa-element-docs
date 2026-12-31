---
title: Temas
description: Asigna la paleta de un sitio a los tokens semánticos de iSPA Element y cambia entre el modo claro y el oscuro.
---

Los componentes nunca usan valores de color literales. Leen variables CSS con nombres semánticos, como `--color-surface`, `--color-ink` y `--color-primary`. Para aplicar un tema a un sitio, defines esos nombres. Los nombres y los valores son los mismos en todos los paquetes web. Dónde los defines depende de si el proyecto usa Tailwind CSS. React Native y Flutter tienen los mismos valores en un [objeto de tema](#react-native-y-flutter).

## Tres capas

1. **Primitiva.** La escala de marca (cian de iSPA), la escala base (valores slate) y los tonos de los gráficos.
2. **Semántica.** Superficies, texto, líneas, roles de marca y colores de estado. Es la única capa cuyos valores cambian en el modo oscuro.
3. **De componente.** Ajustes para tiles, chips, tarjetas, botones y gráficos.

Las primitivas pueden quedarse como están. Los componentes leen los nombres semánticos.

## Asigna la paleta de un sitio con Tailwind CSS

Esto es para los paquetes de Vue y Blade, y para un proyecto que use solo los tokens. `@ispa-tech/element-tokens` define los nombres dentro de un bloque `@theme static` de Tailwind 4. Define los tuyos después de la importación:

```css
@import "tailwindcss";
@import "@ispa-tech/element-tokens";

@theme static {
  --color-primary: #1e3a8a;
  --color-bg: #f8f3e8;
  --color-ink: #2b3651;
}
```

Define los valores oscuros debajo de ese bloque, bajo `.dark, [data-theme="dark"]`:

```css
.dark,
[data-theme="dark"] {
  --color-primary: #93c5fd;
  --color-bg: #0f172a;
  --color-ink: #e2e8f0;
}
```

{% callout title="Comprueba el contraste" type="warning" %}
Los valores predeterminados del paquete se comprobaron con una relación de 4.5:1 para el texto y de 3:1 para el texto grande y los elementos que no son texto, en ambos temas. Después de cambiar un par de tokens, vuelve a comprobar el nuevo par. El color de texto tenue ya está en el mínimo de 4.5:1 sobre la superficie predeterminada.
{% /callout %}

## Asigna la paleta de un sitio sin Tailwind CSS

Esto es para los paquetes de React, HTML, Astro y Svelte, para el CSS compilado y para los widgets de Mendix. Define los nombres en tu propia hoja de estilos:

```css
:root {
  --color-primary: #1e3a8a;
  --color-primary-hover: #172554;
  --color-primary-ink: #1e3a8a;
}

.dark,
[data-theme="dark"] {
  --color-primary: #1d4ed8;
  --color-primary-hover: #1e40af;
  --color-primary-ink: #93c5fd;
}
```

- Tus valores prevalecen tanto si tu hoja de estilos va antes como después de la del paquete.
- Mantén el bloque oscuro debajo del primero. Un color que definas solo en `:root` se queda igual en el modo oscuro.
- `--color-primary` es el relleno de un botón, con `--color-on-primary` para su texto. `--color-primary-ink` es el texto en el color de marca, como el de un enlace.

Para cambiar los colores de una parte de una página, define los nombres en una clase o un atributo del elemento que la rodea. Los paneles del paquete de React conservan los colores de la página, por la razón que se explica en [Modo oscuro](#modo-oscuro).

Las hojas de estilos no dan color a la página en sí. Usa los mismos nombres para ella, de modo que cambie con los componentes:

```css
body {
  background: var(--color-bg);
  color: var(--color-ink);
}
```

Un bloque de Shopify no lee estos nombres del tema. El comerciante elige su esquema y su color de acento en la configuración del bloque.

## React Native y Flutter

En una aplicación para teléfonos no hay variables CSS. Indicas el color primario una sola vez, y el paquete genera el texto que va sobre él, el texto en ese color y su relleno suave, cada uno con suficiente contraste sobre las superficies predeterminadas. Si además cambias las superficies, vuelve a comprobar los pares.

En React Native:

```tsx
<IspaProvider theme={{ primary: '#1e3a8a', light: { bg: '#f8f3e8' }, dark: { bg: '#0f172a' } }}>
```

En Flutter:

```dart
IspaTheme(
  light: IspaThemeData.light(primary: const Color(0xFF1E3A8A)),
  dark: IspaThemeData.dark(primary: const Color(0xFF93C5FD)),
  child: child,
)
```

Los colores tienen los nombres de la tabla siguiente, sin `--color-` y escritos juntos: `--color-surface-sunken` es `surfaceSunken`. Las guías de [React Native](/getting-started/react-native) y [Flutter](/getting-started/flutter) enumeran las demás opciones, como la fuente y las esquinas.

## Roles

| Rol | Tokens |
| --- | --- |
| Fondo de la página | `--color-bg` |
| Superficies | `--color-surface`, `--color-surface-hover`, `--color-surface-sunken` |
| Texto | `--color-ink`, `--color-ink-muted`, `--color-ink-faint` |
| Líneas | `--color-border`, `--color-border-strong` |
| Acción de marca | `--color-primary`, `--color-primary-hover`, `--color-primary-soft` |
| Texto de marca | `--color-primary-ink` (texto en el color primario sobre superficies) |
| Texto sobre un relleno de marca | `--color-on-primary` |
| Contorno de foco | `--color-focus` |
| Estado | `--color-success`, `--color-warning`, `--color-danger`, `--color-info`, cada uno con `-soft` e `-ink` |

Con Tailwind CSS, úsalos como clases de utilidad: `bg-surface`, `text-ink-muted`, `border-border`, `bg-primary text-on-primary`.

## Modo oscuro

En una aplicación para teléfonos, los componentes siguen la configuración del teléfono. Esta sección trata de los paquetes web.

Pon `class="dark"` o `data-theme="dark"` en `<html>`, o en un elemento que rodee los componentes. Los valores oscuros solo sustituyen las variables semánticas, así que los componentes no llevan prefijos `dark:`. El selector de tema de los paquetes define `data-theme`; una prueba o un estilo tuyo debe buscar ese atributo.

Si lo pones en un elemento que rodea los componentes, piensa en lo que se abre sobre la página. Los paquetes de Vue y React dibujan los modales, drawers, popovers, tooltips, popconfirms y calendarios al final de `<body>`, fuera de ese elemento. En Vue, la lista de un select y un dropdown también están ahí. Todos conservan el tema de la página, así que una página que sea oscura por completo necesita la clase en `<html>`.

Los componentes no se oscurecen porque el sistema operativo esté en modo oscuro, ya que una aplicación puede tener su propio tema. Para seguir al sistema, ejecuta este script en el `<head>`, antes del contenido de la página:

```html
<script>
  const system = matchMedia('(prefers-color-scheme: dark)')
  const follow = () => {
    document.documentElement.dataset.theme = system.matches ? 'dark' : 'light'
  }
  follow()
  system.addEventListener('change', follow)
</script>
```

En Astro, escribe `<script is:inline>`, para que el script se quede donde está. En SvelteKit, ponlo en `src/app.html`. En Next.js, pon su texto en `<script dangerouslySetInnerHTML>` en el layout raíz y añade `suppressHydrationWarning` a `<html>`, porque el script cambia ese elemento antes de que React arranque.

Con Tailwind CSS hay dos archivos más:

- **Sin script.** Importa `@ispa-tech/element-tokens/system-dark.css` para obtener los valores oscuros bajo `prefers-color-scheme: dark`, salvo que la página elija el modo claro con `.light` o `data-theme="light"`.
- **La variante `dark:`.** El paquete no declara una variante `dark:`, así que nunca cambia el significado de `dark:` en tu proyecto. Si tu proyecto no tiene ninguna, importa `@ispa-tech/element-tokens/dark-variant.css`.

**Otras pestañas.** Desde la versión 2026.12.25, una elección hecha con un selector de tema también se muestra en las demás pestañas abiertas del sitio. Solo una página con un selector de tema, o una que haya llamado a `watchTheme` de `@ispa-tech/element-core`, sigue a otra pestaña.

## Nombres de Tailwind

`tokens.css` no define ningún nombre del tema predeterminado de Tailwind, así que tus fuentes, sombras y colores se quedan como están. El aspecto del panel de administración (pilas de fuentes del sistema, sombras slate, la escala slate `neutral-*`) está en `admin.css`. Impórtalo solo donde la página deba parecerse al panel de administración de iSPA.

## Movimiento

Las duraciones y las curvas también son tokens: `--transition-duration-fast`, `--transition-duration-base`, `--transition-duration-slow`, `--ease-standard`, `--ease-smooth` y `--ease-spring`. Con Tailwind CSS son además clases de utilidad, como `duration-fast` y `ease-smooth`. Un ajuste predefinido elige los valores con `data-motion`. Consulta [Capa expresiva](/guides/expressive).
