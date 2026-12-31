---
summary: "Un botón que copia en el portapapeles un valor o el texto de otro elemento y después lo indica durante un momento con una marca de verificación y una confirmación hablada."
keyboard:
  - "Copia"
reduced:
  - "Cambia al instante"
---
# Copy button

Para claves de API, enlaces para compartir, comandos de instalación y bloques de código: una pulsación pone el texto en el portapapeles.

- `value`: el texto que se copia. O bien `target`: un selector CSS; se copia el contenido de texto de su primera coincidencia (úsalo para un
  bloque de código que ya está en la página). `value` tiene prioridad cuando se indican los dos.
- La etiqueta visible y el icono cambian a `copiedLabel` ("Copied") y a una marca de verificación durante `timeout` ms (2000 de forma predeterminada), y después
  vuelven a su estado anterior. Una segunda pulsación durante ese tiempo reinicia el temporizador. El cambio se anuncia mediante una región
  `aria-live="polite"`, así que no es solo visual.
- `variant` y `size` (`sm` de forma predeterminada) son los de `button`; la altura también. El slot predeterminado sustituye la etiqueta visible (un botón que solo tenga un icono
  debe pasar igualmente `label`, que se convierte en su nombre accesible).
- Eventos: `copy` con la cadena copiada; `error` cuando el navegador se negó o no había nada que copiar.
- Un texto vacío (sin `value` y con un `target` que no coincide con nada) es un fallo, y el portapapeles se deja como estaba.

El acceso al portapapeles requiere un contexto seguro (HTTPS o localhost). Cuando `navigator.clipboard` no existe o se deniega, el
botón prueba la antigua vía de `execCommand('copy')`. Cuando ambas fallan, el botón muestra `failedLabel` ("Copy failed, select
the text"), su icono se convierte en una cruz roja, también cuando el slot predeterminado sustituye la etiqueta, y, si hay un `target`, selecciona su texto para que el visitante pueda copiarlo a mano. Sin `target`, aparece un campo de solo lectura
con el texto, enfocado y seleccionado, hasta que el visitante sale de él.

## Capa expresiva

Bajo `data-motion="expressive"`, el icono cambia con un pequeño efecto de escala y fundido (150ms).
