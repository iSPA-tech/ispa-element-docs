---
summary: "Un medidor de cuatro segmentos y una lista de comprobación que indican al visitante lo segura que es la contraseña que está escribiendo, sin bloquear nunca el formulario."
reduced:
  - "Aparece al instante"
---
# Password strength

Colócalo debajo de un campo de contraseña. Solo informa: nunca deshabilita el botón ni rechaza un valor, así que el servidor
sigue siendo quien aplica la política de contraseñas.

- `value`: la contraseña que se evalúa (Vue). Como alternativa, la prop `for` indica el id del input; entonces el medidor sigue lo que
  se escribe en él (en Blade esta es la forma de hacerlo, a través de Alpine en `input`). Da un `id` al medidor y haz que el
  `aria-describedby` del input apunte a él.
- `minLength`: el número para la regla de longitud (valor predeterminado: 8).
- `rules`: los ids de las filas que se muestran, entre `length`, `lower`, `upper`, `number` y `symbol` (de forma predeterminada, las cinco). El
  nivel se calcula siempre con las cinco reglas, sean cuales sean las filas que se muestren.
- Nivel: un valor vacío no muestra ningún nivel y deja cuatro segmentos vacíos. En los demás casos, el nivel es el número de reglas cumplidas menos uno,
  de 1 (Weak) a 4 (Strong), y nunca supera Weak mientras no se cumpla la regla de longitud. Los segmentos se rellenan hasta el
  nivel, en color danger, warning, info y success.
- La palabra del nivel está en una región dinámica (live region) de tipo polite y queda vacía mientras el valor está vacío, de modo que un lector de pantalla la anuncia cuando
  cambia el nivel. Cada regla tiene un icono y una palabra oculta visualmente, "met" o "not met"; el color nunca es la única
  señal.
- Las letras se comparan con sus propias formas en mayúscula y en minúscula, así que las letras vietnamitas con diacríticos cuentan como letras. Un
  valor formado solo por espacios nunca cuenta como letra, número ni símbolo.
