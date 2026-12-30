---
summary: "Pila de paneles cuyas cabeceras abren y cierran su contenido."
keyboard:
  - "Abre o cierra el panel de la cabecera que tiene el foco"
  - "Se desplaza entre las cabeceras y entra en el contenido que esté abierto"
reduced:
  - "Gira al instante"
---
# Collapse

Pon en el slot un `i-collapse-panel` por cada sección. La `key` de un panel es su id.

```vue
<i-collapse v-model="open" accordion>
  <i-collapse-panel key="a" header="Shipping">...</i-collapse-panel>
  <i-collapse-panel key="b" header="Billing">...</i-collapse-panel>
</i-collapse>
```

## Valor

`v-model` contiene las claves de los paneles abiertos como un array. Una cadena o un número se leen como un único panel
abierto. Las claves se comparan como texto, y las claves emitidas son texto.

Con `accordion`, como máximo hay un panel abierto. El valor es entonces una sola clave, o `undefined` cuando todos están
cerrados, y al abrir un panel se cierra el que estaba abierto. También se tiene en cuenta un array que la página modifica sin
reemplazarlo. Al elegir el panel abierto, este se cierra.

Sin `v-model`, el collapse mantiene su propio estado y empieza cerrado. `update:modelValue` y `change` llevan el valor nuevo.
El contenido se construye la primera vez que se abre su panel y después se conserva, oculto, de modo que un formulario que
esté dentro mantiene su estado.

## Apariencia

`bordered` (la opción predeterminada) dibuja una sola caja con contorno y cabeceras con un fondo teñido; sin ella, la caja no
tiene contorno y hay una línea entre los paneles. `ghost` quita la caja, el tinte y las líneas.

## Tamaño

`base` es el tamaño predeterminado. `xs` y `lg` son los otros dos.

## Teclado

La cabecera es un botón: Enter y Space abren y cierran, y Tab pasa por todas las cabeceras. No hay teclas de flecha.

## Mostrar un campo

Un evento `ispa:reveal` que se propaga (bubbling) desde dentro de un panel abre ese panel (con `accordion`, los demás se
cierran). El resumen de errores del formulario lo lanza, de modo que un enlace llega a un campo de un panel cerrado.

## Capa expresiva

Bajo `data-motion="expressive"`, la flecha gira con un efecto de rebote (spring, 240ms) y un panel aparece con un fundido al
abrirse (160ms). La altura del contenido no se anima: solo se anima la opacidad.
