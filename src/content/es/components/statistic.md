---
summary: "Un número con un título, formateado según la configuración regional, con un prefijo y un sufijo opcionales."
reduced:
  - "Muestra al instante el valor final"
---
# Statistic

Para una cifra de un panel de control con una tendencia, un medidor o un enlace, usa `i-stat-tile`.

- Un `value` numérico se formatea con la configuración regional del plugin; `precision` fija el número de decimales. Un valor que
  no es un número se muestra tal cual.
- Cuando el valor cambia, cuenta hasta el nuevo valor (`i-count`), nunca en el primer renderizado y tampoco con movimiento
  reducido.
- `prefix` y `suffix` son textos junto al valor; cada uno tiene un slot para un icono o marcado.
- `valueStyle` es un objeto de estilo para el valor.

## Capa expresiva

Bajo `data-motion="expressive"`, el número espera en cero y cuenta hacia arriba una sola vez, durante 600ms, cuando aparece a la vista por primera vez al desplazarse (IntersectionObserver). No vuelve a contar en las apariciones posteriores, y nunca lo hace con movimiento reducido o sin ese atributo. Mientras cuenta, las cifras en pantalla están ocultas para las tecnologías de asistencia y el valor final se lee desde una copia oculta visualmente.
