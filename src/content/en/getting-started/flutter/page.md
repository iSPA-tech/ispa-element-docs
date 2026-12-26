---
title: Getting started with Flutter
description: Add the Flutter widgets to a Material app, a Cupertino app or an app with neither, and set their theme, texts and messages.
---

The Flutter package has {% component-count platform="flutter" /%} components as native widgets. It uses `package:flutter/widgets.dart` only, so it fits in a Material app, in a Cupertino app and in an app with neither. It needs Flutter 3.44 or later. The package is [`ispa_element` on pub.dev](https://pub.dev/packages/ispa_element), where the API reference lists every parameter.

## Install

```bash
flutter pub add ispa_element
```

## Use a component

One import has every widget, and nothing has to be set up:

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

- **Values.** The controls work like those of Flutter: give a `value` and an `onChanged`, and keep the value in your state. A text field can also take a `TextEditingController`.
- **Disabled.** A button without `onPressed` and a control without `onChanged` are disabled.
- **Names for a screen reader.** A field takes the label of the form item around it. Without a form item, give it a `label`. A button with only an icon needs a `semanticLabel`.

## Put the theme around the app

The components work without a theme. Add one for your own colour, for other texts, or for toasts. It goes into the `builder` of `MaterialApp`, `CupertinoApp` or `WidgetsApp`:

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

`IToaster` draws the messages of `IToast`. Its `insets` keep a tab bar free, here one of 60.

## Forms

With a `validator`, a form item is a field of the `Form` around it, whatever control it holds. The message shows after `validate()` and leaves as soon as the value is right:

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

Give each form item a `key` when the form shows other fields after a choice, such as sign-in and sign-up in one form. Without it, a message can land under another field.

## Dialogs, sheets and messages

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

The dialog stays open, with a busy button, until the future of `onOk` is done.

A dialog with a state of its own is an `IModal` in a widget of yours. Open that widget with `showIspaPanel` and `side: IspaSide.center`, not with `showDialog`.

## Dark mode and your colours

The components follow the light or dark setting of the phone. When the app has a switch of its own, or only one theme, pass `brightness` to `IspaTheme`.

From `primary` the package makes the text on the colour, the text in the colour and its soft fill, each with enough contrast on its theme. `IspaThemeData` also has `fontFamily`, `radius`, `cardRadius`, the single `colors`, and `motion`: `IspaMotion.expressive` has longer movements and a selection that springs. Your own widgets can read the same values with `IspaTheme.of(context)`.

## Texts and language

The components have English and Vietnamese texts. They are in Vietnamese when the locale of the app is, and in English otherwise. Numbers and dates follow the same locale. For a locale other than English the app needs `supportedLocales` and the delegates of `flutter_localizations`, as for any Flutter app.

For another language, or other words, give `t`. Null keeps the text of the component. The keys are in the Strings table of each component page:

```dart
import 'package:flutter/widgets.dart';
import 'package:ispa_element/ispa_element.dart';

const _texts = {'ispa.modal.close': 'Fermer', 'ispa.datepicker.today': "Aujourd'hui"};

String? _translate(String key, String fallback) => _texts[key];

Widget withTexts(Widget child) => IspaTheme(t: _translate, child: child);
```

Keep the function outside `build`, because every component builds again when it gets a new one.

## On a phone

- **Touch.** The sizes `xs`, `sm`, `base`, `md` and `lg` are 28, 36, 48, 52 and 56 high. A smaller control still takes a tap in an area of 48 by 48, except a small button inside another control.
- **Large text.** Heights are minimums, so a control grows with the text size of the phone and does not cut its text.
- **Sheets.** Selects, dates and times open a sheet from the bottom. A tooltip opens on a long press.
- **Tables.** `ITable` shows its rows as cards when it is less than 600 wide. Pass `layout: ITableLayout.table` to keep the columns and scroll sideways.

## Long tables and trees

`ITable` and `ITree` are as high as their rows and stand in the scrolling page around them. For long data, set `scrolls`. The rows then scroll by themselves, and only those in sight are built:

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

The table takes the height of its parent, so it needs an `Expanded` or a `SizedBox` around it. A `pageSize` of 0 shows all records without pages.

## Beside Material widgets

Some components lay themselves out by the width they get, and Flutter cannot tell the natural size of such a widget. They cannot stand inside an `IntrinsicWidth` or an `IntrinsicHeight`, which the `AlertDialog` and the `MenuAnchor` of Material use too: `ITable`, `IDescriptions`, `ISteps`, `IStatStrip`, `IAttentionStrip`, `IPagination`, `IReadMore`, the cards of an `IRadioGroup`, an `IFormItem` with `horizontal`, and an `ITree` with `scrolls`. In an `IModal` they can.

## Differences from the web packages

- `ITable` has no rows that open, and the cards have no sorting.
- `ISelect` has no free tags. Dates and times are chosen, not typed.
- `IReadMore` takes a `String`.
- `ISlider` takes a `format` for the value over its handle, such as `(value) => '${value.round()} km'`. A screen reader reads it too.

The repository has [an example app](https://github.com/iSPA-tech/ispa-element/tree/main/packages/flutter/example) that shows every component.
