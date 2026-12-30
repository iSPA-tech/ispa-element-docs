---
summary: "Una barra dividida en partes con etiqueta que muestra cuánto se ha usado de un límite, con una leyenda y un aviso en palabras claras cuando el límite está cerca o se ha alcanzado."
reduced:
  - "Estático"
---
# Usage meter

Para el límite de un plan, como almacenamiento, puestos de usuario o correos mensuales. Una sola pista contiene las partes una al lado de otra (fotos, documentos,
copias de seguridad), la leyenda nombra cada parte con su valor y la fila del título indica cuánto se ha usado.

- `segments`: `[{ label, value, color? }]`, con `color` igual a `primary`, `info`, `success`, `warning`, `danger`,
  `neutral`, `processing` o `error`. Un segmento sin color es primary, también cerca del límite y por encima de él. Un valor que no sea un
  número positivo cuenta como 0.
- `max`: el límite. El ancho de cada segmento corresponde a su proporción de `max`. Cuando las partes suman más que `max`, o `max` es
  0, la barra está llena y los anchos son proporciones del total, así que nunca pasa del 100%.
- `unit`: se escribe después de los números ("12 GB of 50 GB used"). `locale` es la etiqueta BCP 47 para los números; si está vacío, se toma
  la configuración regional de la aplicación.
- `label`: el nombre del medidor, que se muestra a la izquierda de la fila del título.
- El estado se deriva del total: `normal`, `warning` a partir de `warnAt` (una proporción de `max` de 0 a 1, 0.8 de forma predeterminada) y
  `danger` a partir del límite. Warning y danger añaden una línea con un icono y palabras ("Almost at the limit", "Limit
  reached"), de modo que el estado nunca depende solo del color.
- La pista es un medidor (`role="meter"`) cuyo nombre es la etiqueta, con la cantidad usada (como máximo `max`) como valor y el
  texto de uso, más las palabras de estado, como texto del valor. La leyenda queda fuera del medidor para que un lector de pantalla la siga
  leyendo.

## Capa expresiva

Bajo `data-motion="expressive"`, los segmentos crecen desde el borde inicial en 500ms cuando el medidor aparece por primera vez.
