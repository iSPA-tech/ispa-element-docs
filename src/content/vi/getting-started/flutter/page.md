---
title: Bắt đầu với Flutter
description: Thêm widget Flutter vào ứng dụng Material, Cupertino hoặc ứng dụng không dùng cả hai, rồi đặt theme, chữ hiển thị và thông báo.
---

Package Flutter có {% component-count platform="flutter" /%} component dưới dạng widget native. Package chỉ dùng `package:flutter/widgets.dart`, nên hợp với ứng dụng Material, ứng dụng Cupertino và cả ứng dụng không dùng hai bộ này. Package cần Flutter 3.44 trở lên. Bạn tìm thấy package trên pub.dev với tên [`ispa_element`](https://pub.dev/packages/ispa_element); trang API ở đó liệt kê mọi tham số.

## Cài đặt

```bash
flutter pub add ispa_element
```

## Dùng component

Một dòng import có đủ mọi widget, và bạn không phải thiết lập gì:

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

- **Giá trị.** Component hoạt động như các widget nhập liệu của Flutter: bạn truyền `value` và `onChanged`, rồi giữ giá trị trong state. Ô nhập chữ cũng nhận `TextEditingController`.
- **Trạng thái tắt.** Button không có `onPressed` và component không có `onChanged` sẽ ở trạng thái tắt.
- **Tên cho trình đọc màn hình.** Ô nhập lấy nhãn của form item bao ngoài. Khi không có form item, hãy truyền `label`. Button chỉ có icon cần `semanticLabel`.

## Đặt theme quanh ứng dụng

Component chạy được khi không có theme. Bạn cần theme khi muốn đặt màu riêng, thay chữ hiển thị hoặc dùng toast. Theme nằm trong `builder` của `MaterialApp`, `CupertinoApp` hoặc `WidgetsApp`:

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

`IToaster` hiện các thông báo của `IToast`. `insets` chừa chỗ cho thanh tab, trong ví dụ là 60.

## Form

Khi có `validator`, form item là một field của `Form` bao ngoài, dù bên trong là component nào. Thông báo lỗi hiện sau khi gọi `validate()` và mất đi ngay khi giá trị đã đúng:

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

Khi form đổi sang các ô nhập khác sau một lựa chọn, chẳng hạn đăng nhập và đăng ký trong cùng một form, hãy đặt `key` cho từng form item. Nếu không, thông báo lỗi có thể hiện dưới một ô khác.

## Hộp thoại, sheet và thông báo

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

Hộp thoại vẫn mở, với button ở trạng thái đang xử lý, cho tới khi future của `onOk` hoàn tất.

Hộp thoại có state riêng là một `IModal` nằm trong widget của bạn. Hãy mở widget đó bằng `showIspaPanel` với `side: IspaSide.center` thay cho `showDialog`.

## Chế độ tối và màu của bạn

Component theo chế độ sáng hoặc tối của điện thoại. Khi ứng dụng có nút chuyển chế độ riêng, hoặc chỉ có một chế độ, hãy truyền `brightness` cho `IspaTheme`.

Từ `primary`, package tính ra màu chữ trên nền màu đó, màu chữ cùng tông và nền nhạt, đủ tương phản trên theme tương ứng. `IspaThemeData` còn có `fontFamily`, `radius`, `cardRadius`, từng màu trong `colors`, và `motion`: `IspaMotion.expressive` có chuyển động dài hơn và hiệu ứng nảy khi chọn. Widget của bạn đọc được cùng các giá trị này qua `IspaTheme.of(context)`.

## Chữ hiển thị và ngôn ngữ

Component có sẵn chữ tiếng Anh và tiếng Việt. Chữ là tiếng Việt khi locale của ứng dụng là tiếng Việt, và là tiếng Anh trong các trường hợp khác. Số và ngày theo cùng locale đó. Với locale khác tiếng Anh, ứng dụng cần `supportedLocales` và các delegate của `flutter_localizations`, như mọi ứng dụng Flutter.

Để dùng ngôn ngữ khác hoặc thay cách gọi, hãy truyền `t`. Khi hàm trả về null, component giữ chữ có sẵn. Tên các khóa nằm trong bảng Chuỗi văn bản trên từng trang component:

```dart
import 'package:flutter/widgets.dart';
import 'package:ispa_element/ispa_element.dart';

const _texts = {'ispa.modal.close': 'Fermer', 'ispa.datepicker.today': "Aujourd'hui"};

String? _translate(String key, String fallback) => _texts[key];

Widget withTexts(Widget child) => IspaTheme(t: _translate, child: child);
```

Hãy đặt hàm này bên ngoài `build`, vì mỗi lần nhận một hàm mới, mọi component đều được dựng lại.

## Trên điện thoại

- **Vùng chạm.** Các cỡ `xs`, `sm`, `base`, `md` và `lg` cao 28, 36, 48, 52 và 56. Component nhỏ hơn vẫn nhận chạm trong vùng 48 x 48, trừ button nhỏ nằm bên trong một component khác.
- **Chữ lớn.** Chiều cao là mức tối thiểu, nên component cao lên theo cỡ chữ của điện thoại và không cắt chữ.
- **Sheet.** Ô chọn, ngày và giờ mở một sheet từ cạnh dưới. Tooltip hiện khi nhấn giữ.
- **Table.** `ITable` hiện mỗi hàng thành một card khi chiều rộng dưới 600. Truyền `layout: ITableLayout.table` để giữ dạng cột và cuộn ngang.

## Table và tree dài

`ITable` và `ITree` cao bằng tổng các hàng và nằm trong trang cuộn bao ngoài. Với dữ liệu dài, hãy đặt `scrolls`. Khi đó phần hàng tự cuộn, và chỉ những hàng đang thấy được dựng:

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

Table lấy chiều cao của phần tử bao ngoài, nên cần một `Expanded` hoặc `SizedBox` bao quanh. `pageSize` bằng 0 hiện toàn bộ bản ghi mà không chia trang.

## Đặt cạnh widget Material

Một số component tự sắp xếp theo chiều rộng được cấp, và Flutter không tính được kích thước tự nhiên của những widget như vậy. Chúng không đặt được bên trong `IntrinsicWidth` hoặc `IntrinsicHeight`, là hai widget mà `AlertDialog` và `MenuAnchor` của Material cũng dùng. Đó là `ITable`, `IDescriptions`, `ISteps`, `IStatStrip`, `IAttentionStrip`, `IPagination`, `IReadMore`, dạng card của `IRadioGroup`, `IFormItem` có `horizontal`, và `ITree` có `scrolls`. Bên trong `IModal` thì đặt được.

## Khác với các package web

- `ITable` không có hàng mở rộng, và dạng card không sắp xếp được.
- `ISelect` không cho nhập tag tự do. Ngày và giờ được chọn, không gõ tay.
- `IReadMore` nhận một `String`.
- `ISlider` nhận `format` cho giá trị hiện phía trên nút kéo, ví dụ `(value) => '${value.round()} km'`. Trình đọc màn hình cũng đọc giá trị này.

Repository có [một ứng dụng mẫu](https://github.com/iSPA-tech/ispa-element/tree/main/packages/flutter/example) hiện đủ mọi component.
