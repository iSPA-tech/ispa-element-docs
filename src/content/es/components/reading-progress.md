---
summary: "Una barra fina fija en la parte superior o inferior de la ventana que se llena a medida que el visitante avanza en la lectura de la página o de un artículo."
---
# Reading progress

Para artículos y documentos largos. La barra es decorativa y está oculta para las tecnologías de asistencia (`aria-hidden="true"`):
la barra de desplazamiento ya indica la posición, y una barra de progreso dinámica solo añadiría ruido.

- `target`: un selector CSS del artículo. La barra avanza entonces desde el momento en que la parte superior del artículo llega a la parte superior de
  la ventana hasta que su parte inferior llega a la parte inferior de la ventana. Si está vacío (valor predeterminado), o si el selector no coincide con nada,
  se mide la página entera.
- `position`: `top` (predeterminado) o `bottom` de la ventana.
- `color`: `primary` (predeterminado), `info`, `success`, `warning` o `danger`.
- La barra se llena desde el lado inicial del sentido de lectura, así que se adapta a la escritura de derecha a izquierda. Sigue el desplazamiento
  directamente, sin suavizado.
- Una página o un artículo que no se puede desplazar muestra una barra vacía. Sin JavaScript la barra también está vacía.
