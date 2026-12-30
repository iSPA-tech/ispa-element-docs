---
title: Comprueba los nombres de las props en las plantillas de Vue
description: Haz que vue-tsc notifique las props desconocidas con checkUnknownProps. Qué encuentra la opción, qué no encuentra y cómo probarla antes de activarla.
---

De forma predeterminada, una plantilla de Vue admite un atributo que el componente no declara. Por eso, una prop mal escrita supera la comprobación de tipos y el valor acaba como un atributo en el HTML. La opción `checkUnknownProps` de las herramientas del compilador de Vue hace que `vue-tsc` notifique esos nombres. Está desactivada de forma predeterminada, e iSPA Element no la necesita para funcionar.

Los resultados de esta página se comprobaron con Vue 3.5.47 y vue-tsc 3.4.1.

## Actívala

Añade la opción a la configuración de TypeScript que abarca tus archivos `.vue`. En muchos proyectos de Vite es `tsconfig.app.json`:

```json
{
  "vueCompilerOptions": {
    "checkUnknownProps": true
  }
}
```

Después, ejecuta la comprobación de tipos con ese archivo:

```bash
npx vue-tsc --noEmit -p tsconfig.app.json
```

La opción se aplica a todos los componentes del proyecto, no solo a los de iSPA Element.

## Pruébala primero en un proyecto de ensayo

Un proyecto existente puede recibir muchos mensajes de golpe, y algunos de ellos se refieren a código correcto. Prueba la opción antes de añadirla a tu build:

1. Copia el proyecto, o crea un proyecto pequeño con las mismas versiones de `vue`, `vue-tsc` y `@ispa-tech/element-vue`, y copia en él algunas páginas representativas.
2. Ejecuta `vue-tsc` sin la opción y corrige lo que notifique.
3. Activa la opción, vuelve a ejecutar la comprobación y compara los dos resultados.
4. Separa los mensajes nuevos en errores reales y atributos nativos, y ajusta la lista que se describe más abajo.
5. Añade la opción al proyecto real cuando los mensajes restantes te resulten útiles.

## Qué encuentra

```vue
<template>
  <IButton colour="danger">Delete</IButton>
  <IButton :disable="saving">Save</IButton>
  <IInput v-model="name" max-lenght="20" />
  <IModal v-model:visible="open">…</IModal>
</template>
```

Sin la opción, `vue-tsc` acepta las cuatro líneas. Con ella, se notifica cada una:

| Código | Por qué se notifica |
| --- | --- |
| `colour` | El botón no tiene esa prop. |
| `:disable` | La prop es `disabled`. TypeScript sugiere el nombre correcto. |
| `max-lenght` | El atributo está mal escrito. |
| `v-model:visible` | El modal usa `v-model`; no tiene ninguna prop `visible`. |

TypeScript notifica solo el primer nombre desconocido de un elemento. Vuelve a ejecutar la comprobación después de cada ronda de correcciones.

## Qué no encuentra

| Error | Qué lo encuentra |
| --- | --- |
| Un evento mal escrito, como `@chnage` | `checkUnknownEvents`. También notifica los listeners nativos en componentes, como `@mouseenter` y `@keydown.enter`. |
| Un componente que no existe, como `<i-buton>` | `checkUnknownComponents` |
| Un slot que no existe, como `#opton` | Ninguna de estas opciones, ni siquiera `strictTemplates`. Compara el nombre con la referencia del componente. |
| Un valor erróneo en una prop cuyo tipo es un `string` sin más | Ninguna de estas opciones |

Un valor de un tipo equivocado, como un número en una prop de texto, se notifica con o sin la opción.

`strictTemplates` activa todas las comprobaciones mencionadas anteriormente junto con otras. Empieza solo con `checkUnknownProps`, porque es la que produce menos mensajes sobre código correcto.

## Mensajes sobre código correcto

Un atributo nativo en un componente es correcto cuando el componente lo pasa a su elemento. Aun así, la opción notifica `id`, `name`, `type`, `role`, `tabindex`, `required`, `autocomplete` y `data-*` cuando el componente no los declara. No notifica `class`, `style`, `key` ni `aria-*`.

Enumera en `htmlAttributes` los atributos nativos que usa tu proyecto:

```json
{
  "vueCompilerOptions": {
    "checkUnknownProps": true,
    "htmlAttributes": [
      "aria-*", "data-*", "id", "name", "role", "tabindex",
      "type", "required", "autocomplete", "maxlength"
    ]
  }
}
```

- Tu lista sustituye a la lista predeterminada, así que mantén `aria-*` en ella.
- Un nombre incluido en la lista deja de notificarse en todos los componentes. Si incluyes `type`, un `type` en un componente que no tenga esa prop supera la comprobación. Mantén la lista corta.
- Un objeto pasado con `v-bind` que solo contenga atributos nativos se sigue notificando. Escribe esos atributos uno por uno.

## Limitaciones

Un resultado limpio significa que los tipos de la versión instalada conocen los nombres de las props. No demuestra que la página se comporte como se pretende. Abre la página y conserva tus pruebas.

Si trabajas con un agente de IA, el comando `check` de la [skill para agentes](/guides/ai-agents) también revisa los nombres de los eventos y de los slots, y señala lo que no puede confirmar.
