---
title: Usar iSPA Element con agentes de IA
description: Instala la skill para agentes de iSPA Element, o entrega a un agente los datos legibles por máquina, para que consulte la API de la versión que usa tu proyecto.
---

Cuando uses Claude Code, Codex u otro agente de IA para crear una interfaz, puedes dejar que el agente consulte directamente la API de iSPA Element para el framework y la versión que estás usando. Así el agente tiene una base para elegir componentes, props, eventos y la forma de integrarlos. Todos los archivos para agentes están en inglés.

## El camino más corto

1. **Empieza con un [proyecto inicial](/starters)** si el proyecto es nuevo. Cada uno tiene un `AGENTS.md` con los comandos, la estructura y el lugar donde están los nombres de los componentes. Los proyectos iniciales de Vue y React también traen el paquete de contratos, así que un agente puede consultar un componente sin red. Claude Code lee `CLAUDE.md`; crea ese archivo con la única línea `@AGENTS.md`.
2. **En un proyecto existente,** instala el paquete de contratos y la skill, como se describe más abajo.
3. **Pide una pantalla cada vez,** y [revisa el resultado](#revisa-lo-que-escribe-el-agente).

| Lo que usa el agente | Para qué sirve |
| --- | --- |
| La skill con su script `element-lookup` | Conoce la versión instalada, encuentra un componente para una necesidad, imprime su API y revisa archivos. Es la mejor opción cuando tu agente puede usar skills |
| El registro de `@ispa-tech/element-contracts` | Los nombres de todos los componentes como archivos JSON en `node_modules`, para un agente sin skills |
| `llms.txt` en este sitio | Un agente que no puede leer tu proyecto, como un chat en el navegador. Describe la versión más reciente, no la que tienes instalada |

## Instala el paquete de contratos

El paquete `@ispa-tech/element-contracts` contiene los contratos y el registro de componentes. Con él, un agente lee los datos sin conexión a la red y para la versión que tiene instalada tu proyecto. Instálalo como dependencia de desarrollo, exactamente en la misma versión que tus paquetes adaptadores, como `@ispa-tech/element-vue` o `@ispa-tech/element-react`. Sustituye `<version>` por ese número:

```bash
npm install --save-dev --save-exact @ispa-tech/element-contracts@<version>
```

Un proyecto Blade también lo instala con npm. Toma el número de `ispa-tech/element-blade` de `composer.lock`, sin la `v` inicial.

{% registry-reference /%}

## Instala el plugin de Claude Code

La skill y el plugin se llaman `ispa-element`, y están en la carpeta `agent-skills/` del [repositorio de la biblioteca](https://github.com/iSPA-tech/ispa-element). La versión del plugin es la versión de la biblioteca. La skill indica al agente que detecte el adaptador instalado y su número, que consulte cada componente antes de escribir código y que revise los archivos después. Para ello usa un script que solo lee archivos y necesita Node 20 o posterior. Es posible que tu agente te pida permiso antes de ejecutar el script.

Añade el marketplace e instala el plugin:

```bash
claude plugin marketplace add iSPA-tech/ispa-element
claude plugin install ispa-element@ispa-element
```

Para actualizarlo más adelante:

```bash
claude plugin marketplace update ispa-element
claude plugin update ispa-element@ispa-element
```

Para eliminarlo:

```bash
claude plugin uninstall ispa-element@ispa-element
claude plugin marketplace remove ispa-element
```

Si prefieres mantener la skill dentro de un solo proyecto, obtén las carpetas de la skill desde el repositorio:

```bash
git clone --depth 1 --filter=blob:none --sparse https://github.com/iSPA-tech/ispa-element.git /tmp/ispa-element
git -C /tmp/ispa-element sparse-checkout set agent-skills/claude/ispa-element/skills/ispa-element agent-skills/codex/ispa-element/skills/ispa-element
```

Después, en la carpeta raíz de tu proyecto, copia la carpeta de Claude Code:

```bash
mkdir -p .claude/skills
cp -R /tmp/ispa-element/agent-skills/claude/ispa-element/skills/ispa-element .claude/skills/
```

## Instala la skill de Codex

Obtén las carpetas de la skill si aún no lo has hecho:

```bash
git clone --depth 1 --filter=blob:none --sparse https://github.com/iSPA-tech/ispa-element.git /tmp/ispa-element
git -C /tmp/ispa-element sparse-checkout set agent-skills/claude/ispa-element/skills/ispa-element agent-skills/codex/ispa-element/skills/ispa-element
```

Después, en la carpeta raíz de tu proyecto, copia la carpeta de Codex:

```bash
mkdir -p .agents/skills
cp -R /tmp/ispa-element/agent-skills/codex/ispa-element/skills/ispa-element .agents/skills/
```

A continuación, añade un párrafo breve a `AGENTS.md`, porque es posible que Codex no detecte cuándo corresponde usar la skill: consulta [Indica a Codex cuándo usar la skill](/guides/codex-agents-md).

Una carpeta copiada no se actualiza sola. Para actualizarla, elimina la carpeta antigua y `/tmp/ispa-element`, vuelve a obtener el repositorio y copia la nueva. Para quitar la skill, elimina la carpeta. La versión de una copia está escrita al principio de su `SKILL.md`.

## Ejecuta la consulta por tu cuenta

El script de la skill también responde a las personas. En la carpeta raíz de tu proyecto, con la skill copiada en `.claude/skills` como se indica arriba:

```bash
LOOKUP=.claude/skills/ispa-element/scripts/element-lookup.mjs
node $LOOKUP adapters                            # the installed packages, and whether the contracts have the same number
node $LOOKUP find "choose a date range"          # the components for a need
node $LOOKUP show pagination                     # import line, props, events and slots in your framework
node $LOOKUP pattern "server pagination"         # tested source for a behaviour that many screens have
node $LOOKUP check src/App.vue                   # names and values that the installed version does not have
```

En Codex, la carpeta es `.agents/skills`. En un proyecto con más de un framework, añade `--adapter vue`, `react` o `blade`.

## Usa los datos sin la skill

Un agente también puede usar los datos con unas pocas líneas en el archivo de instrucciones de tu proyecto (`AGENTS.md` o `CLAUDE.md`):

```text
This project uses iSPA Element. Before you write code with it, find the installed version and read the names for that version:
1. If @ispa-tech/element-contracts is installed, read node_modules/@ispa-tech/element-contracts/registry/catalog.json first, then only registry/<adapter>/<component>.json for each component you use.
2. Otherwise read https://element.ispa.tech/llms.txt, which names the version it describes, and then the reference of each component for our platform.
Do not invent props, events or slots. If you cannot find a name, say so.
```

En el paquete, el agente lee primero `registry/catalog.json` y después solo el archivo de detalle de cada componente que necesita.

Este sitio ofrece los mismos datos. `/llms.txt` sigue el [formato llms.txt](https://llmstxt.org): una descripción breve de la biblioteca y una lista de enlaces.

| Dirección | Qué es |
| --- | --- |
| `/llms.txt` | La lista de todo lo que aparece a continuación. Empieza por aquí. |
| `/llms-guides.txt` | Las páginas de configuración y las guías en un solo archivo. |
| `/llms-full.txt` | Las guías y las páginas de componentes en un solo archivo. Es grande. |
| `/en/<page>.md` | Una página de este sitio como Markdown sin formato, por ejemplo `/en/components/button.md` o `/en/index.md`. |
| `/api/components.json` | Todos los componentes con sus plataformas y las direcciones de sus referencias. |
| `/api/components/<component>.json` | Un componente: sus plataformas, el estado de sus adaptadores y su contrato de comportamiento. |
| `/api/components/<component>/<platform>.json` | Un componente en una plataforma: la entrada del registro cuando existe, y el código de los ejemplos. |

La plataforma es una de estas: `vue`, `blade`, `react`, `html`, `astro`, `svelte`, `react-native`, `flutter` y `mendix`.

En un archivo de plataforma, `source` indica de dónde provienen los nombres. Con `registry`, se leyeron del código fuente de esa plataforma. Con `contract`, el registro no tiene entrada: el contrato usa los nombres de la API de Vue, así que el agente debe revisar los ejemplos y los tipos del paquete instalado.

## Cómo pedirlo

Una buena petición dice cinco cosas: la página o el archivo, el framework, de dónde vienen los datos, qué estados esperas y cómo tiene que comprobar el agente su trabajo. Pídele que diga qué no pudo confirmar.

> Añade a esta aplicación una página "Suppliers", como la página de miembros. La API es `GET /api/suppliers?search=&page=`, que responde `{ "rows": [], "total": 0 }`, y `POST`, `PUT` y `DELETE` con el estado 422 para los campos rechazados. Muestra los estados de carga, vacío y de fallo. Consulta cada componente para la versión instalada antes de usarlo. Después ejecuta la compilación y las pruebas de navegador, abre la página a 390 px y dime qué no pudiste comprobar.

Peticiones más cortas para tareas sueltas:

- "Crea en Vue una página de lista de productos con una tabla, filtros y paginación, usando iSPA Element. Consulta la API de cada componente para la versión instalada antes de escribir código."
- "Porta este formulario de Vue a React. Primero enumera cómo se llama en React cada prop y cada evento de Vue, e indica qué nombres no puedes hacer corresponder y qué partes no tiene React."
- "Revisa `src/pages/ProductList.vue` en busca de props, eventos o slots de iSPA Element que no existan en la versión instalada. Enumera por separado lo que no pudiste confirmar."
- "Añade una confirmación de eliminación a esta lista de Blade. Usa solo nombres que existan en la versión instalada, y di qué falta en lugar de inventarlo."

## Limitaciones actuales de los metadatos

- El registro tiene entradas para seis adaptadores web: Vue, Blade, React, Svelte, Astro y HTML puro. React Native, Flutter y Mendix no tienen ninguna.
- Un `example` puede ser `null`. Solo se da código cuando una prueba del paquete lo ejecuta.
- Los nombres con estado `extracted`, `partial` o `unknown` no se compararon con una segunda fuente.
- Los manejadores nativos del DOM, como `onclick` en Svelte, aparecen en `api.native_handlers`, no en `api.events`.
- La correspondencia de nombres entre adaptadores existe solo para 53 componentes: action bar, alert, auto-complete, avatar, back to top, badge, breadcrumb, button, card, checkbox, checkbox group, chip group, collapse, date picker, descriptions, drawer, dropdown, empty, form, form item, input, input number, menu, menu item, modal, pagination, popconfirm, popover, progress, radio, radio group, range picker, rate, result, segmented, select, skeleton, slider, spin, stat strip, stat tile, steps, switch, table, tabs, tag, textarea, time picker, time range picker, timeline, tooltip, tree y upload.
- Los campos de las columnas y otros objetos de opciones anidados no aparecen en la lista.
- El comando `check` de la skill solo indica ERROR cuando tiene evidencia de ello, y UNKNOWN en caso contrario. Por eso se le escapan algunos nombres incorrectos.

## Cuando el registro y el adaptador tienen versiones distintas

El script de consulta de la skill advierte cuando el adaptador instalado y los contratos tienen números distintos. En Vue, Blade, React, Svelte y Astro, su comando `show` muestra entonces las declaraciones del adaptador instalado en lugar de la entrada del registro. Para solucionarlo, instala `@ispa-tech/element-contracts` con exactamente el mismo número de versión que el adaptador:

```bash
npm install --save-dev --save-exact @ispa-tech/element-contracts@<version>
```

Un agente que trabaja sin la skill no recibe ninguna advertencia, así que compara los dos números cuando actualices el adaptador.

## Revisa lo que escribe el agente

En un proyecto TypeScript, como uno con React, la comprobación de tipos informa de muchos nombres que no existen. No es una revisión completa: una plantilla de Vue puede aceptar un atributo desconocido sin dar error, y las vistas Blade y el HTML puro no tienen ninguna comprobación de tipos. Puedes reducir ambos huecos: consulta [Comprueba los nombres de props en las plantillas de Vue](/guides/vue-type-check) y [Comprueba las vistas Blade durante el desarrollo](/guides/blade-check).

Un agente puede escribir una página que parece terminada y no lo está. Repasa esta lista antes de aceptarla:

1. Ejecuta la compilación y las pruebas de tu proyecto.
2. Ejecuta `check` del script sobre los archivos cambiados, consulta [Ejecuta la consulta por tu cuenta](#ejecuta-la-consulta-por-tu-cuenta). Un ERROR es un nombre o un valor que tu versión no tiene.
3. Abre la página, también a 390 px y en el tema oscuro, y úsala una vez solo con el teclado.
4. Prueba lo que suele olvidarse: una búsqueda sin resultados, un valor que el servidor rechaza, un servidor detenido y dos pulsaciones rápidas en Save.
5. Lee los cambios. Busca una segunda biblioteca de componentes, marcado copiado en lugar de un componente, colores fijos en lugar de los tokens y un paquete de iSPA Element con otro número.
6. Revisa tú el servidor. Un botón oculto no protege nada: cada petición necesita su propia comprobación del inicio de sesión y de los valores.
