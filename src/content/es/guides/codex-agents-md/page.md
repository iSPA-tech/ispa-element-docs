---
title: Indica a Codex cuándo usar la skill
description: Añade un párrafo corto a AGENTS.md para que Codex sepa cuándo leer la skill de iSPA Element.
---

Añade un párrafo corto al `AGENTS.md` de tu proyecto como un paso normal de la instalación para Codex. A partir de la versión 0.176.0, Codex CLI deja de forma predeterminada las descripciones de las skills fuera de la lista inicial de skills del modelo. En ese caso, Codex ve el nombre `ispa-element` sin el texto que dice cuándo se aplica la skill, y puede escribir la interfaz sin leer la skill. Codex lee el `AGENTS.md` del proyecto, así que el párrafo le proporciona esa información.

## Instala la skill

Instala primero la skill, como se describe en [Usar iSPA Element con agentes de IA](/guides/ai-agents). La carpeta `.agents/skills/ispa-element` debe existir en la carpeta raíz del proyecto.

## Añade el párrafo

Abre `AGENTS.md` en la carpeta raíz del proyecto, o créalo, y añade tú este texto. La skill no edita el archivo.

```md
## iSPA Element

Use when building or changing UI with the iSPA Element library. Looks up the API of the installed version before code is written.

Before such work, read the `ispa-element` skill (installed as the `ispa-element` plugin, or in `.agents/skills/ispa-element/`) and follow it. Never write a component, prop, event or slot of the library that its lookup script does not show.
```

El [repositorio de la biblioteca](https://github.com/iSPA-tech/ispa-element) guarda el texto completo en `agent-skills/codex/AGENTS.snippet.md`. Su descripción es más larga y nombra los paquetes.

Mantén el párrafo corto. Las reglas y el script de consulta se quedan en la skill, así que no necesitas copiarlos en `AGENTS.md`.

## Comprueba que funciona

Inicia una sesión nueva de Codex en el proyecto y pregunta:

> ¿Qué skill se aplica a una página creada con iSPA Element y qué versión de la biblioteca está instalada aquí?

La respuesta debe nombrar `ispa-element` y dar la versión que encontró el script de consulta. Si no lo hace, comprueba que `AGENTS.md` esté en la carpeta donde iniciaste Codex o en una carpeta superior dentro del mismo repositorio, y que la carpeta de la skill contenga `SKILL.md`.

## Cuando actualices o quites la skill

El párrafo no contiene ningún número de versión, así que sigue igual después de una actualización. Cuando quites la skill, quita también el párrafo.
