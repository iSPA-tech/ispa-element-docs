---
summary: "Gráfico ApexCharts adaptado al tema para paneles de control (tendencia, barras, anillo y minigráfico) que toma sus colores de los tokens de gráficos."
keyboard:
  - "Enfoca el gráfico y después cada entrada de la leyenda"
  - "Se desplaza entre los puntos de datos"
  - "Activa o desactiva la entrada de la leyenda que tiene el foco; en Retry: emite retry y vuelve a dibujar"
reduced:
  - "Se dibuja en su estado final, sin animación"
---
# Chart

Necesita el paquete `apexcharts` (una dependencia peer opcional). Se carga en el primer uso, así que una aplicación que nunca
muestra un gráfico nunca lo descarga.

## Tipos

- `trend`: área suavizada para un valor a lo largo del tiempo. La leyenda se muestra a partir de dos series.
- `bars`: columnas; `horizontal` las gira para que los nombres largos de categorías sigan siendo legibles.
- `donut`: partes de un todo. `series` es un array plano de números; pon los nombres de las partes en `options.labels`. Debajo se dibuja una leyenda con cada
  nombre y valor; `options.legend.show` desactiva esa leyenda.
- `spark`: una línea de 32px sin ejes, tooltip ni leyenda.

## Colores

Los colores provienen de propiedades personalizadas de CSS en la raíz del documento: de `--color-chart-1` a `--color-chart-5`,
`--color-chart-grid`, `--color-chart-axis`, `--color-surface`, `--color-ink` y los colores de estado.

- `palette="categorical"` (predeterminado): las series ocupan las posiciones de color del gráfico en orden. `firstSlot` rota el orden, de modo que un
  gráfico de una sola serie puede usar otra posición.
- `palette="status"`: solo para series que son realmente estados. `statusKeys` asigna a cada serie uno de estos valores: `success`, `warning`,
  `danger`, `info`.

El gráfico vuelve a leer los colores cuando cambia el atributo `class` o `data-theme` de la raíz, así que un cambio de tema
lo recolorea sin sustituirlo.

## Opciones

`options` se combina sobre las opciones generadas: los objetos simples se combinan en profundidad, y los arrays y demás valores las reemplazan. Los números
del eje de valores y de los tooltips reciben el formato de la configuración regional del plugin (`locale()`).

El eje de valores empieza en 0. Para valores por debajo de cero, define `options.yaxis.min` (un número, o una función que recibe el valor
más bajo); de lo contrario, se cortan.

## Actualizaciones

Un cambio de `series` actualiza el gráfico sin sustituirlo. Un cambio de opciones conserva el gráfico cuando su tipo de ApexCharts es
el mismo y, en caso contrario, lo vuelve a construir.

## Estados

- `loading`: la página todavía está obteniendo los datos. Se muestra un marcador de posición con el texto oculto `ispa.chart.loading`, y la
  raíz tiene `aria-busy`.
- `error` (`true`, o el mensaje que se va a mostrar), o un dibujo que ha fallado: una alerta con un botón Retry, que emite `retry`.
- Sin series, con series sin puntos o con un donut de ceros, se muestra `ispa.chart.empty`.

Un spark no muestra ningún mensaje ni botón en estos estados.

## Accesibilidad

ApexCharts proporciona la accesibilidad de `trend`, `bars` y `donut`: el dibujo puede recibir el foco, tiene una etiqueta
generada ("area chart with 2 data series: …"), permite desplazarse entre los puntos con las teclas de flecha, y las entradas de su leyenda
son botones. Por tanto:

- No pongas `role` ni `aria-label` en el componente: la raíz ocultaría entonces esos controles.
- Para una descripción mejor, pasa `options.chart.accessibility.description`.
- Expresa los datos también en texto (una cifra, una tabla o un resumen).

Un `spark` es decorativo: repite una cifra que la página ya indica. Tiene `aria-hidden`, y ApexCharts no le añade
ningún rol, etiqueta ni parada de tabulación.

## Movimiento reducido

El gráfico se dibuja sin sus animaciones de entrada y de actualización.
