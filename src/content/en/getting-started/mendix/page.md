---
title: Getting started with Mendix
description: Add the iSPA Element widgets to a Mendix app from their .mpk files, and set their colours in Studio Pro.
---

For Mendix, iSPA Element is a set of {% component-count platform="mendix" /%} pluggable web widgets, one `.mpk` file for each. A widget brings its own styles, so the app needs no theme module and no Tailwind CSS. The widgets are for web apps, not for native mobile apps.

## Install

1. Download `ispa-element-mendix-widgets-<version>.zip` from the [releases](https://github.com/iSPA-tech/element-mendix-widget/releases) and unpack it, or take only the `.mpk` files you need.
2. Copy the `.mpk` files to the `widgets` folder of your Mendix app.
3. In Studio Pro, choose **App > Synchronize App Directory**.
4. Find the widgets in the toolbox under **iSPA Element**.

The widgets are not in the Mendix Marketplace. They were tried in Studio Pro 11.11, and are built with the widget tools of Mendix 11.16.

{% callout title="Inside a data container" %}
Place a widget inside a data container, such as a data view. Studio Pro shows an error for a widget outside of one.
{% /callout %}

## Update

Copy the new `.mpk` file over the old one and synchronize the app directory again. Then right-click the widget in Studio Pro and choose **Update all widgets**. Until you do, the pages keep the properties of the old version.

## Colours of the app

The widgets read their colours from CSS variables. Set them in the styles of your app, and every widget follows:

```css
:root {
  --color-primary: #c2410c;
  --color-primary-soft: #ffe4b5;
  --color-primary-ink: #7c2d12;
}
```

A widget is dark inside an element with the class `dark`, usually `<html>`. A colour set on `:root` applies there too, so set its dark value on `.dark` as well. [Theming](/guides/theming) lists the names.

## Colour of one widget

Badge, Tag and Alert offer three ways:

| Colour | When |
| --- | --- |
| A name, such as **Success** | The colour is always the same |
| **By expression** | The colour depends on the data. The expression gives one of the names in small letters, for example `if $currentObject/Paid then 'success' else 'warning'`. A name that the widget does not know shows as `'default'`. |
| **Own class** | You have a class with the colours in your theme. Enter its name without a dot. |

```css
.badge-gold {
  background: #fef3c7;
  color: #92400e;
  border-color: #f59e0b;
}
```

Other widgets with a colour, such as Progress and Switch, have a list of their own.

A property is in the dialog only when it has an effect. **Class name**, for example, appears after you choose **Own class**.

## Properties of a widget

The [readme of the widgets](https://github.com/iSPA-tech/element-mendix-widget#readme) lists every widget with its properties. The [component pages](/components) show how a component looks and which keys it takes. Their props are those of the code packages, so look up the names for Studio Pro in the readme.
