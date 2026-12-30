---
title: Primeros pasos con Mendix
description: Añade los widgets de iSPA Element a una aplicación Mendix a partir de sus archivos .mpk y define sus colores en Studio Pro.
---

Para Mendix, iSPA Element es un conjunto de {% component-count platform="mendix" /%} widgets web enchufables (pluggable), con un archivo `.mpk` para cada uno. Cada widget trae sus propios estilos, así que la aplicación no necesita ningún módulo de tema ni Tailwind CSS. Los widgets son para aplicaciones web, no para aplicaciones móviles nativas.

## Instalación

1. Descarga `ispa-element-mendix-widgets-<version>.zip` desde las [versiones publicadas](https://github.com/iSPA-tech/element-mendix-widget/releases) y descomprímelo, o toma solo los archivos `.mpk` que necesites.
2. Copia los archivos `.mpk` en la carpeta `widgets` de tu aplicación Mendix.
3. En Studio Pro, elige **App > Synchronize App Directory**.
4. Busca los widgets en la caja de herramientas, bajo **iSPA Element**.

Los widgets no están en el Mendix Marketplace. Se han probado en Studio Pro 11.11 y están construidos con las herramientas para widgets de Mendix 11.16.

{% callout title="Dentro de un contenedor de datos" %}
Coloca cada widget dentro de un contenedor de datos, como una data view. Studio Pro muestra un error si un widget está fuera de uno.
{% /callout %}

## Actualización

Copia el nuevo archivo `.mpk` sobre el anterior y vuelve a sincronizar el directorio de la aplicación. Después haz clic derecho en el widget en Studio Pro y elige **Update all widgets**. Hasta que lo hagas, las páginas conservan las propiedades de la versión anterior.

## Colores de la aplicación

Los widgets leen sus colores de variables CSS. Defínelas en los estilos de tu aplicación y todos los widgets las seguirán:

```css
:root {
  --color-primary: #c2410c;
  --color-primary-soft: #ffe4b5;
  --color-primary-ink: #7c2d12;
}
```

Un widget se muestra oscuro dentro de un elemento con la clase `dark`, normalmente `<html>`. Un color definido en `:root` también se aplica ahí, así que define además su valor oscuro en `.dark`. [Temas](/guides/theming) enumera los nombres.

## Color de un solo widget

Badge, Tag y Alert ofrecen tres formas:

| Color | Cuándo |
| --- | --- |
| Un nombre, como **Success** | El color es siempre el mismo |
| **By expression** | El color depende de los datos. La expresión devuelve uno de los nombres en minúsculas, por ejemplo `if $currentObject/Paid then 'success' else 'warning'`. Un nombre que el widget no conoce se muestra como `'default'`. |
| **Own class** | Tienes una clase con los colores en tu tema. Escribe su nombre sin el punto. |

```css
.badge-gold {
  background: #fef3c7;
  color: #92400e;
  border-color: #f59e0b;
}
```

Otros widgets con color, como Progress y Switch, tienen su propia lista.

Una propiedad solo aparece en el cuadro de diálogo cuando tiene efecto. **Class name**, por ejemplo, aparece después de elegir **Own class**.

## Propiedades de un widget

El [readme de los widgets](https://github.com/iSPA-tech/element-mendix-widget#readme) enumera cada widget con sus propiedades. Las [páginas de componentes](/components) muestran el aspecto de cada componente y qué teclas admite. Sus props son las de los paquetes de código, así que consulta en el readme los nombres que se usan en Studio Pro.
