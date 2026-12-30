---
summary: "Una sola banda con borde de stat tiles separadas por líneas finas, para páginas de resumen."
---
# Stat strip

Una cuadrícula de celdas `i-stat-tile` en un único contenedor. Cada celda dibuja su borde derecho e inferior; la tira recorta los
exteriores. Las tiles del interior prescinden de su propio borde y radio.

## Columnas

`cols` es el número máximo de columnas en el punto de ruptura más ancho. Con menos tiles hay tantas columnas como tiles (dos como
mínimo), de modo que no se ve ninguna celda vacía.
Un valor desconocido se comporta como 6.

| `cols` | Teléfono | Desde `sm` | Desde `lg` | Desde `xl` |
|---|---|---|---|---|
| 2 | 2 | 2 | 2 | 2 |
| 3 | 1 | 3 | 3 | 3 |
| 4 | 2 | 2 | 4 | 4 |
| 5 | 2 | 3 | 3 | 5 |
| 6 | 2 | 3 | 3 | 6 |

En el diseño de dos columnas del teléfono, una última tile impar ocupa las dos columnas.

Los ejemplos están junto a la stat tile: `stat-tile/strip`.
