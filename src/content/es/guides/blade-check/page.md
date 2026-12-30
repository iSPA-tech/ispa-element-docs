---
title: Comprueba las vistas Blade durante el desarrollo
description: Encuentra componentes, props y slots desconocidos de iSPA Element en las vistas Blade con el comando check opcional de la skill para agentes.
---

Laravel no comprueba los atributos de un componente Blade. Cuando una prop está mal escrita, el componente la trata como un atributo normal y la escribe en su elemento raíz, y la página no muestra ningún error. La skill para agentes de iSPA Element tiene un comando `check` que compara tus vistas con el registro de componentes. Puedes ejecutarlo tú mismo, sin un agente de IA.

La comprobación es opcional. Solo lee archivos, no cambia nada en tu proyecto y no forma parte de la aplicación en tiempo de ejecución.

## Prepara el proyecto

Necesitas Node 20 o posterior y dos cosas en el proyecto:

1. El paquete `@ispa-tech/element-contracts`, como dependencia de desarrollo, con exactamente el mismo número que `ispa-tech/element-blade` en `composer.lock`, sin la `v` inicial:

   ```bash
   npm install --save-dev --save-exact @ispa-tech/element-contracts@<version>
   ```

2. La carpeta de la skill, que contiene el script. Consulta [Usar iSPA Element con agentes de IA](/guides/ai-agents) para saber cómo copiarla en `.claude/skills/ispa-element` o `.agents/skills/ispa-element`.

## Ejecuta la comprobación

En la carpeta raíz del proyecto, indica al comando los archivos que debe leer:

```bash
node .claude/skills/ispa-element/scripts/element-lookup.mjs check resources/views/products/index.blade.php --root .
```

El comando recibe archivos, no carpetas. Para comprobar todas las vistas:

```bash
find resources/views -name '*.blade.php' -exec node .claude/skills/ispa-element/scripts/element-lookup.mjs check --root . {} +
```

Usa la ruta `.agents/skills/…` si instalaste la skill para Codex.

## Lee el resultado

| Nivel | Significado | Ejemplo |
| --- | --- | --- |
| `ERROR` | El registro muestra que el nombre no existe. | Una prop desconocida, que solo se escribiría en el elemento raíz, o un slot desconocido |
| `WARN` | El nombre existe, pero probablemente no hace lo que esperas. | Escuchar `ok` en lugar de `ispa-ok` |
| `UNKNOWN` | La comprobación no tiene indicios a favor ni en contra del nombre. | `<x-ispa::selct>`, que no es un componente del registro, o un listener nativo como `x-on:click` |

El comando termina con el código de salida 1 cuando hay un `ERROR`, y con 2 cuando no puede ejecutarse, por ejemplo porque un archivo no existe. Con `find`, como en el caso anterior, cualquier problema da un código de salida distinto de 0. Lee también las líneas `UNKNOWN`: un nombre de componente mal escrito aparece entre ellas.

Las líneas que empiezan por `project` tratan sobre la configuración, como los estilos o el plugin de Alpine que no se encontraron en los archivos de código fuente.

## Qué no comprueba

- Lee el texto de la vista y no lo ejecuta. Los atributos que se construyen en tiempo de ejecución, como `:attributes="$attributes->merge(…)"`, se notifican como `UNKNOWN`.
- No comprueba el tipo ni el valor de una prop.
- Los comentarios de Blade se omiten.
- Solo conoce los componentes de iSPA Element, no los de tu aplicación.

Abre la página después de la comprobación, en el navegador y con el ancho de un teléfono.

## Úsalo en un pipeline

Puedes añadir el mismo comando a un pipeline, porque el código de salida indica si hay un error. Pruébalo primero en todo el proyecto y corrige lo que encuentre. Cuando actualices `ispa-tech/element-blade`, actualiza `@ispa-tech/element-contracts` al mismo número; de lo contrario, la comprobación compara tus vistas con otra versión.
