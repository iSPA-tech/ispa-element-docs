---
summary: "Enlaces a la App Store y a Google Play para una aplicación móvil, en forma de botones de texto simple que el sitio puede sustituir por sus propias insignias de tienda, con un código QR opcional en pantallas anchas."
keyboard:
  - "Pasa de un enlace a otro"
  - "Abre la página de la tienda"
---
# App download

Para un sitio que tiene una aplicación móvil: un solo lugar con los dos enlaces a las tiendas y un código para escanear desde un equipo de escritorio.

- `ios` es la dirección de la App Store y `android`, la de Google Play. Si una está vacía, no se dibuja.
- `appName` se usa en los nombres accesibles: un enlace se llama "Download on the App Store, Parish Companion". El grupo toma su
  nombre de la cadena `ispa.app-download.label` ("Download {app}"); sin `appName`, lo toma de
  `ispa.app-download.label-default` ("Download the app").
- Los enlaces no llevan ningún material gráfico de Apple ni de Google. Cada uno es un botón con un pequeño glifo decorativo y el texto de la tienda. El sitio puede colocar su propia insignia en el slot `ios` o
  `android`; sustituye al glifo y al texto dentro del mismo enlace, y el texto de la insignia o el `alt` de su imagen da nombre al enlace. En Blade los slots se llaman
  `ios-badge` y `android-badge`, porque allí `ios` y `android` son los atributos de las direcciones.
- Antes de que se ejecute el script, los dos enlaces tienen el mismo aspecto neutro. Una vez que el script ha leído la plataforma del visitante, el enlace de
  esa plataforma adopta el aspecto primary. Solo se intercambian los colores: el orden, el tamaño y la posición no cambian nunca, así que nada
  se mueve. La plataforma se obtiene de la indicación de plataforma del navegador y del user agent; un iPad que presenta un user
  agent de escritorio se reconoce por sus puntos de contacto táctil.
- `qr` es la dirección que se va a codificar. Cuando se establece, a partir del punto de ruptura `md` se muestra un código QR (120px, de `qr-code`) con el texto
  `ispa.app-download.scan`. Por debajo de ese punto, el bloque se oculta solo con CSS, así que un teléfono
  nunca dibuja un código para escanearse a sí mismo.
- `size`: `sm` (enlaces de 44px de alto), `base` (48px, predeterminado) o `lg` (56px). En una pantalla estrecha, los enlaces se apilan.

## Capa expresiva

No hay capa expresiva: el aspecto sobrio es el único.
