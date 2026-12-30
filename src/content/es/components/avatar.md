---
summary: "Imagen redonda o cuadrada de una persona o una cuenta, con un texto o un icono en su lugar cuando no hay imagen."
---
# Avatar

Con un `src` dibuja la imagen; si la imagen no se puede cargar, o no hay `src`,
dibuja el slot predeterminado (iniciales, un texto corto) o, sin slot, un icono de persona. Blade dibuja las iniciales de `alt` antes
de recurrir al icono. Una imagen que falló antes de que arrancara el script también cuenta como fallida.

- `size`: `small` 24px, `default` 32px, `large` 40px, o un número de píxeles (`72`, también como el texto `"72"` en el marcado). El texto del slot se escala con él.
- `shape`: `circle` o `square` (square tiene las esquinas redondeadas).
- Una imagen se describe con `alt`. Sin imagen, el avatar es una imagen que tiene ese `alt` como etiqueta, así que un lector
  de pantalla dice el nombre y no las iniciales; sin `alt`, se lee el texto del slot.
- `error` se emite cuando la imagen no se puede cargar.

## Capa expresiva

No tiene ningún efecto expresivo propio.
