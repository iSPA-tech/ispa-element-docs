---
summary: "Fila de pasos numerados que muestra hasta dónde ha llegado una persona en un proceso, con los pasos terminados, el actual y los pendientes diferenciados."
---
# Steps

Pasos horizontales, con los datos en `items`: `{ title, subTitle, description, status }`.

- `current` es el paso en el que se está trabajando, contado desde cero. Los pasos anteriores están terminados (una marca de verificación), el actual está
  en `status` (de forma predeterminada, `process`) y los posteriores esperan. El `status` propio de un elemento prevalece sobre esto.
- El paso actual lleva `aria-current="step"`. Un paso terminado o fallido se lo indica a un lector de pantalla, así que el color
  nunca es la única señal.
- `size="small"` es el icono de 24px; `default` es el otro tamaño.
- Cuando los pasos son más estrechos que 28rem (un teléfono, o texto grande), se apilan: cada paso en su propia fila, con su conector
  que baja desde el icono.
- Los pasos no son botones: `onChange` y los pasos en los que se puede hacer clic no se admiten.

## Capa expresiva

No tiene ningún efecto expresivo propio.
