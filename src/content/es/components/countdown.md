---
summary: "El tiempo que queda hasta una fecha, en días, horas, minutos y segundos, actualizado cada segundo, con la fecha escrita debajo para quienes visitan la página sin JavaScript."
reduced:
  - "Cambia al instante"
  - "Cambia al instante"
---
# Countdown

Para una oferta que termina, un evento que empieza o una fecha límite. Una caja por unidad, cada una con un número de dos cifras y el nombre
de la unidad debajo.

- `to` es obligatorio: una cadena ISO 8601 con desplazamiento horario (`2027-03-01T00:00:00+07:00`) o milisegundos desde la época Unix. La vista
  de Blade también admite un `DateTimeInterface`. Un valor que no sea un instante hace que la vista de Blade lance una excepción; el componente de Vue
  avisa en desarrollo y muestra el estado finalizado.
- `units`: qué cajas se muestran; en cualquier orden que se indiquen, siempre se muestran de la mayor a la menor. La unidad más grande
  de la lista absorbe el resto, así que con `['hours', 'minutes']` dos días y tres horas se muestran como 51 horas.
- `label`: el nombre accesible. Si falta, se usa el texto `ispa.countdown.label`.
- `showDate`: una línea atenuada bajo las cajas con la fecha y la hora objetivo, un `<time datetime>` formateado por
  `Intl.DateTimeFormat` en la zona horaria de la persona visitante con `locale` (si está vacío, toma la configuración regional de la aplicación). Sin JavaScript, esta
  línea es todo lo que ve la persona visitante.
- Cada actualización se calcula a partir del reloj, nunca restando un segundo, así que una pestaña que haya quedado en segundo plano durante horas muestra
  el tiempo correcto en cuanto vuelve a estar visible.
- Un objetivo que sea el momento actual, esté en el pasado o no sea válido muestra de inmediato el estado finalizado, nunca un número negativo ni `NaN`: las cajas
  se sustituyen por el texto `ispa.countdown.ended` en el mismo espacio, y `data-state` es `ended`.
- `finish` se emite una sola vez, cuando el tiempo se agota mientras la página está abierta. La vista de Blade dispara `ispa-countdown-finish` en
  la raíz. En Vue, el texto `ispa.countdown.ended` además se anuncia una vez en un status de tipo polite.
- El servidor renderiza `--` en cada caja, así que las cajas ya tienen su tamaño final y nada se mueve cuando el script
  las rellena. Los números usan `tabular-nums`.
- Las cajas están ocultas a las tecnologías de asistencia (`aria-hidden`). Un texto destinado solo a los lectores de pantalla expresa en palabras el tiempo que queda
  ("2 days, 3 hours left") y se actualiza una vez por minuto; no hay región dinámica (live region), porque un anuncio cada
  segundo es ruido. La raíz es un `timer` y no anuncia nada por sí sola.

## Aspecto flip

`look="flip"` dibuja cada unidad como una tarjeta más alta con dos cifras en `tabular-nums` y una línea muy fina en el centro, con
el nombre de la unidad debajo. La tarjeta tiene el mismo ancho y alto antes y después de que se ejecute el script, y en el estado
finalizado. El texto accesible no cambia: las tarjetas tienen `aria-hidden` y el resumen para lectores de pantalla es el mismo.

## Capa expresiva

Bajo `data-motion="expressive"`, un número que cambia entra deslizándose desde abajo con un fundido. En el aspecto flip, solo la
cifra que ha cambiado entra girando, con `rotateX` y una perspectiva, durante 300ms (solo transform y opacity). Con el ajuste
calm y con movimiento reducido, todos los números cambian al instante.

Una cadena es una fecha ISO 8601 o una cadena de dígitos (milisegundos desde la época Unix). Indica siempre en una fecha con hora su desplazamiento horario o `Z`: sin
él, la vista de Blade la lee en la zona horaria de la aplicación y el navegador en la de cada persona visitante, así que pueden no coincidir.
