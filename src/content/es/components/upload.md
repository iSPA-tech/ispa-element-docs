---
summary: "Elige archivos con un botón o una zona para soltar, los envía a un servidor mostrando el progreso y los lista con su estado."
keyboard:
  - "En la zona para soltar: abre el diálogo de archivos"
  - "En el botón del slot predeterminado: su propio clic abre el diálogo de archivos"
  - "La zona y después el botón de quitar de cada archivo"
reduced:
  - "Cambia al instante"
  - "Cambia al instante"
---
# Upload

El slot predeterminado es lo que abre el diálogo de archivos: un botón o, con `dragger`, el contenido de la zona para soltar.

## Archivos

- `v-model:fileList` contiene los archivos: `{ uid, name, size, type, status, percent, response, error, originFileObj }`.
  `status` es `uploading`, `done` o `error`; un archivo que `beforeUpload` retuvo no tiene estado.
- `change({ file, fileList })` se emite cuando se añade un archivo, cuando cambia su progreso o su estado y cuando se quita.
  Un archivo que se lee como `error` lleva `response` (la respuesta del servidor, analizada como JSON cuando lo es) y `error`.
- `beforeUpload(file, fileList)` devuelve `false` para conservar el archivo en la lista sin enviarlo (la página lo envía
  por su cuenta), o una promesa de eso. Una promesa que se rechaza descarta el archivo.
- Un `maxCount` de 1 sustituye el archivo de la lista, solo después de que el archivo nuevo se haya aceptado y haya superado `beforeUpload`; un
  número mayor admite archivos hasta que la lista está llena.
- Al soltar se sigue la misma regla que en el diálogo: sin `multiple` (o un `maxCount` mayor que 1) solo se toma el primer archivo.
- `beforeUpload` puede resolver con un Blob para enviarlo en lugar del archivo; se envía con el nombre del archivo elegido.
- `accept` filtra tanto los archivos soltados como los que elige el diálogo. `*` admite cualquier archivo. Los archivos rechazados nunca se listan: una línea debajo
  del control explica el motivo, y `reject(files, reasons)` los entrega a la página, con `type` o `count` para cada uno.
- `data` es un objeto, o una función del archivo que devuelve uno. El archivo se envía como datos de formulario multipart con el nombre `name`,
  con `headers`, y con `withCredentials` para las cookies.
- `remove` se emite antes de que un archivo salga de la lista. Si un archivo todavía se está subiendo, su envío se cancela.

## Sin action en Blade

Los archivos permanecen en el input nativo y se envían con el formulario. El input siempre contiene lo que muestra la lista: un archivo soltado se incorpora a él, un
archivo quitado sale de él, y un archivo que `accept` o `maxCount` dejan fuera no se envía. El diálogo sustituye los archivos del input,
como hace un input de archivo nativo; al soltar se añaden a ellos, o se sustituye el único archivo sin `multiple`.

## Lista

`showUploadList` muestra cada archivo con su nombre, una barra de progreso mientras se sube, una marca de verificación cuando termina, el motivo cuando
falla y un botón para quitarlo. El nombre es un enlace cuando el archivo tiene una `url` que es segura
de abrir (`safeHref`: sin `javascript:`, `vbscript:` ni `data:`). `listType="picture"` añade una miniatura de una imagen, creada a partir del archivo.

## Zona para soltar

Con `dragger`, toda la zona es un solo botón: Enter y Space abren el diálogo de archivos, soltar archivos los añade, y la zona
se resalta mientras hay archivos encima. Con el teclado se puede hacer todo lo que se hace con el puntero.

## Anuncios

Una región dinámica (live region) anuncia cada archivo cuando empieza, en pasos del 25 %, cuando termina y cuando falla, con las palabras de
`strings`. Un fallo se anuncia de inmediato (`role="alert"`) con el motivo. La barra de progreso de cada archivo es un
`progressbar` con su valor.

## Capa expresiva

No tiene ningún efecto expresivo propio.
