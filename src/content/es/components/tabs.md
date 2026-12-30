---
summary: "Cambia entre paneles de contenido que comparten un mismo lugar en la página, con una barra de pestañas en la parte superior."
keyboard:
  - "Mueve el foco a la siguiente pestaña habilitada sin elegirla"
  - "Mueve el foco a la pestaña habilitada anterior sin elegirla"
  - "Mueve el foco a la primera pestaña habilitada"
  - "Mueve el foco a la última pestaña habilitada"
  - "Elige la pestaña que tiene el foco"
  - "Entra en la barra de pestañas por la pestaña elegida y después pasa al botón de pausa (con autoplay) y al panel"
  - "En el botón de pausa: pausa o reanuda la reproducción automática"
reduced:
  - "Cambia al instante"
  - "No se muestra"
---
# Tabs

Coloca en el slot un `i-tab-panel` por cada pestaña. Las pestañas leen sus paneles, así que `v-for` y `v-if` funcionan como en cualquier
elemento. La `key` de un panel es su id: `<i-tab-panel key="profile" tab="Profile">`. Un panel sin `key` recibe su posición como clave.

```vue
<i-tabs v-model="tab" @change="load">
  <i-tab-panel key="profile" tab="Profile">...</i-tab-panel>
  <i-tab-panel key="billing" tab="Billing" disabled>...</i-tab-panel>
</i-tabs>
```

## Valor

`v-model` guarda la `key` del panel elegido, con el tipo que la página le haya dado a la clave. Al elegir una pestaña se emite
`update:modelValue` y después `change`, ambos con la clave. Elegir la pestaña que ya está elegida no emite nada.
Las claves se comparan como texto, así que la clave `1` y el modelo `'1'` coinciden. Sin `v-model`, las pestañas gestionan su propia elección y
empiezan en la primera pestaña habilitada. Una clave que no coincide con ningún panel (el panel se eliminó, o la clave vino de un enlace antiguo) muestra
la primera pestaña habilitada, y no se emite nada. En Blade con `query`, una clave de la dirección que nombra una pestaña deshabilitada se
ignora del mismo modo.

## Paneles

Solo se muestra el panel elegido. Un panel se construye la primera vez que se elige y después se conserva oculto, así que un formulario o un
gráfico que contenga mantiene su estado cuando la persona va a otra pestaña.
`destroyInactiveTabPane` no tenía ningún uso en el panel de administración y no se admite.

## Tamaño y tipo

`size` sigue la escala de los controles: los tamaños son `xs`, `base` y `lg`. `type="card"` dibuja las pestañas como cajas sobre una barra con un fondo teñido. `editable-card` (botones para añadir y quitar)
no se admite.

## Teclado

Las pestañas se activan con Enter o Space y siguen el patrón de la guía de autoría WAI-ARIA: la barra es
una sola parada de tabulación (en la pestaña elegida), las teclas de flecha mueven el foco y dan la vuelta, y Home y End van a los extremos. Las teclas de flecha
solo mueven el foco; Enter o Space eligen (activación manual), así que recorrer la barra no carga todos los paneles
por el camino. Las pestañas deshabilitadas se omiten. Cuando las pestañas no caben, la barra se desplaza en horizontal dentro de sí misma, se difumina en
el lado cortado y pone a la vista la pestaña recién elegida; no hay menú de desbordamiento.

## Nombre

Dale un nombre a la barra con `aria-label` o `aria-labelledby` en la raíz cuando haya más de un conjunto de pestañas en una página.

## Reproducción automática

Con `autoplay`, las pestañas eligen por sí solas la siguiente pestaña habilitada cada `interval` milisegundos (valor predeterminado `6000`)
y pasan de la última a la primera. Hay un botón de pausa al final de la barra de pestañas, y una barra fina bajo la pestaña
elegida se va llenando mientras la pestaña espera su turno. El botón dice "Pause" mientras las pestañas avanzan y "Play" mientras no lo hacen, y
lleva `aria-pressed`. La barra es un temporizador, así que es el único movimiento de este componente que dura más de 300ms.

La reproducción automática se detiene definitivamente con el primer clic o la primera pulsación de tecla en la barra de pestañas; a partir de ahí manda la persona, y solo el
botón vuelve a iniciarla. Espera mientras el puntero está sobre el panel o el foco está dentro de él, y mientras la página está en
segundo plano, y después vuelve a contar desde un `interval` completo. Nunca se inicia con movimiento reducido:
en ese caso no se muestran el botón ni la barra. Cuando el movimiento reducido se activa después de cargar la página, la pestaña elegida
se queda hasta que se desactiva el ajuste. Sin `autoplay`, las pestañas se renderizan exactamente como antes.

## Mostrar un campo

Un evento `ispa:reveal` que se propaga (bubbling) desde dentro de un panel inactivo elige esa pestaña (una pestaña deshabilitada no se elige) y, con la reproducción automática, la detiene definitivamente. El resumen de errores del formulario lo lanza, de modo que un enlace llega hasta un campo de una pestaña que no se está mostrando.

## Capa expresiva

Bajo `data-motion="expressive"` (solo con el tipo line), un indicador de línea se desliza bajo la pestaña elegida (`translate-x-(--x)`, `duration-base`) y sustituye al subrayado propio de la pestaña. La línea tiene el ancho real de la pestaña (`w-(--w)`) y reposa en escala 1, así que coincide con la pestaña con una escala de pantalla fraccionaria (125%, 150%). El indicador solo se renderiza mientras ese atributo está activo y el sistema operativo no pide movimiento reducido. Blade renderiza el indicador oculto en la barra (así que la página no cambia sin ese atributo o sin JavaScript); `ispaTabs` lo muestra en las mismas condiciones y establece `data-sliding` en la barra, lo que quita el subrayado propio de las pestañas.
