---
title: Bắt đầu với Flutter
description: Thêm widget Flutter vào ứng dụng Material, Cupertino hoặc ứng dụng không dùng cả hai, rồi thiết lập theme, ngôn ngữ và thông báo.
---

Package Flutter có {% component-count platform="flutter" /%} component, đều là widget native. Vì chỉ dựa trên `package:flutter/widgets.dart`, package dùng được trong ứng dụng Material, ứng dụng Cupertino và cả ứng dụng không dùng hai bộ này. Bạn cần Flutter 3.44 trở lên. Package có trên pub.dev với tên [`ispa_element`](https://pub.dev/packages/ispa_element), kèm trang API liệt kê mọi tham số.

## Cài đặt

```bash
flutter pub add ispa_element
```

## Dùng component

Chỉ một dòng import là có đủ mọi widget, và bạn không phải thiết lập gì thêm:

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

- **Giá trị.** Component hoạt động như các widget nhập liệu của Flutter: bạn truyền `value` và `onChanged`, rồi giữ giá trị trong state. Ô nhập chữ còn nhận cả `TextEditingController`.
- **Trạng thái tắt.** Button không có `onPressed` và ô nhập không có `onChanged` sẽ ở trạng thái tắt.
- **Tên cho trình đọc màn hình.** Ô nhập lấy nhãn của form item bao ngoài. Nếu không có form item, bạn phải truyền `label`. Với button chỉ có icon, bạn cần truyền `semanticLabel`.

## Đặt theme quanh ứng dụng

Component vẫn chạy được khi không có theme. Bạn chỉ cần thêm theme khi muốn đặt màu riêng, thay các dòng chữ hoặc dùng toast. Theme được đặt trong `builder` của `MaterialApp`, `CupertinoApp` hoặc `WidgetsApp`:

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

`IToaster` hiển thị các thông báo của `IToast`, còn `insets` chừa chỗ cho thanh tab, trong ví dụ là 60.

## Form

Khi có `validator`, form item trở thành một field của `Form` bao ngoài, dù bên trong là component nào. Thông báo lỗi hiện sau khi gọi `validate()` và mất đi ngay khi giá trị đã đúng:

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

Nếu form đổi sang các ô nhập khác sau một lựa chọn, chẳng hạn đăng nhập và đăng ký trong cùng một form, bạn hãy đặt `key` cho từng form item. Nếu thiếu `key`, thông báo lỗi có thể hiện dưới một ô khác.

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

Trong lúc future của `onOk` chưa hoàn tất, hộp thoại vẫn mở và button ở trạng thái đang xử lý.

Nếu hộp thoại cần state riêng, bạn đặt `IModal` trong một widget của mình, rồi mở widget đó bằng `showIspaPanel` với `side: IspaSide.center` thay cho `showDialog`.

## Chế độ tối và màu của bạn

Component theo chế độ sáng hoặc tối của điện thoại. Nếu ứng dụng có nút chuyển chế độ riêng, hoặc chỉ có một chế độ, hãy truyền `brightness` cho `IspaTheme`.

Bạn chỉ cần đặt `primary`, package sẽ tính ra màu chữ trên nền màu đó, màu chữ cùng tông và màu nền nhạt, đều đủ tương phản trên theme tương ứng. `IspaThemeData` còn có `fontFamily`, `radius`, `cardRadius`, từng màu trong `colors`, và `motion`. Với `motion`, giá trị `IspaMotion.expressive` có chuyển động dài hơn và hiệu ứng nảy khi chọn. Các widget do bạn tự viết cũng đọc được những giá trị này qua `IspaTheme.of(context)`.

## Chữ hiển thị và ngôn ngữ

Các dòng chữ trong component có sẵn tiếng Anh và tiếng Việt. Khi locale của ứng dụng là tiếng Việt, component hiện chữ tiếng Việt, còn lại đều hiện tiếng Anh. Số và ngày cũng theo locale đó. Giống như mọi ứng dụng Flutter, nếu dùng locale khác tiếng Anh, bạn cần khai báo `supportedLocales` và các delegate của `flutter_localizations`.

Nếu muốn dùng ngôn ngữ khác hoặc đổi từ ngữ, bạn truyền `t`. Khi hàm này trả về null, component giữ chữ có sẵn. Tên các khóa nằm trong bảng Chuỗi văn bản trên từng trang component:

```dart
import 'package:flutter/widgets.dart';
import 'package:ispa_element/ispa_element.dart';

const _texts = {'ispa.modal.close': 'Fermer', 'ispa.datepicker.today': "Aujourd'hui"};

String? _translate(String key, String fallback) => _texts[key];

Widget withTexts(Widget child) => IspaTheme(t: _translate, child: child);
```

Hãy đặt hàm này bên ngoài `build`, vì mỗi lần nhận một hàm mới, mọi component đều phải build lại.

## Trên điện thoại

- **Vùng chạm.** Các cỡ `xs`, `sm`, `base`, `md` và `lg` cao 28, 36, 48, 52 và 56. Component nhỏ hơn vẫn nhận chạm trong vùng 48 x 48, trừ button nhỏ nằm bên trong một component khác.
- **Chữ lớn.** Chiều cao chỉ là mức tối thiểu, nên khi người dùng tăng cỡ chữ của điện thoại, component cao lên theo và không cắt chữ.
- **Sheet.** Select và các component chọn ngày, giờ mở một sheet từ cạnh dưới màn hình. Tooltip hiện khi người dùng nhấn giữ.
- **Table.** Khi chiều rộng dưới 600, `ITable` hiện mỗi hàng thành một card. Nếu muốn giữ dạng cột và cuộn ngang, hãy truyền `layout: ITableLayout.table`.

## Table và tree dài

Mặc định, `ITable` và `ITree` cao bằng tổng các hàng và cuộn cùng trang chứa chúng. Với dữ liệu dài, bạn hãy đặt `scrolls` để phần hàng tự cuộn. Khi đó, component chỉ build những hàng đang thấy:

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

Table lấy chiều cao của phần tử bao ngoài, nên bạn cần bọc nó trong một `Expanded` hoặc `SizedBox`. Khi `pageSize` bằng 0, table hiện toàn bộ bản ghi mà không chia trang.

## Đặt cạnh widget Material

Một số component tự sắp xếp theo chiều rộng được cấp, và Flutter không tính được kích thước tự nhiên của những widget như vậy. Vì thế, bạn không thể đặt chúng bên trong `IntrinsicWidth` hoặc `IntrinsicHeight`, và cũng không đặt được trong `AlertDialog` hay `MenuAnchor` của Material, vì Material dùng hai widget trên ở bên trong. Các component bị ảnh hưởng gồm `ITable`, `IDescriptions`, `ISteps`, `IStatStrip`, `IAttentionStrip`, `IPagination`, `IReadMore`, dạng card của `IRadioGroup`, `IFormItem` có `horizontal`, và `ITree` có `scrolls`. Riêng `IModal` thì chứa được các component này.

## Khác với các package web

- `ITable` không có hàng mở rộng, và dạng card không sắp xếp được.
- `ISelect` không cho nhập tag tự do. Ngày và giờ chỉ chọn được, không gõ tay được.
- `IReadMore` nhận một `String`.
- `ISlider` nhận `format` cho giá trị hiện phía trên nút kéo, ví dụ `(value) => '${value.round()} km'`. Trình đọc màn hình cũng đọc giá trị này.

Để xem đủ mọi component, bạn có thể mở [ứng dụng mẫu](https://github.com/iSPA-tech/ispa-element/tree/main/packages/flutter/example) trong repository.
