---
summary: "Una entrada de un menú."
keyboard:
  - "Activa el elemento (el menú se ocupa de las demás teclas)"
---
# Menu item

Define la clave del elemento con `key`. `click` entrega `{ key, keyPath, domEvent }`; el listener del propio elemento se ejecuta antes que el
del menú. Un elemento deshabilitado no produce ningún clic y no cierra un dropdown. En Blade, un elemento puede recibir un `href`; una dirección que
ejecuta código (`javascript:`, `vbscript:`, `data:`) se descarta y el elemento no es un enlace.
