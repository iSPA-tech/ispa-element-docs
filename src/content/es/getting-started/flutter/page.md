---
title: Primeros pasos con Flutter
description: Añade los widgets de Flutter a una aplicación Material, a una aplicación Cupertino o a una que no use ninguno de los dos, y configura su tema, sus textos y sus mensajes.
---

El paquete de Flutter tiene {% component-count platform="flutter" /%} componentes como widgets nativos. Solo usa `package:flutter/widgets.dart`, así que encaja en una aplicación Material, en una aplicación Cupertino y en una que no use ninguno de los dos. Necesita Flutter 3.44 o posterior. El paquete es [`ispa_element` en pub.dev](https://pub.dev/packages/ispa_element), donde la referencia de la API enumera todos los parámetros.

## Instalación

```bash
flutter pub add ispa_element
```

## Usa un componente

Con una sola importación tienes todos los widgets, sin configurar nada:

```dart
import 'package:flutter/widgets.dart';
import 'package:ispa_element/ispa_element.dart';

class Profile extends StatefulWidget {
  const Profile({super.key});

  @override
  State<Profile> createState() => _ProfileState();
}

class _ProfileState extends State<Profile> {
  String _name = '';
  bool _news = true;

  Future<void> _save() async {
    final sure = await IModal.confirm(
      context,
      title: 'Save the profile?',
      content: '$_name ${_news ? 'gets' : 'does not get'} the news.',
      okText: 'Save',
    );
    if (sure) debugPrint('Saved');
  }

  @override
  Widget build(BuildContext context) => Column(
    crossAxisAlignment: CrossAxisAlignment.start,
    spacing: 20,
    children: [
      IFormItem(
        label: 'Name',
        required: true,
        error: _name.isEmpty ? 'Enter a name' : null,
        child: IInput(onChanged: (value) => setState(() => _name = value)),
      ),
      ISwitch(value: _news, onChanged: (value) => setState(() => _news = value), title: 'Send me the news'),
      IButton(
        variant: IButtonVariant.primary,
        onPressed: _name.isEmpty ? null : _save,
        child: const Text('Save'),
      ),
    ],
  );
}
```

- **Valores.** Los controles funcionan como los de Flutter: pasa un `value` y un `onChanged`, y guarda el valor en tu estado. Un campo de texto también admite un `TextEditingController`.
- **Deshabilitado.** Un botón sin `onPressed` y un control sin `onChanged` quedan deshabilitados.
- **Nombres para el lector de pantalla.** Un campo toma la etiqueta del elemento de formulario que lo rodea. Sin un elemento de formulario, dale un `label`. Un botón que solo tiene un icono necesita un `semanticLabel`.

## Envuelve la aplicación con el tema

Los componentes funcionan sin tema. Añade uno para usar tu propio color, otros textos o toasts. Va en el `builder` de `MaterialApp`, `CupertinoApp` o `WidgetsApp`:

```dart
import 'package:flutter/material.dart';
import 'package:ispa_element/ispa_element.dart';

import 'profile.dart';

final _light = IspaThemeData.light(primary: const Color(0xFF7C3AED));
final _dark = IspaThemeData.dark(primary: const Color(0xFFA78BFA));

void main() => runApp(
  MaterialApp(
    theme: ThemeData.light(),
    darkTheme: ThemeData.dark(),
    builder: (context, navigator) => IspaTheme(
      light: _light,
      dark: _dark,
      child: IToaster(insets: const EdgeInsets.only(bottom: 60), child: navigator!),
    ),
    home: const Scaffold(
      body: SafeArea(child: Padding(padding: EdgeInsets.all(16), child: Profile())),
    ),
  ),
);
```

`IToaster` dibuja los mensajes de `IToast`. Sus `insets` dejan libre el espacio de una barra de pestañas, en este caso una de 60.

## Formularios

Con un `validator`, un elemento de formulario es un campo del `Form` que lo rodea, sea cual sea el control que contenga. El mensaje aparece después de `validate()` y desaparece en cuanto el valor es correcto:

```dart
import 'package:flutter/widgets.dart';
import 'package:ispa_element/ispa_element.dart';

const _kinds = [ISelectOption('question', 'Question'), ISelectOption('fault', 'Fault')];

class ContactForm extends StatefulWidget {
  const ContactForm({super.key});

  @override
  State<ContactForm> createState() => _ContactFormState();
}

class _ContactFormState extends State<ContactForm> {
  final _form = GlobalKey<FormState>();
  String? _kind;

  void _send() {
    if (_form.currentState!.validate()) IToast.of(context).success('Sent');
  }

  @override
  Widget build(BuildContext context) => Form(
    key: _form,
    child: Column(
      spacing: 20,
      children: [
        IFormItem(
          label: 'Kind',
          required: true,
          validator: () => _kind == null ? 'Choose a kind' : null,
          child: ISelect(options: _kinds, value: _kind, onChanged: (value) => setState(() => _kind = value)),
        ),
        IButton(block: true, variant: IButtonVariant.primary, onPressed: _send, child: const Text('Send')),
      ],
    ),
  );
}
```

Asigna una `key` a cada elemento de formulario cuando el formulario muestre otros campos después de una elección, como el inicio de sesión y el registro en un mismo formulario. Sin ella, un mensaje puede aparecer debajo de otro campo.

## Diálogos, paneles inferiores y mensajes

```dart
import 'package:flutter/widgets.dart';
import 'package:ispa_element/ispa_element.dart';

Future<void> deleteOrder(BuildContext context, Future<void> Function() remove) async {
  final sure = await IModal.confirm(
    context,
    title: 'Delete this order?',
    content: 'It cannot be brought back.',
    okText: 'Delete',
    danger: true,
    onOk: remove,
  );
  if (sure && context.mounted) IToast.of(context).success('Order deleted');
}

Future<void> showFilters(BuildContext context) =>
    IDrawer.show<void>(context, title: 'Filters', child: const Text('Paid orders only'));
```

El diálogo permanece abierto, con un botón ocupado, hasta que termina el future de `onOk`.

Un diálogo con estado propio es un `IModal` dentro de un widget tuyo. Abre ese widget con `showIspaPanel` y `side: IspaSide.center`, no con `showDialog`.

## Modo oscuro y tus colores

Los componentes siguen la configuración clara u oscura del teléfono. Cuando la aplicación tenga su propio selector, o un solo tema, pasa `brightness` a `IspaTheme`.

A partir de `primary`, el paquete genera el texto sobre el color, el texto en ese color y su relleno suave, cada uno con contraste suficiente en su tema. `IspaThemeData` también tiene `fontFamily`, `radius`, `cardRadius`, los `colors` individuales y `motion`: `IspaMotion.expressive` tiene movimientos más largos y una selección con efecto de rebote. Tus propios widgets pueden leer los mismos valores con `IspaTheme.of(context)`.

## Textos e idioma

Los componentes tienen textos en inglés y en vietnamita. Se muestran en vietnamita cuando la configuración regional de la aplicación es esa, y en inglés en los demás casos. Los números y las fechas siguen la misma configuración regional. Para una configuración regional distinta del inglés, la aplicación necesita `supportedLocales` y los delegados de `flutter_localizations`, como cualquier aplicación Flutter.

Para usar otro idioma, u otras palabras, pasa `t`. Si devuelve null, se conserva el texto del componente. Las claves están en la tabla de la sección Textos de la página de cada componente:

```dart
import 'package:flutter/widgets.dart';
import 'package:ispa_element/ispa_element.dart';

const _texts = {'ispa.modal.close': 'Fermer', 'ispa.datepicker.today': "Aujourd'hui"};

String? _translate(String key, String fallback) => _texts[key];

Widget withTexts(Widget child) => IspaTheme(t: _translate, child: child);
```

Deja la función fuera de `build`, porque todos los componentes se vuelven a construir cuando reciben una nueva.

## En un teléfono

- **Toque.** Los tamaños `xs`, `sm`, `base`, `md` y `lg` miden 28, 36, 48, 52 y 56 de alto. Un control más pequeño sigue respondiendo al toque en un área de 48 por 48, excepto un botón pequeño dentro de otro control.
- **Texto grande.** Las alturas son valores mínimos, así que un control crece con el tamaño de texto del teléfono y no recorta su texto.
- **Paneles inferiores.** Los select, las fechas y las horas abren un panel desde la parte inferior. Un tooltip se abre con una pulsación larga.
- **Tablas.** `ITable` muestra sus filas como tarjetas cuando tiene menos de 600 de ancho. Pasa `layout: ITableLayout.table` para conservar las columnas y desplazarte en horizontal.

## Tablas y árboles largos

`ITable` e `ITree` son tan altos como sus filas y forman parte de la página desplazable que los rodea. Para datos extensos, activa `scrolls`. Entonces las filas se desplazan de forma independiente de la página, y solo se construyen las que están a la vista:

```dart
import 'package:flutter/widgets.dart';
import 'package:ispa_element/ispa_element.dart';

typedef Order = ({int id, String customer});

final _columns = [
  ITableColumn<Order>(title: 'Order', text: (order) => '${order.id}'),
  ITableColumn<Order>(title: 'Customer', text: (order) => order.customer),
];

class Orders extends StatelessWidget {
  const Orders(this.orders, {super.key});

  final List<Order> orders;

  @override
  Widget build(BuildContext context) => Column(
    children: [
      Expanded(child: ITable<Order>(scrolls: true, pageSize: 0, data: orders, columns: _columns)),
    ],
  );
}
```

La tabla toma la altura de su contenedor, así que necesita un `Expanded` o un `SizedBox` a su alrededor. Un `pageSize` de 0 muestra todos los registros sin paginar.

## Junto a widgets de Material

Algunos componentes se distribuyen según el ancho que reciben, y Flutter no puede determinar el tamaño natural de un widget así. No pueden ir dentro de un `IntrinsicWidth` ni de un `IntrinsicHeight`, que también usan el `AlertDialog` y el `MenuAnchor` de Material: `ITable`, `IDescriptions`, `ISteps`, `IStatStrip`, `IAttentionStrip`, `IPagination`, `IReadMore`, las tarjetas de un `IRadioGroup`, un `IFormItem` con `horizontal` y un `ITree` con `scrolls`. En un `IModal` sí pueden ir.

## Diferencias con los paquetes web

- `ITable` no tiene filas expandibles, y las tarjetas no permiten ordenar.
- `ISelect` no admite tags libres. Las fechas y las horas se eligen, no se escriben.
- `IReadMore` recibe un `String`.
- `ISlider` recibe un `format` para el valor que aparece sobre su tirador, como `(value) => '${value.round()} km'`. El lector de pantalla también lo lee.

El repositorio tiene [una aplicación de ejemplo](https://github.com/iSPA-tech/ispa-element/tree/main/packages/flutter/example) que muestra todos los componentes.
