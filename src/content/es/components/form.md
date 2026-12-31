---
summary: "Un formulario que valida sus campos i-form-item según reglas, con disposiciones horizontal, vertical y en línea y métodos de validación."
keyboard:
  - "En un campo de texto, envía el formulario (envío nativo del formulario)"
  - "Un envío fallido mueve el foco al primer campo con error, o al encabezado del resumen de errores cuando errorSummary está activado"
  - "Un enlace del resumen de errores mueve el foco a su campo, después de abrir la sección o la pestaña que lo contiene"
---
# Form

```vue
<i-form ref="formRef" :model="form" :rules="rules" layout="vertical" @finish="save">
  <i-form-item label="Title" name="title"><i-input v-model="form.title" /></i-form-item>
  <i-form-item label="City" :name="['address', 'city']" :rules="[{ required: true }]"><i-input v-model="form.address.city" /></i-form-item>
  <i-button native-type="submit" variant="primary">Save</i-button>
</i-form>
```

## Métodos

A través de una referencia de plantilla (template ref):

- `validate(names?)` y `validateFields(names?)` ejecutan las reglas de los campos indicados, o de todos los campos. Se resuelven
  con los valores de esos campos (`{ title, address: { city } }`) y se rechazan con
  `{ values, errorFields: [{ name, errors, warnings }], outOfDate }`. `outOfDate` es true cuando una validación más reciente
  empezó antes de que esta terminara. En Vue también es true cuando se restableció uno de los campos, o se eliminó el formulario, antes de que las reglas
  respondieran, y cuando el formulario detuvo un ciclo (consulta Envío); en ese caso, la llamada se responde de inmediato. El código que sigue a `await validate()` no se ejecuta entonces, así que captura el rechazo y no muestres ningún mensaje de tipo "revisa el
  formulario" para uno con `outOfDate: true`.
  Limitación conocida en Vue: una llamada se resuelve con los valores que tiene el modelo en el momento de resolverse. Un valor escrito durante la
  comprobación, por una persona o por código, está entre ellos y no se ha comprobado. `finish` no tiene valores así, de modo que guarda los de `finish`.
  En Vue, un selector de fecha u hora con [un texto que no ha aceptado](date-picker.md#texto-no-aceptado) hace que se rechace, porque el modelo sigue teniendo el valor anterior. A un selector que está en un elemento sin
  nombre, o fuera de cualquier elemento, solo lo consulta una llamada sin `names`, y su entrada en `errorFields` tiene el nombre `[]`. A un selector que `v-if` ha quitado no se le consulta: llama a `validate()` antes de que un asistente cambie de paso.
  En Vue, una llamada lee primero el texto de un campo de fecha u hora, también el del que tiene el foco. Deja el texto de un campo numérico o de color que tiene el foco tal como está escrito, y un tag que se está escribiendo en un select, porque viene la siguiente tecla. Cuando ese texto representa un valor distinto del que hay en el modelo (un número fuera de sus límites, un texto que no es un número, un tag que no se ha introducido), la llamada se rechaza con una entrada para el campo en `errorFields` y `outOfDate: false`, así que una página que guarda después de `await validate()` no puede guardar el valor anterior. El propio campo no muestra ningún error, porque una página puede llamar a esto con cada tecla: muestra el mensaje de la entrada, o deja que un botón de guardar envíe el formulario, que lee primero el texto.
- `resetFields(names?)` devuelve cada campo al valor que tenía cuando se montó y borra su mensaje.
- `clearValidate(names?)` borra los mensajes, en Vue también los de `setFieldErrors`.
- `scrollToField(name)` desplaza la vista hasta el campo.
- `getFieldsValue(names?)`.
- `setFieldErrors(errors, values?)` y `getFieldErrors(names?)`, solo en Vue: consulta Errores de un servidor.

Un nombre es una cadena o una ruta (`['address', 'city']`); una lista de nombres es un array de ellos.

## Envío

El formulario gestiona su `submit` nativo: emite `submit(event)`, valida todos los campos y después emite `finish(values)`
o `finishFailed(info)` y mueve el foco al primer campo con error (en Vue, al primero, en el orden de la página, que pueda recibirlo). Cuando
todos ellos están en un panel `collapse` cerrado o en una pestaña inactiva, se muestra el primero, a la manera de los enlaces del resumen de errores, y recibe el foco. El panel o
la pestaña genera para ello su propio evento de cambio, como si la persona lo hubiera abierto. Cuando la página rechaza ese cambio, el formulario sigue con el siguiente campo con
error; cuando la página abre el panel más tarde, es ella la que mueve el foco. El foco va al control que tiene el id del campo; si no,
al primer campo de texto, casilla o slider del elemento; y si no, a su primer botón: un switch y el botón de un upload reciben el foco
igual que un input.

En Vue, un envío se responde una sola vez, cuando ha respondido la comprobación más reciente de cada campo. No emite nada cuando antes lo ha terminado un envío más reciente,
`resetFields()` o la eliminación del formulario.

Qué ocurre cuando algo se solapa con un envío que está esperando:

- Un `validate()` de todos los campos sustituye las comprobaciones del envío. Un `validate(names)` sustituye las de sus campos; cuando uno de ellos tiene un
  valor nuevo, el envío vuelve a comprobar todos los campos. Quien hace la llamada solo recibe información de los campos que ha indicado. Un blur o un change no sustituyen nada.
- Un envío más reciente sustituye al que está esperando. `resetFields()`, aunque sea de algunos campos o se llame en el manejador de `submit`, y la eliminación del formulario
  lo terminan. Un envío sustituido o terminado no emite nada, y ningún campo se queda en estado de validación. Por lo tanto, una página que activa un estado de carga en `submit` y
  lo desactiva en `finish` y `finishFailed` tiene que desactivarlo ella misma cuando restablece el formulario. Un `validate()` de la página
  que todavía se esté ejecutando cuando un envío más reciente sustituye al anterior responde a quien lo llamó como de costumbre, pero puede que los campos no muestren lo que encuentre.

`finish`, y un `finishFailed` con campos rechazados, llevan valores que todas las reglas han juzgado juntos. Una ronda anota los valores de todos los campos del formulario
y pone en marcha sus reglas. Cuando todas han respondido, si un valor fue distinto del anotado en algún momento intermedio, puede que una regla lo haya leído junto a
otros más antiguos, así que el formulario no emite nada todavía y empieza una ronda nueva con los valores actuales. Esto ocurre también cuando el valor ha vuelto a ser el de antes, y lo haya
escrito quien lo haya escrito: la persona que sigue escribiendo, la página, un manejador de `submit` asíncrono, una regla que escribe en otro campo o una regla que corrige el suyo
(`model.name = value.trim()`). Lo que nota quien usa el componente:

- Todas las reglas del formulario pueden ejecutarse dos veces o más en un mismo envío, también una que consulta a un servidor, y el evento llega después de la última ronda.
- Una ronda nueva toma los campos que el formulario tiene en ese momento. Un campo que ha aparecido durante un envío, que tiene otro nombre o que ha pasado a ser
  obligatorio también provoca una ronda nueva. Un campo que ha desaparecido se deja fuera: el envío no espera a sus reglas, y lo que estas hayan rechazado no cuenta.
  `finish` tiene todos los campos del formulario y ningún otro.
- Las dos primeras rondas adicionales empiezan de inmediato. A partir de la tercera, el formulario espera primero a que los valores se estabilicen: 300 ms, o tanto tiempo como hayan
  tardado las reglas (10 segundos como máximo), y más cuando eso no ha bastado. Así, una persona que sigue escribiendo después del envío, incluso con pausas, provoca unas pocas rondas
  y no una por cada tecla. Un valor que cambia mientras el formulario espera no lo ha escrito una regla, y las rondas que provoca no cuentan para el límite.
- Un envío siempre termina cuando sus reglas responden. Repite sus reglas en 10 rondas más como máximo, sin contar las debidas a la escritura, y espera en total 60 segundos a que los valores
  se estabilicen; el tiempo que tarden las reglas se suma a eso. Después se rinde y emite `finishFailed` con `outOfDate: true`. Por eso, una regla puede escribir un valor cuando difiere del que hay, pero no un valor nuevo cada
  vez (un contador, el instante actual), ni cambiar un campo durante su comprobación en cada ronda (`status = 'checking'`): mantén un estado así fuera de los campos.
- **La página debe gestionar `outOfDate: true` en `finishFailed`.** Indica que el formulario se ha rendido, no que una regla haya rechazado los valores. `errorFields` es `[]`, o contiene lo que las reglas
  hubieran rechazado hasta entonces. Con `[]`, el formulario no muestra ningún mensaje, el resumen de errores queda vacío y el foco no se mueve, así que sin la página la persona no ve nada. Termina el estado de carga y di, por ejemplo, "The form was changing while it was checked. Please save again."
- Cuando un valor no se puede leer o comparar, porque un getter o un `format()` que contiene lanza una excepción, o porque un getter crea objetos nuevos sin fin, el envío termina de la misma forma, y la consola indica el error.
- Deja también fuera de los campos el progreso de una subida: un envío espera a que los valores de sus campos se estabilicen. Lo que solo está en el modelo no se sigue.

Qué cuenta como un cambio:

- El texto, los números, las listas, los objetos simples, las fechas, un `Map`, un `Set` y los objetos sin prototipo se comparan por su contenido, en toda su profundidad.
- Un valor de una biblioteca de fechas (un objeto con `isSame()` y con un instante de tiempo o un `format()`, como los de `dayjs` y `moment`) se compara por su instante (fecha y hora) y por lo que devuelve `format()`.
  Un objeto con un `isSame()` cuyo `format()` lanza una excepción cuando se llama sin argumentos no se puede comparar, así que un formulario con uno en un campo no se puede enviar.
- Una instancia de otra clase se compara por su clase y sus propios campos, excepto los `#fields` privados, cuando el modelo es reactivo. Dos instancias
  sin campos son distintas.
- Una instancia que Vue no hace reactiva (un `File`, una marcada con `markRaw`, cualquier instancia en un modelo que no es reactivo) es la misma mientras
  sea el mismo objeto. Lo que cambie dentro de ella no se ve, y se entrega tal como está.
- Un valor que se cambia y se restaura antes de que pueda ejecutarse otro código no es un cambio.
- Una parte de un valor que es distinta en cada lectura (un getter que devuelve `Math.random()`) no es un cambio. Las partes que la acompañan sí se comparan.

Lo que el formulario no puede ver:

- Un valor que una regla lee pero que no es un campo del formulario, como `model.limit` sin un elemento de formulario. Cuando cambia durante un envío, la regla no
  vuelve a ejecutarse. Dale un elemento de formulario, con `noStyle` si no tiene control, o vuelve a validar.
- En un modelo que no es reactivo, y en una fecha que se modifica en el propio objeto (`date.setTime()`), un valor que ya ha vuelto a ser el de antes cuando todas las reglas han respondido.
- Un valor que un fragmento de código cambia y otro restaura, cuando ambos, y una regla que lo lee entre los dos, esperan el mismo objeto promesa (por
  ejemplo, una petición en caché): continúan directamente uno detrás de otro. Para el formulario, esto es lo mismo que un valor que un fragmento de código cambia y restaura de inmediato.
  Las reglas que tienen cada una su propio `await` sí se distinguen, hasta un máximo de diez esperas seguidas desde que empieza la regla.
- Las reglas que cambian durante un envío. Solo provoca una ronda nueva un campo que pasa a ser obligatorio o deja de serlo, o que recibe sus primeras reglas o pierde todas. Cuando
  cambia un `min` o un `validator`, el envío responde con lo que dijeron las reglas que se ejecutaron.
- Lo que devuelve un getter cuando es un valor distinto en cada lectura, también cuando una regla lo lee.

Una regla siempre debe responder, y una página no debe llamar a `validate()` en un bucle: el envío espera a ambas cosas, sin límite de tiempo. Una regla puede
validar otro campo, cualquier número de campos puede validar el mismo, y una regla puede validar un campo por cada fila de una lista. Solo no tiene fin una validación que vuelve a un campo por causa de ese mismo campo,
una y otra vez. Todo lo que provoca un envío o un `validate()` hasta que ya no queda ninguna comprobación en espera es un ciclo, y el formulario detiene un ciclo:

- después de que un campo se haya validado 1000 veces sin que cambie ningún valor, o 100 veces cuando las llamadas se desencadenan unas a otras o nombran muchos campos (al menos 20 veces).
  Por cada campo que una llamada deja fuera se permiten hasta diez validaciones más, porque esos campos pueden hacer la llamada sin que la validación vuelva al mismo campo;
- después de 100 llamadas que las reglas hacen de inmediato unas dentro de otras y que vuelven a un mismo campo;
- después de 1000 llamadas a `validate()` en total, o más, según el mismo criterio, cuando nombran pocos campos de un formulario grande; menos cuando una llamada nombra más de 50 campos
  (100 llamadas a partir de 500 campos), que es también el límite para las llamadas que aportan un valor nuevo a un envío en espera; y después de 1000 envíos o restablecimientos mientras esperan comprobaciones anteriores.

El envío emite entonces `finishFailed` con `outOfDate: true`, que un envío solo tiene por un ciclo detenido, por los límites de las rondas y por un valor que no se puede leer (consulta lo anterior); todos los `validate()` que estén esperando se rechazan con
`outOfDate: true`, y ningún campo se queda en estado de validación. Hasta que las comprobaciones de ese ciclo hayan respondido, se vuelva a enviar el formulario o se restablezcan los campos en espera, las llamadas siguientes se
rechazan de la misma manera. Así, una comprobación que nunca responde puede hacer que, después de unas 1000 llamadas más (menos cuando nombran muchos campos), se rechacen las siguientes. Una compilación de desarrollo indica los campos en la consola.

### Lo que el formulario no hace

El formulario gestiona la validación y el envío hasta que este obtiene respuesta. La petición posterior a `finish` pertenece a la página: la envía, muestra que se
está cargando, bloquea otro envío hasta que se conozca el resultado y lo vuelve a intentar. El formulario no sabe nada de esa petición y acepta el siguiente
envío en cualquier momento. Garantizar que una petición que llega dos veces se ejecute una sola vez es tarea del servidor (idempotencia).

## Errores de un servidor

En Vue, `setFieldErrors(errors, values?)` coloca en sus campos errores que ninguna regla ha detectado. El formulario no sabe nada de peticiones: la página envía los
valores y le entrega lo que dice la respuesta. Con un 422 de Laravel:

```vue
<script setup lang="ts">
const formRef = ref<InstanceType<typeof IForm>>()
const notice = ref('')

async function save(values: Record<string, unknown>) {
  notice.value = ''
  const answer = await fetch('/books', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(values) })
  if (answer.ok) return
  if (answer.status !== 422) return void (notice.value = 'The book was not saved. Please try again.')
  // { message: '…', errors: { title: ['Already taken'], 'address.city': ['Unknown city'], 'rows.0.price': ['Too low'] } }
  const { errors } = await answer.json()
  // A form in a dialog that was closed can be gone.
  const result = formRef.value?.setFieldErrors(errors, values)
  // What no field shows must be told in another way, or the person sees nothing.
  const elsewhere = Object.values(result?.unknown ?? {}).flat()
  const late = !result || Object.keys(result.stale).length > 0
  notice.value = [...elsewhere, late ? 'The form changed while it was saved, and it was not saved. Please save again.' : ''].join(' ').trim()
}
</script>
```

- `errors` tiene un mensaje o una lista de mensajes para cada nombre. Un nombre anidado se escribe con puntos, como una clave de `rules`. La llamada sustituye lo que una anterior
  asignó a los mismos campos y no modifica los demás campos. Una lista vacía limpia un campo; también lo hace `clearValidate(names?)`, que sin nombres limpia todos.
  `null` o `undefined` (una respuesta sin `errors`) no muestra nada; una compilación de desarrollo lo advierte.
- **Pasa como `values` el objeto que dio `finish`**, ese mismo y no una copia (`{ ...values }`). Así el formulario sabe a qué envío se está respondiendo. Sin `values`, todos los errores se
  consideran referidos a los valores actuales, así que hazlo solo cuando nada pueda cambiar mientras se ejecuta la petición.
- El objeto que da `validate()` no es un objeto de `finish`: con él, como con una copia, **todos los errores vuelven en `stale`**, en cada intento. Un botón OK situado fuera del formulario debe enviar el formulario
  (`formRef.value.$el.requestSubmit()`), y la página debe guardar en `finish`. Una página que aun así guarda después de `await validate()` llama a `clearValidate()` antes de su petición, entrega los errores sin `values` y
  bloquea el formulario hasta que llega la respuesta.
- El resultado contiene lo que no se muestra, con los mensajes. **Muestra las dos partes.** `unknown`: errores cuyo nombre no tiene ningún campo del formulario o, con `values`, no tenía ninguno en el momento del envío; una compilación de desarrollo también los indica en la consola. `stale`: errores que han llegado demasiado tarde (consulta más abajo).
  Un error de una entrada de un campo (`tags.1` para un select de varios valores con el nombre `tags`) también está en `unknown`, así que asígnalo al campo: `{ tags: … }`.
- El error se muestra y se anuncia como el de una regla, con `aria-invalid` y `aria-describedby`, y aparece en el resumen de errores. Los valores se conservan. Un elemento con `help` muestra su propio texto en su lugar, y uno con `noStyle` no tiene sitio para un
  mensaje, igual que con los errores de las reglas; el resumen de errores y `getFieldErrors` sí lo tienen.
- El foco va al primero de estos campos, en el orden de la página, que pueda recibirlo, o al encabezado del resumen de errores. Cuando el formulario está `disabled`, espera hasta que la página lo habilita.
  El foco se queda donde está cuando la persona ha ido a algo fuera del formulario, ha editado un campo desde el envío o está en un campo que se añadió al formulario después del envío.
- Ninguna regla ni ningún envío tiene en cuenta ese error: `validate()` se resuelve aunque siga ahí, y el siguiente envío se realiza también con el mismo valor.
- Mientras un selector del campo conserva un texto que no ha aceptado, el mensaje no se muestra: se refería al valor anterior.
- Cuando una regla rechaza el mismo campo, se muestra su mensaje en su lugar, porque un servidor a menudo repite lo que dicen las reglas. El otro vuelve a mostrarse cuando la regla se cumple y el valor es el mismo.

Cuándo desaparece un error. Se refiere a un valor de un campo:

- cuando ese valor cambia, lo cambie quien lo cambie (restaurar un valor anterior no lo recupera), y cuando el campo se restablece, se limpia o se elimina;
- cuando un envío posterior supera las reglas, antes de `finish`. Un envío que una regla rechaza no consulta a ningún servidor, así que los errores de los demás campos se quedan;
- cuando su elemento recibe otro `name`, como otro idioma de un texto. Solo puede cambiar el índice de una fila;
- en una lista, con su fila. Cuando las filas tienen un `:key` propio, como un id, el error sigue a la fila que se mueve. Con el índice como `:key`, desaparece cuando otra fila ocupa su lugar, también una con el mismo valor, cuando
  las filas son objetos;
- cuando el campo muestra otro registro: el `id` del modelo, o de una fila u otro objeto en el camino hasta el campo, es otro, o la página da al formulario otro objeto `model` que contiene otros valores. Cuando el modelo tiene un `id`
  que se mantiene, un objeto nuevo es el mismo registro. Sin un `id`, una página que crea un objeto de modelo nuevo en cada edición pierde todos estos errores al editar cualquier campo.

Cuándo una respuesta llega demasiado tarde. Con `values`, estos errores vuelven en `stale` y no se muestran:

- los de un campo que desde entonces se ha editado, eliminado o renombrado, o cuya fila o registro es otro según las reglas anteriores. Los demás se muestran, también en una fila que se ha movido;
- todos ellos cuando el formulario se ha vuelto a enviar, también cuando una regla ha rechazado ese envío, o se ha restablecido por completo, o cuando los `values` son los de otro formulario, como uno de un diálogo que se cerró y se volvió a abrir.
  `clearValidate()` borra lo que se muestra y no rechaza una respuesta que todavía esté por llegar.

**Un diálogo de edición que conserva su formulario** (`i-modal` lo hace sin `destroyOnClose`) muestra un registro tras otro en el mismo modelo. La respuesta al primero puede llegar mientras el segundo está abierto. Restablece el formulario antes de escribir
el registro siguiente; así se rechaza esa respuesta, con o sin un `id` en los datos:

```ts
function edit(book: Book) {
  formRef.value?.resetFields() // Not after the next line: it would put back the first values.
  Object.assign(model, book)
  open.value = true
}
```

Lo que el formulario no puede ver:

- Sin un `id` en los datos, y sin ese restablecimiento: que la página ha escrito otro registro en el mismo objeto `model`. Un campo con el mismo valor en ambos conserva su error y acepta uno tardío.
- Sin un `id`, y con el índice como `:key`: que una fila ha sido sustituida por una nueva con el mismo valor en el mismo lugar, en una lista de la misma longitud. Da a las filas un `:key` propio. Un `id` vacío, `0` o compartido por dos filas no cuenta como tal.
- Con el índice como `:key`, en una lista de valores simples (`['a', 'a']`): que un valor igual ha pasado a ocupar el lugar del primero.
- Que la página ha escrito un valor en un modelo que no es reactivo. Una edición en un control sí se ve.
- Que un error depende de dos campos ("el final es anterior al inicio"). Solo desaparece al editar el campo que lo muestra.
- Un campo que todavía no se ha renderizado. Después de añadir una fila, haz `await nextTick()` antes de asignarle errores.

Cuando el propio `id` es un campo del formulario, editarlo cuenta como otro registro: los errores de los demás campos, o de los demás campos de esa fila, desaparecen.

`getFieldErrors(names?)` da lo que los campos muestran en este momento, en el orden de la página: `[{ name, errors, source }]`. `source` es `rule`, o `server` para un error de
`setFieldErrors`. Dentro de un `computed` sigue a los campos, así que una página puede construir su propio resumen. Un campo cuyas reglas se están ejecutando en este momento no tiene ningún error de regla.

## Formas de enviar

Lo que cada forma pregunta antes de enviar el formulario. "Nativo" es `required`, `type`, `min` y similares; "selector" es un selector de fecha u hora que rechazó su texto; "reglas" son las del `IForm` de Vue;
"ocupado" es un botón de envío que está en `loading`; "una vez" es `sendOnce` de Blade.

| Forma | Evento `submit` | Nativo | Selector | Reglas | Ocupado | Una vez | Botón en los datos |
|---|---|---|---|---|---|---|---|
| Clic en un botón de envío, también uno fuera del formulario con `form="<id>"` | sí | se pregunta | se pregunta | se pregunta | detenido | retenido | su `name` y `value` |
| Enter en un campo | sí | se pregunta | se pregunta | se pregunta | detenido, sin evento | retenido | el primer botón de envío del formulario |
| `requestSubmit()` | sí | se pregunta | se pregunta | se pregunta | detenido | retenido | ninguno, o el botón que se le pase |
| `novalidate` en el formulario | sí | **se omite** | se pregunta | se pregunta | detenido | retenido | como arriba |
| Un botón con `formnovalidate` | sí | **se omite** | **se omite** | se pregunta | detenido | retenido | su `name` y `value` |
| `form.submit()` en un script | **no** | **se omite** | **se omite** | **se omite** | **no se detiene** | **ni retenido ni contado** | ninguno |

- `formnovalidate` y `form.submit()` no son lo mismo. El primero es un envío real que omite las comprobaciones del navegador, para "Save as draft": los manejadores se ejecutan, y un formulario no se puede enviar dos veces con él.
  El segundo se salta todos los listeners, así que nada de esta biblioteca ni de la página puede verlo. Usa `requestSubmit()` en un script.
- Una subida sin terminar se comporta como un selector que rechaza: donde eso se omite, el formulario se envía sin el archivo.
- Cuando una comprobación nativa rechaza, el navegador no genera ningún evento `submit`, y tampoco lo hace para un selector sin `novalidate`. Con `novalidate`, y para un selector en un elemento con nombre del `IForm` de Vue, el evento llega y el envío se detiene después. Las reglas de `IForm` se ejecutan después del evento y dan `finishFailed`.
- **El servidor lo vuelve a comprobar todo**, haga lo que haga la página: cada campo, también los que un borrador puede dejar vacíos, y el permiso para hacerlo. Donde un duplicado causa daño, rechaza él mismo la segunda petición
  (un índice único, o una clave que se guarda con la primera petición). Un script, una segunda pestaña y una página sin JavaScript esquivan todo lo anterior.

## Valores que pone el navegador

Un navegador rellena campos sin que se pulse ninguna tecla: un gestor de contraseñas, Atrás y, en Firefox, una recarga. Para el autocompletado envía `input` y `change`, y cada campo toma el valor. Cuando vuelve a abrir una página no envía **ningún** evento, así que
los componentes miran por sí mismos, y lo que se muestra, se envía y se conserva es un solo valor:

- **El control nativo tiene el valor** (HTML, Astro, Svelte, Blade sin `x-model`, React y Vue con solo `defaultValue`): el valor restaurado se queda, y se dibuja para él un contador, una pista o una fila elegida.
- **La página tiene el valor** (`v-model`, `x-model`, `value` en React): el valor de la página se vuelve a escribir en el campo. Para conservar lo que se escribió, la página guarda su propio borrador.
- Un control que envía a través de un input oculto (switch, select, selectores y árbol en Blade) empieza de nuevo con el valor del servidor. Lo mismo pasa con una contraseña: ningún navegador la repone.
- Solo se toca un control que el navegador ha cambiado, y solo en una página que se ha vuelto a abrir. Una página que se abre de la forma habitual se queda como está: un valor cuya opción, nodo o límite llega más tarde, o ya no existe, se queda en el modelo,
  y un campo en el que la persona está escribiendo mientras arrancan los scripts no se reescribe ni se ajusta. Un campo que tiene el foco en ese momento después de Atrás conserva el texto del navegador hasta la siguiente tecla.
- No se genera `input`, `change` ni `submit` por ello, así que un filtro que envía al cambiar no envía después de Atrás. Un error que el servidor escribió junto a un campo se queda hasta el siguiente envío.
- Una página de la caché de avance y retroceso vuelve tal como se dejó, con sus valores y mensajes.
- Vue y un `value` de React no leen lo que hay en un campo antes de que su script haya arrancado: un autocompletado temprano en el HTML de un servidor se pierde. En un formulario de inicio de sesión, da `defaultValue` en React, y deja que el script lo dibuje en Vue.

## Resumen de errores

Con `errorSummary`, un envío fallido coloca un recuadro en la parte superior del formulario. Su encabezado (`ispa.form.error-summary`,
`tabindex="-1"`) recibe el foco, así que un lector de pantalla lo lee primero. Debajo, cada campo con error es un enlace: la etiqueta
de su elemento y después el primer mensaje. Un enlace enfoca el control de su campo. Además, primero muestra el campo: el control
lanza un evento `ispa:reveal` que se propaga hacia arriba (bubbling), un panel `collapse` cerrado y una pestaña inactiva (`tabs`, en Vue y Alpine) que lo contengan
se abren o se seleccionan al recibirlo, y cualquier otro contenedor puede escucharlo. Un campo tiene que estar en la página
para aparecer en la lista, así que un panel que contiene un elemento de formulario necesita `forceRender`, y una pestaña tiene que haberse mostrado una vez.
Un control sin id recibe `<form name, or ispa-form>-<path of the field>` cuando se usa su enlace.

El recuadro sigue a los campos a medida que se corrigen y desaparece cuando no queda ninguno o cuando el formulario se envía correctamente.
Sin esta opción, el foco va al primer campo con error, como antes.

En Blade, `errorSummary` construye el recuadro en el servidor a partir de `$errors`, el error bag de Laravel: un enlace a `#<field name>` por cada
campo de un elemento de formulario dentro del formulario que tenga un mensaje, en el orden de los elementos. `ispaFormSummary` hace que cada enlace apunte
al id de su control, enfoca el encabezado al cargar y, al hacer clic, muestra y enfoca el campo de la misma manera. El control es el
campo visible con ese nombre; si no, la parte enfocable del elemento con `data-field="<field name>"`: un elemento de formulario lo escribe en su raíz
(un switch, un upload), y un select con cuadro de búsqueda, en su input.

## React

React tiene un hook en lugar del componente. Guarda los valores, ejecuta las reglas, mantiene los mensajes en sus campos y envía una sola vez; no
genera ninguna interfaz. La página escribe un `<form>` nativo con sus propios elementos y controles, y entrega las peticiones a la biblioteca que use. Lo que
las secciones anteriores dicen sobre Vue no vale para él; esta sección es todo lo que hay.

```tsx
import { IButton, IFormItem, IInput, ISelect, useIspaForm } from '@ispa-tech/element-react'

function BookForm({ onSaved }: { onSaved: () => void }) {
  const [notice, setNotice] = useState('')
  const form = useIspaForm({
    initial: { title: '', shelf: null as number | null },
    fields: { title: { label: 'Title', rules: [{ required: true }] }, shelf: { label: 'Shelf' } },
    async onSubmit(values, { signal, setErrors }) {
      setNotice('')
      const answer = await fetch('/books', { method: 'POST', body: JSON.stringify(values), signal, headers: { 'Content-Type': 'application/json', Accept: 'application/json' } })
      if (answer.ok) return onSaved()
      if (answer.status !== 422) return setNotice('The book was not saved. Please try again.')
      const { unknown } = setErrors((await answer.json()).errors)
      setNotice(Object.values(unknown).flat().join(' '))
    },
  })
  return (
    <form {...form.props}>
      {notice && <p role="alert">{notice}</p>}
      <IFormItem {...form.item('title')}><IInput {...form.control('title')} /></IFormItem>
      <IFormItem {...form.item('shelf')}><ISelect {...form.control('shelf')} allowClear options={shelves} /></IFormItem>
      <IButton type="submit" variant="primary" loading={form.pending}>Save</IButton>
    </form>
  )
}
```

- `initial`: los primeros valores. Los posteriores no se leen; `reset(values)` pone nuevos valores iniciales, como cuando un diálogo se abre para otro registro.
- `fields`: `label` y `rules` por nombre. Un nombre está tipado: `'address.city'`, `'rows.0.price'`. Una función recibe los valores que se están comprobando, para filas
  y para una regla que compara dos campos. `trigger` de una regla no tiene aquí ningún efecto, y una regla `warningOnly` no muestra nada.
- `check(values)`: da los mensajes por nombre, para una página que tiene una función o un esquema propios. Se ejecuta junto a las reglas y puede ser async.
- `item(name)` va en el `IFormItem` y `control(name)` en el control que está dentro; `checked(name)` es para un `ICheckbox` suelto. Un select que se vacía da
  `null`. Un control `disabled` se comprueba como cualquier otro.
- `set(name, value)` escribe un valor, o recibe una función del anterior. Las filas se añaden, eliminan y mueven escribiendo el array: un mensaje
  se queda con su fila mientras el objeto de la fila sea el mismo. Usa como `key` una clave de la fila, no el índice.
- `values`, `pending`, `validate(names?)` (muestra los mensajes, no mueve el foco y se resuelve con `true` cuando los valores de ese momento han pasado), `reset(values?)`.

Lo que hace:

- El primer envío muestra los mensajes y mueve el foco al primer campo con un error. A partir de entonces, un campo que muestra un mensaje se comprueba con cada
  cambio. Para comprobarlo cuando se sale del campo, llama a `validate([name])` en `onBlur`.
- `onSubmit` recibe valores que se han comprobado tal como están. Lo que cambia durante una comprobación async se vuelve a comprobar, diez veces como máximo; después, `onFailed` recibe
  `outOfDate: true` sin errores, y la página lo dice.
- Mientras se ejecuta `onSubmit`, `pending` es true y otro envío no hace nada. Una petición fallida le toca capturarla a la página; en cualquier caso, el formulario vuelve a estar listo.
  Entretanto se pueden editar los campos. Un diálogo que se cierra después de la respuesta pierde esa edición, así que deshabilítalos en ese caso si importa.
- `setErrors` de un envío muestra lo que rechazó el servidor. Un mensaje sobre un valor que ha cambiado desde entonces es `stale`. Uno sin un `item` en la
  página es `unknown`: muéstralo encima del formulario. El mensaje desaparece cuando cambia su valor.
- `reset()`, y quitar el formulario, dan por terminado un envío en curso: `signal` se aborta, `onSubmit` no se vuelve a llamar y no se muestra ninguna respuesta tardía. Un botón de
  reset del formulario no hace nada mientras hay un envío pendiente.
- Un campo de un panel cerrado de `ICollapse` se abre para recibir el foco cuando el panel tiene `forceRender`; sin él, un panel que nunca se abrió no tiene ningún campo.

El hook no guarda borradores, no avisa de cambios sin guardar y no conserva ningún estado fuera del componente. Para los tipos se necesita TypeScript 5.4 o posterior.

## Blade

Tres props que solo tiene el formulario de Blade. La guía `packages/blade/docs/forms.md` tiene un controlador y una vista.

- `sendOnce` (predeterminado `false`): el primer envío se realiza y los siguientes se detienen hasta que la página se sustituye, vengan por donde vengan (un clic, Enter,
  `requestSubmit()`, un botón con `formnovalidate`); `form.submit()` no genera ningún evento y no se detiene ni se cuenta. No se deshabilita nada, así que el botón pulsado conserva su nombre y su valor. La validación del
  navegador y un envío que un listener impide no retienen el formulario, ni tampoco un botón con `formmethod="dialog"`. Una página recuperada de la caché de avance y retroceso puede volver a enviar,
  y también una de la que la persona al final no salió cuando se le preguntó (`beforeunload`). `1` y `0` significan activado y desactivado. Un número mayor libera el formulario después de esa cantidad de milisegundos, para una respuesta que deja la página donde está; una respuesta en un frame de la página lo libera cuando el frame se ha cargado,
  y una en otra pestaña, después de un segundo. Una página que envía el formulario ella misma lanza `ispa-send-wait` con su promesa como `detail`: el formulario queda retenido hasta que la promesa termina (se resuelve o se rechaza). `ispa-send-again` lo libera de
  inmediato. Mientras está retenido tiene `data-sending`. Necesita el plugin de Alpine y no sustituye una comprobación en el servidor.
- `formKey`: distingue entre sí formularios con los mismos nombres de campo. Un formulario que no es GET la envía como `_ispa_form`; después de una petición rechazada, devuelta con sus datos de entrada, solo el formulario con esa clave
  muestra los errores, el resumen y los datos de entrada anteriores (old input). Un formulario sin clave no muestra entonces ninguno de ellos. Sin ninguna clave en la página, todo sigue como antes.
  Un formulario GET ignora la clave. Los campos tienen que renderizarse dentro de la etiqueta HTML del formulario: los que están en el slot de otro componente que pasa ese slot al formulario no conocen la clave.
- `errorBag`: el nombre del error bag que leen los elementos y el resumen (predeterminado `default`). Por sí solo mantiene separados los errores, no los datos de entrada anteriores.

Una página que envía el formulario con un script coloca los errores de una respuesta 422 en los elementos de formulario con `$ispaErrors(errors, { sent })` del plugin de Alpine: nombres con puntos, una línea de mensaje con
`role="alert"` para cada campo y el foco en el primero. Un mensaje desaparece cuando cambia su campo, con la siguiente llamada y con un reset. Devuelve `{ unknown, stale }`: errores sin elemento de
formulario, y errores sobre un valor distinto del que hay en `sent`, el `FormData` de la petición. Fuera de Alpine es `showFormErrors(form, errors, sent)`.

## Reglas

Las reglas siguen async-validator: `required`, `message`, `type`, `min`, `max`, `len`, `pattern`,
`whitespace`, `enum`, `transform`, `validator(rule, value, callback)`, `warningOnly`
y `trigger` (`change` o `blur`). Una regla sin `trigger` se ejecuta según el `validateTrigger` del formulario; de forma predeterminada,
al perder el foco (blur), y también al cambiar una vez que el elemento muestra un mensaje. `${label}` en un mensaje es la etiqueta del elemento. Una regla required sin mensaje dice
`ispa.form.required` ("Please enter ${label}").

Un `validator` responde de una de tres maneras: llama al callback (sin nada, con una cadena o con un Error), devuelve una promesa (el
motivo de un rechazo es el mensaje) o devuelve un valor de inmediato: `true` pasa; `false`, un Error o una lista de errores fallan. `false`
sin un `message` dice `ispa.form.invalid`. Un validator que no devuelve nada tiene que llamar al callback, o la validación no termina nunca.

En Vue, un validator recibe el valor que hay en el modelo. En un envío, y en un `validate()` mientras hay un envío en espera, cada validator, también uno dentro de `fields` o `defaultField`, recibe su propia copia de una lista, un objeto simple
o una fecha. Lo que cambie en la copia se pierde: no llega ni al modelo, ni a la regla siguiente, ni a `finish`, que tiene el valor del modelo que juzgaron todas las reglas. Para corregir un
valor, escríbelo en el modelo (`model.name = value.trim()`). Un `transform` también recibe una copia y solo cambia lo que juzga su propia regla; dentro de `fields` y `defaultField`
cambia además lo que juzgan las reglas que van detrás de él en la misma lista.
Un `Map`, un `Set` y una instancia de una clase no se copian: un validator que cambie uno cambia el modelo, lo que provoca una ronda nueva, así que vuelve a ejecutarse a causa de su propio cambio.

Las demás reglas integradas también nombran el campo por la etiqueta de su elemento ("Phone must be at least 3 characters"), o por su `name`
si no hay etiqueta. Sus textos son las cadenas `ispa.form.*` de arriba, una para cada regla (`string-min`, `number-range`, `email`), así que una
página las traduce como cualquier otra cadena; `${label}`, `${min}`, `${max}`, `${len}`, `${values}`, `${value}` y `${pattern}` se rellenan.
Fuera de un elemento de formulario, `validateValue` del core toma los textos de `messages` y dice "field" cuando no recibe ninguna etiqueta.

`labelSpacing` establece el espacio bajo las etiquetas de la disposición vertical: `default` 8px, `tight`
4px (el `.cms-form` del panel de administración), `none`. El `labelSpacing` propio de un elemento tiene prioridad.

`disabled` deshabilita todos los controles nativos del interior mediante un `<fieldset>` con `display: contents`; un campo con su propia
caja adopta además el aspecto deshabilitado. Un slider, un rate y la zona para soltar
de un upload no son controles nativos: leen el estado del formulario.

`Form.useForm(model, rules)` se exporta para las páginas que mantienen un objeto de estado fuera de un formulario: `resetFields()` restaura
los valores que tenía el objeto cuando se llamó.
