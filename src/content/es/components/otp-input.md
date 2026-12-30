---
summary: "Un único campo para un código de verificación, dibujado como casillas separadas, que admite escribir, pegar y autocompletar."
keyboard:
  - "Escribe el siguiente carácter"
  - "Elimina el último carácter"
  - "Pega un código completo; los espacios y los guiones se descartan"
reduced:
  - "0ms"
---
# OTP input

Un único campo de texto real, dibujado como casillas separadas. Escribir, pegar, autocompletar desde un mensaje de texto, la tecla Backspace y el
lector de pantalla funcionan sobre ese único campo; las casillas son un adorno situado detrás de él.

- `length` es el número de caracteres (6 de forma predeterminada). `kind` puede ser `numeric` (solo dígitos, con el teclado numérico en un teléfono)
  o `alphanumeric` (letras y dígitos, convertidos a mayúsculas).
- Todo lo que llega se limpia: los espacios, los guiones y los caracteres que el campo no acepta se descartan, y el resto se
  recorta a `length`. Así, si se pega "12 34-56" en un campo de 6 dígitos, se obtiene `123456`.
- El campo tiene `autocomplete="one-time-code"`, así que un teléfono ofrece el código que acaba de recibir.
- `complete` se emite una vez cuando el código alcanza `length`, y solo vuelve a emitirse después de que el valor haya cambiado y se haya
  completado de nuevo, ya sea por la persona o por la página: una página que borra el código tras una comprobación fallida vuelve a recibir `complete` por el mismo código.
  En Blade, una página que establece el valor del campo desde su propio script lanza un evento `input` sobre él.
- `masked` muestra un punto en cada casilla; el valor del campo sigue siendo el código real.
- `name` envía el código completo con un formulario; `invalid` marca el campo y sus casillas; `disabled` lo bloquea; `label` da nombre
  al campo para un lector de pantalla (de forma predeterminada, "Verification code").
- La casilla que recibirá el siguiente carácter muestra el contorno de foco. Un clic en cualquier punto de la fila enfoca el campo, con el
  cursor al final.
- Caben seis casillas en 320px: las casillas miden 44px y se reducen a 40px por debajo de 360px.

## Capa expresiva

Bajo `data-motion="expressive"`, el contorno de foco de la casilla activa crece durante 150ms.
