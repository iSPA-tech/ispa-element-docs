---
summary: "Un video, un mapa o cualquier página en un marco que conserva su espacio, con un póster y un botón previos para un video o un mapa, de modo que nada de un tercero se carga antes de que la persona lo pida (salvo que la página defina un poster remoto o youtubePoster; Blade, de forma predeterminada, sí carga la imagen del video de YouTube desde Google)."
keyboard:
  - "En la fachada: carga el marco y le pasa el foco"
reduced:
  - "Aparece al instante"
---
# Embed

Para un video de YouTube o Vimeo, un mapa de Google o cualquier otra página. Aparte de la imagen de la fachada, el marco es lo único que se comunica con un tercero,
y con una fachada no se crea hasta que la persona pulsa el botón.

- `src`: la dirección. Una dirección de YouTube en cualquiera de sus formas (`watch?v=`, `youtu.be/`, `/live/`, `/shorts/`, `/embed/`) se convierte en la
  dirección de inserción sin cookies; una dirección de página de Vimeo se convierte en la de su reproductor; una dirección `google.com/maps/embed` se mantiene
  tal cual. Cualquier otra dirección `https:` se mantiene tal cual. Una dirección con cualquier otro esquema, o un texto que no es una dirección,
  no renderiza nada. Blade también rechaza una dirección con un carácter de control, un espacio en el host o una barra invertida antes de la
  query, que PHP interpretaría de forma distinta a un navegador.
- Un `src` que cambia vuelve a la fachada: nada de la nueva dirección se carga hasta que la persona lo pide. Todos los marcos de video,
  de YouTube y de Vimeo, tienen permiso para la reproducción automática.
- `title`: el nombre del marco. Todos los marcos tienen uno. Cuando la página no indica ninguno, el nombre recurre a la cadena
  `ispa.embed.video` para un video, `ispa.embed.map` para un mapa e `ispa.embed.content` para cualquier otra página, y Vue
  registra una advertencia en desarrollo.
- `ratio`: `16/9` (predeterminado), `4/3`, `1/1` o `auto`, que toma `height` en píxeles (360 de forma predeterminada) y es adecuado para un mapa.
- `facade` (activada de forma predeterminada para un video y un mapa, desactivada para cualquier otra página): el recuadro muestra primero un póster y un botón, cuyo nombre es
  `ispa.embed.play`, `ispa.embed.show-map` o `ispa.embed.show` con el título. Al pulsarlo, se coloca el marco en el mismo
  recuadro, se mueve el foco al marco y, en el caso de un video, se pide al reproductor que empiece. El botón es un enlace a la dirección
  original, así que el contenido se puede abrir igualmente sin JavaScript.
- Sin fachada, el marco se escribe desde el principio con `loading="lazy"`.
- `poster`: la dirección de una imagen. Sin ella, la fachada es un panel neutro. `youtubePoster` muestra en su lugar la imagen propia del video de
  YouTube (`i.ytimg.com`, una imagen normal sin scripts ni cookies, pero que sigue siendo una petición a Google).
  En Blade, el valor predeterminado publicado es distinto: la imagen se muestra salvo que la página la desactive, con `:youtube-poster="false"` en
  la etiqueta, o para todos los embed del sitio con el ajuste `ispa-element.embed.youtube_poster` = `false`
  (`config/ispa-element.php`). El atributo de una etiqueta tiene prioridad sobre el ajuste. En Vue, la imagen está desactivada salvo que la página
  defina `youtubePoster`, y Vue no tiene ningún ajuste para todo el sitio.
- El botón muestra un icono de reproducción para un video y un icono de apertura para cualquier otra página.
- El marco siempre tiene `title`, `allowfullscreen` y `referrerpolicy="strict-origin-when-cross-origin"`.
- Un mapa muestra un enlace, `ispa.embed.open-map`, debajo del recuadro cuando su dirección tiene un parámetro `q`.

## Capa expresiva

El icono de reproducción crece un poco mientras el puntero está sobre la fachada. Con movimiento reducido no se mueve.
