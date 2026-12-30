---
summary: "Icono SVG de un solo trazado, que se busca por su nombre en el registro de iconos o se dibuja a partir de un trazado sin procesar."
---
# Icon

Renderiza un `svg` con un único trazado y la clase `cms-icon`. El icono toma el color de texto actual.

## Cómo se resuelve el trazado

1. `path` tiene prioridad cuando está establecido: un trazado SVG sin procesar para un view box de 24 por 24.
2. Si no, `icon` se busca en el registro que se pasa al plugin: `app.use(IspaElement, { icons })`.
   El paquete no incluye ningún mapa de iconos.
3. Un nombre desconocido recurre a la entrada `reload-alert` del registro cuando la aplicación ha registrado una.
   Si no hay ninguna alternativa registrada, no se renderiza nada. Las compilaciones de desarrollo avisan una vez por cada nombre desconocido. Una compilación de producción
   no renderiza nada para un nombre desconocido.
4. Un `icon` vacío y sin `path` no renderiza nada.

## Tamaño

`size` establece el ancho y el alto en píxeles, o cualquier longitud CSS como cadena. El valor por defecto es 24.

## Accesibilidad

El icono es decorativo y está oculto para las tecnologías de asistencia (`aria-hidden`). Da al control que lo rodea una etiqueta
visible o un `aria-label`. Cuando ningún texto junto al icono diga lo que significa, establece `label`: entonces el `svg` tiene `role="img"` y
ese nombre.
