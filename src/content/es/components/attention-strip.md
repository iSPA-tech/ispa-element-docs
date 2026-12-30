---
summary: "Panel que enumera lo que necesita la intervención del operador, con una fila por elemento que incluye un recuento, una etiqueta y un enlace al lugar donde se atiende."
keyboard:
  - "Pasa al enlace de acción de la fila siguiente"
  - "Sigue el enlace de acción; en \"Show N more\", muestra las demás filas"
---
# Attention strip

Lo primero que se ve en un panel de control. No renderiza nada cuando ninguna fila necesita al operador.

## Elemento

```ts
{
  key: string            // stable id; also the translation key suffix for the label
  route: string | object // route name, or a route location object
  query?: object         // merged over the query of a route object
  count: number | true   // `true` is a yes/no condition, shown as "!"
  label?: string
  description?: string   // one line: what happens if this is left
  action?: string        // link text
  tone?: 'warning' | 'danger'
  primary?: boolean      // filled action link
}
```

## Qué filas se muestran

- Las filas con un recuento de cero (o `false`) se omiten.
- Las filas danger van primero y después las de recuento más alto; las filas con el mismo peso conservan su orden. Una condición de sí o no pesa como uno.
- Al principio se muestran como máximo `max` filas; un botón "Show N more" muestra el resto. El número de la cabecera cuenta todas las filas.

## Textos

Los textos pasan por `t(key, fallback)` del plugin.

| Clave | Texto de respaldo en inglés |
|---|---|
| `text.dashboard.attention.title` | Needs attention |
| `text.dashboard.attention.open` | Handle |
| `text.dashboard.attention.more` | Show {count} more |
| `text.dashboard.attention.<item.key>` | la clave del elemento en palabras; por ejemplo, `posts_pending` da "Posts pending" |

Las propiedades `label` y `action` propias de un elemento tienen prioridad sobre `t`. Las etiquetas de las filas pertenecen al módulo que informa de cada fila, así que la
aplicación las proporciona, como `label` o como traducción.

## Enlaces

La misma regla que en el botón. Con la opción `router: true` del plugin y vue-router instalado, la acción es un
`RouterLink` a `{ name: route, query }`, o al objeto de ruta con los parámetros de consulta de ambos combinados. En caso contrario, es un
enlace normal cuyo `href` es `route` cuando `route` es una cadena que no ejecuta código (`javascript:`).

## Accesibilidad

El panel es una `section` que toma su nombre de su título. Las filas forman una lista. El chip del recuento se lee antes que la etiqueta, así que una fila
se lee como "4, Posts awaiting review, Handle".
