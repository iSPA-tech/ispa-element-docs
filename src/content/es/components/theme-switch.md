---
summary: "Elige el tema claro, oscuro o el del sistema, recordado en el navegador; o un único botón que alterna entre claro y oscuro."
keyboard:
  - "En segmented: elige el tema siguiente y mueve el foco a él"
  - "En segmented: elige el tema anterior y mueve el foco a él"
  - "En segmented: elige el primer tema"
  - "En segmented: elige el último tema"
  - "En segmented: elige el tema que tiene el foco; en toggle: alterna entre claro y oscuro"
  - "En segmented: entra en el grupo por el tema elegido y después sale de él"
reduced:
  - "Cambia al instante"
  - "El tema cambia al instante"
---
# Theme switch

Para la cabecera o el pie de un sitio público.

- `variant="segmented"` (valor predeterminado): tres botones con icono en un `radiogroup` cuyo nombre es `label` ("Theme"):
  Light, Dark, System (claro, oscuro, sistema). Cada botón tiene su nombre como `aria-label` y `title`.
- `variant="toggle"`: un solo botón, con el nombre `label: Dark`, con `aria-pressed` mientras se muestra el tema oscuro. Una
  pulsación cambia a claro u oscuro, el que no se esté mostrando en ese momento, y la elección queda entonces fija (ya no es
  `system`).
- La elección se guarda en `localStorage['ispa.theme']` como `light`, `dark` o `system` (valor predeterminado). El componente
  pone el tema resultante en `<html data-theme="light|dark">`; los tokens oscuros responden a `data-theme="dark"`.
- Con `system`, la página sigue al sistema operativo mientras está abierta, y cambia cuando este cambia. Eso no es una elección de la persona, así que no se guarda nada.
- Una elección hecha en una pestaña se muestra en las demás pestañas abiertas del sitio, que comparten la elección guardada. `change` se emite solo en la pestaña donde se hizo.
- Solo sigue a otra pestaña una página con un selector de tema, o una que haya llamado a `watchTheme`. `watchTheme` además muestra la elección; la función callback solo recibe el aviso.
- Varios selectores de tema en una misma página (cabecera y pie) se mantienen sincronizados: cada uno sigue a `applyTheme` y `showTheme` (que no guarda)
  a través del evento de ventana `ispa-theme`.
- El evento `change` (Vue) lleva la elección, y lo mismo hace la prop `onChange` en React. Blade lanza `change` en la raíz
  con la elección en `detail`.
- Si el almacenamiento está bloqueado, se ignora: el tema cambia igualmente, pero no se recuerda.

## Primer pintado

El componente solo cambia el tema cuando una persona lo pulsa; una pulsación en la opción que ya está marcada lo aplica cuando
la página todavía no lo tiene. Para aplicar el tema guardado antes del primer pintado, de modo que un visitante que eligió
oscuro no vea un destello claro:

- Blade: pon `<x-ispa::theme-head />` en `<head>`, antes de la hoja de estilos. Imprime un script en línea (de menos de
  400 bytes) que solo establece `data-theme`. Con una Content-Security-Policy, pasa el nonce:
  `<x-ispa::theme-head nonce="{{ $nonce }}" />`.
- Vue: llama a `applyTheme(readTheme())` en el punto de entrada de la aplicación, antes de `mount`. Las dos funciones vienen de `@ispa-tech/element-vue`, desde la versión 2026.12.26.
  En una versión anterior, impórtalas de `@ispa-tech/element-core` y añade ese paquete a tus propias dependencias en la misma versión.
- React: las mismas dos funciones de `@ispa-tech/element-react` en el punto de entrada de la aplicación, antes de `render`. Una página que se genera en un servidor necesita en su lugar un script en
  `<head>`.

## Capa expresiva

Bajo `data-motion="expressive"`, cuando el navegador tiene `document.startViewTransition` y el sistema operativo no pide
movimiento reducido, el nuevo tema crece desde el centro del botón pulsado como un círculo (400ms). Sin ello, el tema cambia
al instante.
