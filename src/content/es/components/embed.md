---
summary: "Un video, un mapa o cualquier página en un marco que conserva su espacio. Un video o un mapa muestran primero un botón, y su reproductor o su mapa solo se cargan cuando la persona lo pulsa. Un póster de otro host se carga antes, y en Blade también la imagen de un video de YouTube, desde Google, salvo que la página defina su propio póster o desactive la imagen."
keyboard:
  - "En la fachada: carga el marco y le pasa el foco"
reduced:
  - "Aparece al instante"
---
# Embed

Para un video de YouTube o Vimeo, un mapa de Google o cualquier otra página. Con una fachada, el marco no se crea hasta que la persona
pulsa el botón. Antes de eso, solo el póster puede venir de un tercero: una imagen de otro host que defina la página, o la imagen
de un video de YouTube, que Blade muestra de forma predeterminada. Sin fachada, el marco se comunica con su host sin que la persona pulse nada.

- `src`: la dirección. Una dirección de YouTube en cualquiera de sus formas (`watch?v=`, `youtu.be/`, `/live/`, `/shorts/`, `/embed/`) se convierte en la
  dirección de inserción sin cookies; una dirección de página de Vimeo se convierte en la de su reproductor; una dirección `google.com/maps/embed` se mantiene
  tal cual. Cualquier otra dirección `https:` se mantiene tal cual. Una dirección con cualquier otro esquema, o un texto que no es una dirección,
  no renderiza nada. Blade también rechaza una dirección con un carácter de control, un espacio en el host o una barra invertida antes de la
  query, que PHP interpretaría de forma distinta a un navegador.
- Un `src` que cambia vuelve a la fachada, si la hay: el reproductor o la página de la nueva dirección solo se carga cuando la persona
  lo pide. Todos los marcos de video, de YouTube y de Vimeo, tienen permiso para la reproducción automática.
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
