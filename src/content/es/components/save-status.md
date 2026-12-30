---
summary: "Una línea pequeña que indica si un formulario o documento se está guardando, se ha guardado o ha fallado, con un botón para reintentar tras un fallo."
keyboard:
  - "Pulsa el botón Retry"
reduced:
  - "Cambia al instante"
  - "Estático"
---
# Save status

Para un formulario o editor con guardado automático. Se coloca junto al título o a las acciones y siempre ocupa una línea.

- `idle`: no se ve nada, pero el elemento permanece en la página, de modo que su región dinámica (live region) existe antes del primer cambio.
- `saving`: un pequeño icono giratorio y "Saving…".
- `saved`: un icono de marca de verificación y "Saved". Con `savedAt` (una cadena ISO o un Date), el texto visible es "Saved 2 minutes ago"; el tiempo relativo
  se obtiene de `Intl.RelativeTimeFormat` con `locale` (si está vacío, toma la configuración regional de la aplicación; `vi_VN` cuenta como `vi-VN`) y se actualiza una vez por
  minuto mientras se muestra.
- `error`: un icono en el color danger, "Could not save" y un botón de texto Retry. Al pulsarlo se emite `retry`; la vista de
  Blade dispara `ispa-save-status-retry` en la raíz.
- Un elemento con `role="status"` contiene solo el texto de `saved` ("Saved", sin el tiempo relativo) y de `error`. El texto de `saving` es visible, pero está oculto para
  las tecnologías de asistencia (`aria-hidden`), de modo que un lector de pantalla no dice "Saving…" en cada guardado automático.
- La vista de Blade también escucha el evento de ventana `ispa-save-status` con `detail: { id, state, savedAt? }`, para que un script de la
  página pueda controlarlo. La raíz necesita un `id` para ello; un evento para otro `id` se ignora.

## Capa expresiva

El icono solo gira mientras se guarda y permanece quieto con movimiento reducido. Un cambio de estado hace aparecer el icono y el texto con un fundido.
