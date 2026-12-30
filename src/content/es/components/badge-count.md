---
summary: "Contador o punto en la esquina de un elemento, o un punto de estado con un texto."
---
# Badge count

(`i-badge` es la píldora de estado; este es el número en una esquina.)

- Alrededor de un elemento (slot predeterminado): el contador se sitúa en su esquina superior derecha. `offset` es `[x, y]`
  en píxeles.
- Sin un slot: solo el contador, en línea.
- Un `count` mayor que `overflowCount` se muestra como `99+`. El cero se oculta salvo que `showZero` esté activado.
- `dot` muestra un punto pequeño en lugar del número.
- `status` con `text` es un punto de color y una etiqueta, en línea; en ese caso no se coloca nada en ninguna esquina.
- `numberStyle` es un objeto de estilo para el contador.
- Un `count` en forma de texto que es un número (`"12"`) cuenta como ese número; cualquier otro texto se muestra tal cual.

El contador forma parte del texto de la página, así que un lector de pantalla lo lee después del elemento sobre el que está.
Da al elemento un nombre que haga que el número tenga sentido ("Inbox" y después "12"), o define `label`
("3 unread messages"): entonces se lee en lugar del número o del punto.
