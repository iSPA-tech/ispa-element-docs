---
summary: "Un botón que queda pulsado o no, como un \"me gusta\" o un guardado, con un icono que se rellena al pulsarlo, un contador opcional y un estado de carga para un guardado en curso."
keyboard:
  - "Alterna el estado"
reduced:
  - "Sin cambio de escala"
  - "Sin estallido de puntos"
---
# Toggle button

Para un "me gusta", un guardado o un favorito: una pulsación lo activa y la siguiente lo desactiva.

- `label` es el nombre del botón y nunca cambia ("Like", "Save"). El estado lo transmite `aria-pressed`, no
  un nombre nuevo, así que un lector de pantalla dice "Like, toggle button, pressed".
- `icon` es `heart` (por defecto), `bookmark` o `star`. Desactivado, es un contorno; pulsado, está relleno y toma el color
  de la acción (rojo para el corazón, el color de marca para los demás).
- `count` se muestra después de la etiqueta con `tabular-nums` y sitio para tres dígitos, de modo que el ancho no salta cuando
  cambia de 99 a 100. La página es la dueña del contador: cámbialo en el mismo paso que `pressed`. Con `null` no hay contador.
- Una pulsación cambia el estado al instante. Vue emite `update:pressed` (usa `v-model:pressed`) y `change` con el nuevo valor;
  Blade lanza `ispa-toggle-button-change` con `detail: { pressed }`. La página se encarga del guardado y de cualquier reversión: cuando el
  servidor lo rechace, restaura `pressed` y `count`.
- Mientras `loading` está activo, las pulsaciones se ignoran: no se emite ningún `click` y la pulsación no envía ningún formulario. El botón tiene
  `aria-busy="true"` y `aria-disabled="true"`. Conserva el foco, porque no está deshabilitado.
- Blade: la página puede establecer el estado de un botón con el evento `ispa-toggle-button-set` sobre él, con
  `detail: { pressed?, count?, loading? }`.

## Capa expresiva

Bajo `data-motion="expressive"`, pulsar el botón escala el icono de 1 a 1.25 y de vuelta durante 300ms y lanza seis
puntos pequeños hacia fuera desde él durante 400ms. Al desactivarlo no hay estallido, y con movimiento reducido tampoco.
