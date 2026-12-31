---
summary: "Un campo de un i-form: la etiqueta, el control, su mensaje de validación y una línea adicional."
keyboard:
  - "Al hacer clic en la etiqueta, el control recibe el foco"
---
# Form item

Va dentro de un `i-form`. Este elemento de formulario lee su valor en `name` dentro del modelo del formulario, toma del formulario las reglas de ese nombre
salvo que tenga sus propias `rules`, y asigna al control del interior un id (`form_item_<name>`, o
`<form name>_<name>`) al que apunta su etiqueta.

Cuando dos formularios de una página tienen un campo con el mismo nombre y ninguno de los formularios tiene `name`, el primer elemento conserva el id simple
y el siguiente recibe un sufijo propio, de modo que una etiqueta nunca apunta al otro formulario. Asigna un `name` a cada formulario cuando una
página o una prueba seleccione un campo por su id.

```vue
<i-form-item label="Email" name="email" :rules="[{ required: true }, { type: 'email', message: 'Not an email' }]" extra="We never share it.">
  <i-input v-model="form.email" />
</i-form-item>
```

Los campos de iSPA Element que están dentro informan al elemento de formulario de los cambios y de la pérdida del foco, este ejecuta sus reglas `change` y `blur`, y ellos muestran el
estado del elemento (borde rojo para `error`, `aria-invalid`). Un switch, un slider, un rate, un chip group y un upload también informan: de un cambio
cuando cambia el valor, y de un blur cuando el foco sale del control completo. Un switch no informa del valor que normaliza al montarse.

En React no hay un componente de formulario: el hook [`useIspaForm`](form.md#react) comprueba los valores con las mismas reglas y da al elemento su etiqueta, su asterisco y su mensaje. Una página que comprueba sus valores por sí misma pasa el mensaje como `error`.

## Nombre y mensaje del control

- La etiqueta y el mensaje tienen cada uno un id. Mientras se muestra un mensaje, el control apunta a él con `aria-describedby`, después del
  `aria-describedby` propio de la página y de la línea de ayuda del propio control. La línea `extra` se describe de la misma manera.
- En Vue y React, un elemento obligatorio establece `aria-required="true"` en el control, cuando el rol del control lo permite. Un
  radio group y un segmented control (`radiogroup`) lo llevan en su raíz. Un checkbox group y un chip group no lo llevan
  en ningún sitio: ARIA no permite `aria-required` en `group`, y en una casilla indicaría que esa casilla en concreto debe marcarse. Por eso,
  las tecnologías de asistencia no reciben el aviso de que un grupo así es obligatorio (el asterisco está oculto para ellas); una página que necesite decirlo
  lo escribe en el texto del nombre del grupo.
- En Blade, Svelte y Astro, el elemento solo dibuja el asterisco: el control toma `required` de la página.
- Un control de texto toma su nombre del `for` de la etiqueta. Un control al que un `<label>` no puede dar nombre toma la etiqueta con
  `aria-labelledby`: radio group, checkbox group, slider, rate, un checkbox con el slot vacío, un switch sin `title`, la zona
  para soltar archivos de un upload (la etiqueta y después el texto de la zona) y la raíz de un upload con botón (`role="group"`). Un
  `aria-label` o `aria-labelledby` de la página tiene prioridad. Un chip group siempre toma el nombre de su propia leyenda.
- Fuera de un `i-form`, un elemento de formulario de Vue también vincula su etiqueta con su control. Un único control de iSPA Element en su interior recibe un id generado, también cuando está en un
  componente de la página, o conserva el `id` que tenga; la etiqueta apunta a él. Varios controles forman un grupo cuyo nombre es la etiqueta
  (`role="group"`), y cada uno necesita un nombre propio (`aria-label`); la etiqueta no apunta a ninguno de ellos. El servidor escribe el vínculo
  cuando el propio slot muestra un solo control; si está detrás de un componente de la página, el vínculo se crea cuando la página ha arrancado. Un `<input>` nativo
  necesita su propio `id` y `htmlFor`.
- Al hacer clic en la etiqueta, el control recibe el foco, también cuando es un botón.
- `aria-invalid` está en el propio control: en un radio group, en su raíz; en un checkbox group y en chips con `multiple`, en cada casilla.
- En Blade, un elemento no puede indicar su etiqueta a un control ya renderizado. Cuando el slot no tiene ningún campo con id, la etiqueta es un `<span>` y la
  columna del control es `role="group"` con `aria-labelledby`; hacer clic en esa etiqueta no hace nada. Un switch sin nombre propio
  recibe un `<label for>` real. La raíz lleva `data-field` con el nombre en notación de puntos para el resumen de errores.

## Validación

Sin un `validateTrigger`, las reglas se ejecutan al perder el foco, así que no aparece ningún error con la primera letra; una vez que el elemento ha mostrado un
mensaje, también se ejecutan con cada cambio. Un texto de error que cambia se anuncia una vez mediante una región dinámica (live region) de tipo polite.

En Vue, un mensaje nunca aparta un botón de debajo del puntero. Salir de un campo forma parte de la pulsación sobre lo siguiente, así que un mensaje que apareciera al instante
empujaría hacia abajo el botón que está bajo el formulario antes de soltar, y el clic se perdería. Las reglas se ejecutan al perder el foco; lo que dibujan el elemento y el resumen de errores cambia cuando
la pulsación ha terminado, después de su clic. Con una pulsación que termina en otro sitio no se hace nada, y el mensaje aparece entonces también. Cuando no se está pulsando nada, como con el
teclado o con una comprobación que responde más tarde, aparece al instante. `errors`, `validate()` y un envío no esperan. En los demás adaptadores, la página define el mensaje:
si lo define al perder el foco, tiene que dejarle espacio, o definirlo al producirse `change`.

## Opciones

- `required` muestra el asterisco; con un `name` y sin ninguna regla de obligatoriedad, añade una.
- `help` sustituye los mensajes; `validateStatus` sustituye el estado que dan las reglas.
- `noStyle` renderiza solo el control: sin etiqueta, sin mensaje y sin margen. Sus reglas se siguen ejecutando.
- `labelCol` y `wrapperCol` (`{ span, offset }` sobre 24) se aplican en la disposición horizontal; los del formulario son los
  valores predeterminados.

## Disposición

El aspecto: una etiqueta de 14px con un `*` rojo delante y dos puntos detrás en las
disposiciones horizontal e inline; la fila del control mide al menos 32px; el mensaje es de 12px/16px en una línea de 24px que
ocupa el lugar del margen inferior de 24px del elemento, de modo que los campos de abajo no se mueven; la línea adicional es de 12px en gris. Un
elemento horizontal se apila por debajo de 640px.
