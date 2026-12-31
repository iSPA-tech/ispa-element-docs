---
title: Nâng cấp
description: Cách đánh số phiên bản của iSPA Element, một phạm vi phiên bản chấp nhận những bản nào, và các thay đổi sau bản 2026.12.18.
---

Mỗi lần nâng cấp gồm bốn bước:

1. Đọc các phần trên trang này ứng với những phiên bản nằm giữa bản của bạn và bản mới. Các thay đổi mới nhất nằm ở đầu trang, sau đó là các bản cũ hơn theo thứ tự.
2. Commit những gì đang làm dở để có thể quay lại khi cần.
3. Đưa **tất cả** package iSPA Element về đúng cùng một số phiên bản, bằng công cụ bên dưới hoặc tự sửa.
4. Build, chạy các bài test, rồi xem lại những trang có form, hộp thoại và ngày tháng, vì phần lớn thay đổi về cách hoạt động nằm ở đó.

Trong dự án Laravel dùng Blade, package Composer và các package npm phải đi cùng nhau, nhưng công cụ chỉ đổi được các package npm. Bạn có thể tự cập nhật cả hai bằng các lệnh sau:

```bash
composer require ispa-tech/element-blade:<version>
npm install --save-exact @ispa-tech/element-alpine@<version> @ispa-tech/element-tokens@<version>
php artisan view:clear
npm run build
```

Nếu dự án còn có `@ispa-tech/element-contracts` hoặc skill dành cho coding agent, bạn cũng cập nhật chúng về cùng số đó.

## Nâng cấp bằng công cụ

Từ bản 2026.12.26, `@ispa-tech/element-codemod` giúp giữ một số phiên bản iSPA Element thống nhất trong toàn bộ dự án, kể cả các workspace. Bạn chạy công cụ trong thư mục dự án:

```bash
npx @ispa-tech/element-codemod check                            # what the project has, and where the numbers disagree
npx @ispa-tech/element-codemod upgrade --version 2027.1.1 --dry-run   # what would change, and what to act on; nothing is written
npx @ispa-tech/element-codemod upgrade --version 2027.1.1       # writes package.json and prints the install command
# run the printed install command yourself: it writes the lock file
npx @ispa-tech/element-codemod verify
git diff                                                        # review, test, commit: the tool commits nothing
```

Trong ví dụ, `2027.1.1` là phiên bản bạn muốn chuyển đến. Khi viết số phiên bản, đừng thêm số 0 ở đầu tháng và số thứ tự, vì công cụ không chấp nhận dạng `2027.01.01`.

- Lệnh `upgrade` ghim `dependencies`, `devDependencies` và `optionalDependencies` vào đúng số phiên bản. Công cụ chỉ sửa file `package.json` chứ không tự cài đặt, nên khi bạn chưa chạy lệnh được in ra, `check` sẽ báo lockfile đã cũ.
- Lệnh `undo` khôi phục các file `package.json`. Riêng lockfile thì bạn tự khôi phục, bằng git hoặc bằng một lần cài đặt khác.
- Công cụ chỉ báo cáo mà không sửa những mục sau: `peerDependencies`; các mục `workspace:`, `file:`, `link:`, git, URL, alias và `catalog:`; `overrides` và `resolutions`; package Composer `ispa-tech/element-blade`; package Flutter `ispa_element`; lockfile.
- Lệnh `upgrade` dừng lại nếu file khai báo package hoặc lockfile có thay đổi chưa commit, hoặc nếu thư mục không dùng git. Để vẫn chạy tiếp, bạn thêm `--allow-dirty`.
- Exit code `0` nghĩa là mọi thứ khớp nhau, `1` là có chỗ không khớp, còn `2` là công cụ dừng lại hoặc chạy lỗi.

Các tùy chọn khác như `--offline`, `--json` và `--report` được mô tả trong [README của package](https://github.com/iSPA-tech/ispa-element/tree/main/packages/codemod#readme).

## Thay đổi trong bản 2026.12.28

Với ứng dụng web, bạn không phải sửa mã. Các tùy chọn mới đều tắt cho tới khi bạn dùng. Nếu có test, hãy xem hai mục đầu tiên, còn nếu có ứng dụng trên điện thoại thì xem phần cuối.

- **Danh sách của select** mang tên theo nhãn của trường, trong Vue, React và Blade. Trước đây danh sách mang tên theo placeholder. Test nào đang tìm `getByLabel('Country')` có thể gặp hai phần tử, khi đó bạn dùng `getByRole('combobox', { name: 'Country' })`.
- **Thông báo dưới trường** bắt đầu thấp hơn 2 px, riêng Blade thấp hơn 6 px, nên ảnh chụp trong test có thể khác đi.
- **Blade và package npm `@ispa-tech/element-alpine`** phải nâng cùng lúc, vì view mới cần script mới.

**Tính năng mới, dùng khi bạn cần:**

| Nội dung | Ở đâu | Xem |
| --- | --- | --- |
| Bảng hiển thị nhãn và giá trị khi khung hẹp: `stack`, `fold`, `label`, `caption` | Vue, React, Blade | [Bảng trên điện thoại và trong drawer](/guides/responsive-table) |
| Hook cho form: `useIspaForm` | React | [Form trong React](/guides/react-form) |
| Chỉ nạp phần style bạn dùng: `@ispa-tech/element-react/styled` | React | [Chỉ nạp phần style bạn dùng](/getting-started/react#chi-nap-phan-style-ban-dung) |
| Select hỏi ứng dụng của bạn: `remote` | Blade | [Chọn từ nhiều bản ghi trong Blade](/guides/blade-remote-select) |
| Lỗi của phản hồi 422 hiện tại các trường: `$ispaErrors` | Blade | [Hiển thị lỗi từ server trong form](/guides/server-errors#form-blade-do-script-gui) |
| Các định dạng khác khi gõ: `inputFormats` | Vue, React, Blade | [Ngày và giờ](/guides/dates#cac-dinh-dang-khac-khi-go) |
| Không cần `'unsafe-eval'` khi dùng `@alpinejs/csp` | Blade | [Blade không cần unsafe-eval](/guides/existing-project#blade-khong-can-unsafe-eval) |
| `destroyOnClose` trên modal | React | [Form và hộp thoại khi đang lưu](/getting-started/react#form-va-hop-thoai-khi-dang-luu) |
| `routeLinks` cho router của ứng dụng | React, Vue | [Next.js](/getting-started/react#next-js) |
| Cấp tiêu đề của alert: `headingLevel` | Vue, React, Svelte, Astro, Blade | [Alert](/components/alert) |

**Những phần bạn tự làm trước đây và giờ có thể bỏ:**

- Blade: dòng `@source` cho `element-blade/src`, và rule CSS tạo viền focus cho checkbox và radio khi dùng cùng `@tailwindcss/forms`.
- Blade: ô tìm kiếm kèm radio dùng thay select khi có nhiều bản ghi.
- React: state tự viết cho giá trị, thông báo và trạng thái bận của nút trong form.
- Vue, React, Blade: danh sách card thứ hai dành cho điện thoại đặt bên cạnh bảng.
- Tailwind CSS 3 dùng `element-css`: bản sao file CSS trong thư mục public.

### React Native và Flutter

Không có tên nào thay đổi. Các phần dưới đây hoạt động khác trước, nên bạn hãy rà lại trong ứng dụng:

| Phần | Trước đây | Bây giờ | Trong mã của bạn |
| --- | --- | --- | --- |
| Popconfirm khi thao tác thất bại, cả hai | Popconfirm đóng lại, trông như đã thành công | Popconfirm vẫn mở để người dùng thử lại | Tự hiển thị lỗi. Bỏ đoạn mã mở lại popconfirm |
| Popconfirm có `danger`, Flutter | Focus ban đầu ở nút OK | Focus ở nút Cancel | Test nào nhấn Enter để xóa thì phải sửa |
| Modal trong lúc việc của OK đang chạy, cả hai | Cancel và Back đóng được modal, dù công việc vẫn có thể thành công | Hai nút này không làm gì cho tới khi công việc xong | Đặt giới hạn thời gian cho request. Nếu vẫn muốn đóng, trong React Native bạn đặt `open`, còn trong Flutter dùng `Navigator.pop` |
| Ô số, React Native | Một button có thể lưu con số cũ | Khi bấm một button của package, số đang gõ được nhận trước | Với `Pressable` tự viết, gọi `Keyboard.dismiss()` trong `onPressIn` |
| Ô số, Flutter | Dấu phẩy thập phân bị mất | `12,5` được hiểu là 12.5 | Bỏ `parser` nếu bạn viết nó chỉ để xử lý dấu phẩy |
| Date picker nhận giá trị UTC, Flutter | Kết quả trả về là giờ địa phương có cùng số giờ trên đồng hồ | Kết quả trả về ở UTC, đúng ngày và giờ đã hiển thị | Xem bên dưới |
| Editable text nhận giá trị khác trong lúc đang sửa, cả hai | Nội dung có thể bị lưu vào bản ghi mới | Việc sửa kết thúc | Cho mỗi bản ghi một `key` riêng |

**Nếu ứng dụng Flutter của bạn đang tự bù múi giờ,** hãy kiểm tra lại đoạn mã đó. Khi bạn truyền cho `IDatePicker` hoặc `IRangePicker` một giá trị UTC, kết quả trả về giờ đã đúng sẵn:

```dart
// Give and take UTC. No correction is needed any more.
IDatePicker(value: meeting, showTime: true, onChanged: (picked) => setState(() => meeting = picked));
```

| Cách bù của bạn | Với bản 2026.12.28 |
| --- | --- |
| `DateTime.utc(picked.year, picked.month, picked.day, picked.hour, picked.minute)` | Vẫn đúng. Bạn có thể bỏ |
| `picked.toUtc().add(picked.timeZoneOffset)` | Vẫn đúng, vì offset của một giá trị UTC bằng 0. Bạn có thể bỏ |
| `picked.toUtc().add(DateTime.now().timeZoneOffset)` | **Nay đã sai.** Thời gian bị dịch thêm một lần nữa. Hãy bỏ |

Giá trị theo giờ địa phương vẫn cho kết quả theo giờ địa phương như trước. Muốn hiển thị một thời điểm UTC theo đồng hồ của người dùng, bạn truyền `value.toLocal()` và gửi đi `picked.toUtc()`.

Các thay đổi này đã được thử trên simulator của iOS và Android, nhưng chưa thử trên điện thoại thật, với bàn phím tiếng Việt thật hay với trình đọc màn hình.

## Thay đổi trong bản 2026.12.27

Bạn không cần sửa mã. Riêng các bài test có thể phải sửa, xem hai mục đầu tiên.

- **Nút tháng và nút năm ở đầu lịch được đặt tên theo nội dung đang hiện**, chẳng hạn "December" và "2026", trong Vue, React, HTML và Blade. "Choose a month" và "Choose a year" nay trở thành phần mô tả, nên test nào đang tìm các nút này theo tên cũ thì cần đổi sang tên mới.
- **Button dạng link được gạch chân khi trỏ chuột vào** và giữ nguyên màu. Trước đây button đổi màu khi trỏ chuột, và màu đó không đủ tương phản trong giao diện tối.
- **Vue render trên server.** Trước đây, select, auto-complete, cascader, dropdown, popover, popconfirm, tooltip và các component chọn ngày giờ làm server dừng với lỗi `document is not defined`, chẳng hạn khi dùng Nuxt. Nay các component này render được trên server, sau đó trình duyệt dùng tiếp phần HTML có sẵn. Riêng bảng chọn đang mở, modal và drawer vẫn chỉ được tạo trên trình duyệt.
- **Form của Vue.** Khi focus đang ở một ô chưa hợp lệ, cú bấm vào nút Cancel không còn bị mất. Thông báo lỗi đợi đến khi người dùng nhả chuột mới hiện ra, nên không đẩy nút đi chỗ khác.
- **Hộp thoại của Blade.** Khi server trả về modal hoặc drawer kèm các ô bị lỗi, focus nằm sẵn ở ô lỗi đầu tiên. Nếu có phần tử mang `autofocus` thì phần tử đó vẫn được ưu tiên.
- **Listener trong Blade.** Bạn có thể đặt listener trùng tên với listener mà component tự dùng, chẳng hạn `x-on:ispa-dialog-open.window` trên modal. Trước đây listener của bạn làm mất listener của component, còn nay cả hai đều chạy.
- **Câu hỏi xác nhận trong Blade.** `x-ispa-confirm` nhận thêm một object để đặt tiêu đề, nội dung và chữ trên nút: `x-ispa-confirm.danger="{ title: 'Delete this post?', content: 'It cannot be restored.', okText: 'Delete' }"`.
- **Form của Blade.** Thẻ HTML trong slot `help` của form item được hiển thị đúng dạng HTML.
- **Blade trong giao diện tối.** Các ô đã chọn, thanh, chấm và biểu tượng trạng thái có màu sáng hơn để nổi rõ trên nền card.
- **Màn hình cảm ứng.** Trong Vue, React và Blade, khi người dùng chạm vào toast hoặc notification, thông báo không còn nằm lại mãi trên trang.

## Thay đổi trong bản 2026.12.26

### Bộ gõ

Phần này nói về đoạn chữ mà bộ gõ còn đang ghép dở, chẳng hạn khi gõ tiếng Việt kiểu Telex hoặc gõ pinyin.

- **Khi người dùng nhấn Enter hoặc Escape chỉ để kết thúc một từ, component không làm gì thêm**, kể cả trên Safari, vốn gửi phím đó sau khi từ đã kết thúc. Trước đây, phím này có thể chọn một mục, thêm một tag, nhận một gợi ý, lưu đoạn chữ đang sửa, xác nhận hộp thoại, tìm kiếm, chuyển trang của phân trang, hoặc đóng danh sách, bảng chọn, popover, tooltip hay hộp thoại. Thay đổi áp dụng cho Vue, React, Svelte, HTML thuần, Astro và Blade dùng Alpine.
- **Tìm kiếm đợi gõ xong từ.** Trong Vue, React và Blade, select, auto-complete và cascader không còn gọi `search` (`onSearch`) sau mỗi phím. Event này được phát khi từ đã gõ xong, hoặc khi chữ không đổi trong 400 ms, và mỗi đoạn chữ chỉ được báo một lần. Nếu trên màn hình vẫn là kết quả của đoạn chữ trước, phím Enter sẽ không chọn kết quả đó.
- Trong Vue, có trường hợp người dùng rời input hoặc textarea khi đang gõ dở một từ mà trình duyệt chưa kết thúc việc ghép chữ. Đoạn chữ đó nay không còn bị mất.
- Khi tìm theo tên, component so sánh theo chữ cái và không phụ thuộc cách lưu dấu, nên từ khóa "Đặng" tìm được cả tên được lưu với dấu tách rời (NFD). `confirmText` và `optionsFor` cũng so sánh theo cách này. Đoạn chữ vẫn được truyền đi đúng như đã gõ.

Riêng Vue còn một giới hạn. Nếu script gửi form, chẳng hạn bằng `requestSubmit()`, trong lúc người dùng đang gõ dở một từ ở ô đang focus, form sẽ gửi nội dung có trước từ đó.

### Form

**`validate()` của form Vue không còn resolve với giá trị cũ** khi nội dung trong ô đang focus chưa khớp với giá trị, chẳng hạn một số ngoài giới hạn, một chuỗi không phải là số, một màu chưa được nhận hoặc một tag chưa nhập xong. Trong các trường hợp này, hàm reject kèm một mục cho trường đó, với thông báo "Vui lòng nhập xong ô này trước", và giữ nguyên chữ trong ô. Còn khi gửi form, nội dung này vẫn được đọc trước như trước đây.

### Hộp thoại xác nhận trong Blade và Alpine

`$ispaConfirm({ danger: true })` và `x-ispa-confirm.danger` đặt sẵn focus ở nút Cancel, giống `confirm` trong Vue và React. Trước đây focus nằm ở nút OK, nên chỉ cần nhấn Enter là thao tác nguy hiểm được thực hiện ngay. Test hoặc script nào đang nhấn Enter để xác nhận thì cần chuyển sang bấm nút OK.

### Tree tải node con sau

Khi một key đã lưu mà node của nó chưa được tải, key đó vẫn được chọn dù người dùng bỏ chọn node cha, trừ khi tree biết key nằm ở đâu. Prop mới `parentKeys` (`parent-keys` trong Blade) cho tree biết node cha của từng key như vậy. Khi đó node cha hiển thị ở trạng thái chọn một phần, và bỏ chọn node cha sẽ bỏ luôn key đó. Thuộc tính `data-unplaced` trên tree là số key được chọn mà tree không xác định được vị trí. Xem trang [tree](/components/tree).

Ngoài ra, tree của Astro nay gửi cả những key được chọn mà node không có trong `items`, trước đây thì bỏ qua. Tree của HTML thuần, Astro và Svelte cũng vẽ lại các dòng khi form được reset.

### Bảng

- Trong Vue và Blade, ô nhập hoặc nút nhận focus không còn bị cột cố định che khuất. Nếu trước đây bạn đã tự thêm `scroll-padding` để xử lý lỗi này thì nay không cần nữa.
- Trong Blade, `data-source` nhận được paginator của Laravel. Trước đây bảng chỉ hiện mười dòng trống. Xem [Bắt đầu với Blade](/getting-started/blade#hien-thi-mot-trang-ban-ghi-tu-eloquent).

### Theme khi khởi động

`element-vue` và `element-react` đã export `applyTheme` và `readTheme`, nên đoạn mã chạy lúc khởi động không cần import từ `@ispa-tech/element-core` nữa. Cách import cũ vẫn chạy.

### Ô nhập mã và mật khẩu trong Alpine

Khi form được reset, `ispaOtp` và `ispaPasswordStrength` cũng cập nhật theo.

### Quay lại trang, tải lại và tự động điền

Khi mở lại một trang, trình duyệt điền các giá trị cũ vào ô nhập trong HTML do server tạo ra nhưng không phát event nào. Vì vậy, trước đây có trường hợp ô hiển thị một giá trị nhưng lại gửi đi giá trị khác. Từ bản này, bên nào đang giữ giá trị thì bên đó quyết định:

- Với HTML, Astro, Svelte, Blade không dùng `x-model`, và Vue hoặc React chỉ dùng giá trị mặc định, component nhận giá trị mà trình duyệt đã điền lại.
- Với Vue dùng `v-model`, React dùng `value` và Blade dùng `x-model`, ô nhập hiển thị lại giá trị của trang.
- Trong Blade, switch, select, các component chọn ngày giờ và mọi component gửi dữ liệu qua input ẩn bắt đầu bằng giá trị của server.

Component không phát `input` hay `change` trong trường hợp này, nên trang của bạn đừng chờ hai event đó sau khi người dùng bấm Back. Những trang được mở theo cách thông thường vẫn hoạt động như trước.

Trong Blade, nội dung do trình quản lý mật khẩu điền hoặc do người dùng gõ trước khi script khởi động nay được tính vào bộ đếm và xóa được. Với Vue dùng `v-model` và React dùng `value`, giá trị của trang vẫn thay thế nội dung đó, giống cách hai framework này xử lý ô nhập thuần.

## Số phiên bản

Mọi package dùng chung một số phiên bản theo dạng `YYYY.M.N`, gồm năm, tháng và số thứ tự tăng dần theo từng bản phát hành trong tháng. Tháng và số thứ tự không có số 0 đứng đầu. Vì vậy `2027.1.1` là một phiên bản hợp lệ, còn `2027.01.01` thì không và npm sẽ báo lỗi.

Mọi package bạn cài phải có cùng một số phiên bản.

## Phạm vi dùng dấu mũ dừng ở cuối năm

Trình quản lý package coi phần đầu của số phiên bản là số major. Vì vậy, phạm vi `^2026.12.18` chấp nhận mọi bản phát hành sau đó trong năm 2026 nhưng không chấp nhận bản nào của năm 2027:

| Phạm vi | Chấp nhận `2027.1.1` |
|---|---|
| `^2026.12.18` | Không |
| `~2026.12.18` | Không |
| `>=2026.12.18` | Có |
| `^2026.12.18 \|\| ^2027.1.0` | Có |

Sau bản phát hành đầu tiên của năm mới, bạn cần tự sửa phạm vi, trong `package.json` đối với npm và trong `composer.json` đối với `ispa-tech/element-blade`. Trước khi sửa, hãy đọc trang này. Sang năm mới không có nghĩa là có thay đổi phá vỡ tương thích, và nếu cách hoạt động có thay đổi thì trang này luôn ghi lại.

## Thay đổi trong bản 2026.12.19

Bản này chỉ thay đổi một điểm trong cách hoạt động. Bản 2026.12.20 chỉ thay đổi package Flutter.

**Rule của form.** Trong Vue, rule chỉ ghi `required` nay lại chấp nhận số, boolean, danh sách, ngày hoặc object. Từ bản 2026.12.11 đến 2026.12.18, các giá trị này bị báo lỗi khi form item có `label` hoặc `name`, kể cả khi rule ghi `required: false`, xem trang [Xử lý sự cố](/guides/troubleshooting). Nếu bạn đã thêm `type` để tạm khắc phục thì có thể giữ nguyên.

## Thay đổi trong bản 2026.12.21

Phần này liệt kê các thay đổi về cách hoạt động. Không có prop, event hay slot nào bị gỡ bỏ.

**Popconfirm, khi hàm xử lý confirm trả về một promise bị reject.** Ở React, HTML thuần, Svelte, Astro, Alpine và Blade, bảng xác nhận nay vẫn mở để người dùng có thể bấm OK lần nữa, giống như Vue từ trước đến nay. Nếu trang của bạn đang dựa vào việc bảng tự đóng sau khi thất bại, bạn cần tự đóng bảng.

**Popconfirm cho thao tác có tính phá hủy.** Ở React, HTML thuần, Svelte, Astro, Alpine và Blade, focus nay bắt đầu ở nút Cancel và quay lại nút này sau khi promise bị reject. Với xác nhận thông thường, focus vẫn bắt đầu ở nút OK. Test nào nhấn Enter ngay sau khi mở một xác nhận có tính phá hủy thì nay sẽ hủy thao tác đó.

**Popconfirm bị đóng rồi mở lại trong lúc đang chờ kết quả.** Kết quả về muộn không còn đóng bảng mới hay kết thúc trạng thái chờ của bảng mới (Vue, React, Alpine, Blade).

**Trường bắt buộc trong Vue.** Các component nằm trong `i-form-item` bắt buộc nay có `aria-required="true"`, gồm input, textarea, input số, select, auto-complete, cascader, input OTP và input màu. Nếu bạn tự truyền `aria-required`, giá trị của bạn được ưu tiên.

**Khoảng ngày và khoảng giờ gõ tay.** Khi bạn gõ một khoảng mới đè lên khoảng cũ, giá trị gõ trước có thể sai thứ tự so với giá trị cũ ở đầu kia. Trước đây hai đầu bị đổi chỗ ngay, còn nay giá trị vừa gõ chờ trong ô của nó cho đến khi bạn gõ đầu kia hoặc rời khỏi component, lúc đó cặp giá trị mới được sắp lại đúng thứ tự. Riêng khoảng giờ có `autoSwap` là `false` thì cặp giá trị bị báo lỗi. Trong HTML thuần, Svelte, Astro, Alpine và Blade, khi cặp giá trị đang bị lỗi, form không gửi đầu nào cả, nên nếu server của bạn hiểu trường vắng mặt là "không đổi" thì cần yêu cầu cả hai trường. Thay đổi này áp dụng cho `IRangePicker` trong Vue và React, `ITimeRangePicker` trong React và trong Vue có `auto-swap`, `<ispa-picker>` có hai ô nhập (kể cả trong Svelte và Astro), cùng các picker chọn khoảng của Alpine và Blade. Test nào gõ một đầu rồi chờ hai giá trị đổi chỗ khi nhấn Enter thì cần gõ thêm đầu kia, hoặc chuyển focus ra khỏi component, trước khi đọc giá trị.

**Escape trong picker gõ tay của React.** Trong `IDatePicker`, `ITimePicker`, `IRangePicker` và `ITimeRangePicker`, phím Escape nay bỏ đoạn chữ đang gõ. Trước đây đoạn chữ này vẫn nằm trong ô và được ghi nhận khi focus rời đi.

**Picker của React là component `forwardRef`.** `typeof IDatePicker` nay là `'object'` thay vì `'function'`, và ba picker còn lại cũng vậy. Nếu mã của bạn gọi một picker như một hàm, hoặc kiểm tra xem nó có phải là hàm không, bạn cần render picker như một phần tử.

**Switch đang loading.** Trong Vue, React và Blade, switch đang loading không còn thuộc tính `disabled` mà có `aria-disabled="true"` và `aria-busy="true"`. Switch vẫn giữ focus của bàn phím và không bật tắt được. Giao diện không đổi, và form vẫn nhận giá trị như trước. Tuy nhiên, CSS hoặc test đang chọn switch loading bằng `:disabled` hay `[disabled]` sẽ không còn khớp, nên bạn cần đổi sang `[aria-busy="true"]`.

**Focus sau khi đóng hộp thoại.** Trong nhiều trường hợp trước đây focus bị mất, modal, drawer, lightbox và hộp xác nhận nay đã trả focus về đúng chỗ:

- Hộp thoại được mở từ một dropdown, popover hoặc popconfirm đã đóng sẽ trả focus về nút của panel đó.
- Khi nút mở hộp thoại đang loading, bị disabled hoặc đã bị gỡ, focus chờ ở phần tử gần nhất bao quanh nút. Trong thời gian đó, phần tử này có `tabindex="-1"`.
- Khi nhiều hộp thoại mở chồng lên nhau, focus quay về phần tử của trang đã mở hộp thoại bên dưới, dù chúng đóng theo thứ tự nào.

Nếu trang hoặc test của bạn đang chờ focus nằm ở body sau những hộp thoại như vậy, nay focus sẽ nằm ở một phần tử khác.

Trên Safari, hộp thoại được mở bằng chuột, hoặc bằng cú click do script phát ra, nay cũng trả focus về nút đã bấm. Khi nút được bấm bằng chuột hoặc chạm, vòng focus không hiện.

**Hộp thoại mở chồng lên nhau.** Các hộp thoại nằm bên dưới hộp thoại trên cùng nay có thuộc tính `inert` cho đến khi trở lại vị trí trên cùng. Thay đổi này áp dụng cho modal, drawer, hộp xác nhận, lightbox và command palette.

**Một lần Escape chỉ đóng lớp trên cùng.** Nếu bên dưới modal còn một popover, dropdown hoặc bảng chọn đang mở, lớp bên dưới không còn nhận phím này. Hộp thoại đóng trước, rồi lần nhấn Escape tiếp theo mới đóng lớp đó.

**Action bar.** Trong lúc hiển thị, `IActionBar` của React, Svelte và Blade đặt biến `--ispa-action-bar-offset` trên phần tử gốc bằng chiều cao của thanh cộng khoảng cách. Nhờ biến này, phần tử cố định ở đáy cửa sổ có thể nằm phía trên thanh. Nếu thanh đóng khi focus đang ở bên trong, focus quay về nơi trước đó.

**Tree không có dữ liệu.** Trong React, Svelte và Astro, `ITree` không có node nào nay hiện "No data". Nếu muốn dùng nội dung riêng, bạn truyền `empty`, còn trong Astro thì điền slot `empty`. Trong Blade, `<x-ispa::tree>` cũng như vậy và slot `empty` thay thế dòng chữ đó. Nếu trang của bạn đang tự hiện thông báo khi tree trống, hãy chuyển thông báo vào chỗ này để trang không hiện cùng lúc hai thông báo.

**Select bị disabled trong React.** `ISelect` bị disabled nay hiển thị đúng trạng thái disabled, và khung của nó có `aria-disabled`.

**Tóm tắt đánh giá.** Bản tiếng Anh nay ghi "1 star" và "1 review" trong React, React Native, Svelte, Astro và Blade, nên test nào đang khớp "1 stars" thì cần sửa. Nếu dùng bản dịch riêng, bạn nên bổ sung hai key `ispa.rating-summary.star` và `ispa.rating-summary.review`.

**File ngôn ngữ của Blade.** Các key `tree.empty`, `timepicker.next_day`, `timepicker.swapped`, `timepicker.end_before_start`, `rating_summary.review` và `rating_summary.star` là key mới. Nếu đã publish các file ngôn ngữ, bạn cần bổ sung những key này.

**Danh sách class của Alpine.** `dist/classes.txt` nay liệt kê thêm các class mà plugin bật tắt từ JavaScript. Nếu dự án làm theo hướng dẫn Blade thì không cần thay đổi gì.

**Form trong Vue: khi nào `finish` được phát.** `finish` chỉ được phát cho những giá trị đã đạt mọi rule. Nếu một giá trị thay đổi trong lúc kiểm tra, do người dùng gõ hoặc do trang hay một rule ghi vào, form sẽ kiểm tra lại mọi trường rồi mới trả kết quả, kể cả khi giá trị đó sau cùng trở lại như cũ. Vì vậy các rule, kể cả rule có hỏi server, có thể chạy nhiều hơn một lần trong một lần gửi. Form tự chạy thêm tối đa 10 lượt, không tính các lượt do người dùng gõ phím, và chờ các giá trị ngừng thay đổi trong tổng cộng 60 giây. Thời gian chạy rule được cộng thêm ngoài khoảng này.

**Form trong Vue: trang bắt buộc phải xử lý `outOfDate`.** Khi chạm giới hạn đó, hoặc khi có một giá trị không đọc hay không so sánh được, form phát `finishFailed` với `outOfDate: true`. Lúc này `errorFields` là `[]`, hoặc chứa những lỗi mà các rule đã báo tính đến thời điểm đó. Với `[]`, form không hiển thị gì: không có thông báo, tóm tắt lỗi để trống và focus không di chuyển. Vì vậy trang phải tự xử lý:

```vue
<script setup lang="ts">
import { reactive } from 'vue'
import { IButton, IForm, IFormItem, IInput, IToast, message, type ValidateErrorInfo } from '@ispa-tech/element-vue'

const model = reactive({ title: '' })
const rules = { title: [{ required: true }] }

function save(values: Record<string, unknown>) {
  // Send `values`, not `model`.
}

function onFinishFailed({ outOfDate }: ValidateErrorInfo) {
  // Refused fields show their messages in the form. With `outOfDate` the form may show nothing.
  if (outOfDate) message.warning('The form changed while it was being checked. Please submit again.')
}
</script>

<template>
  <i-toast />
  <i-form :model="model" :rules="rules" @finish="save" @finish-failed="onFinishFailed">
    <i-form-item label="Title" name="title"><i-input v-model="model.title" /></i-form-item>
    <i-button native-type="submit" variant="primary">Save</i-button>
  </i-form>
</template>
```

**Form trong Vue: rule thay đổi giá trị nhận được.** `finish` trao các giá trị đang có trong model, cũng là những giá trị các rule đã kiểm tra. Trong một lần gửi, và trong một lời gọi `validate()` khi có lần gửi đang chờ, mỗi `validator` và `transform` nhận bản sao riêng của danh sách, object thuần hoặc ngày, nên những gì nó thay đổi trên bản sao đó sẽ bị bỏ. Muốn sửa một giá trị, bạn hãy ghi vào model, chẳng hạn `model.name = value.trim()`. `Map`, `Set` và instance của class không được sao chép.

**Form trong Vue: các lần gửi chồng lên nhau.** Mỗi lần gửi chỉ có một kết quả. Một lời gọi `validate()` chen vào không còn làm lần gửi thất bại với `outOfDate: true`, vì vậy trang nào lưu cả trong handler của `submit` lẫn trong `finish` thì nay sẽ lưu hai lần. Lần gửi mới hơn, `resetFields()` hoặc việc gỡ form sẽ kết thúc lần gửi đang chờ, và lần gửi đó không phát gì. Do đó, nếu trang tắt trạng thái loading trong `finish` và `finishFailed`, bạn cũng phải tắt trạng thái này khi reset form. Ngoài ra, `resetFields()` và việc gỡ form còn reject lời gọi `validate()` đang chờ của các trường đó với `outOfDate: true`.

## Bổ sung trong bản 2026.12.21

Phần này liệt kê những gì được bổ sung. Time range không dùng tùy chọn mới vẫn đổi chỗ hai giờ mà không hiện thông báo.

- `ITimeRangePicker` trong React và `ispaTimePicker` có `range` trong Alpine nhận thêm `allowOvernight` và `autoSwap`. Với `allowOvernight`, giờ kết thúc được phép nằm trước giờ bắt đầu và component hiện "Next day". Khi `autoSwap` là `true`, hai giờ được đổi chỗ và component hiện "Swapped", còn khi là `false` thì cặp giờ bị báo lỗi.
- `ISwitch` trong Svelte và Astro nhận thêm `textOff`. Thẻ `ispa-popconfirm` nhận câu hỏi có markup qua `<template data-part="title">` và `<template data-part="description">`.
- Các picker chọn ngày, giờ và khoảng trong React nhận `ref`, trỏ đến ô nhập đầu tiên.
- Trong Blade, `<x-ispa::embed :youtube-poster="false">` không tải ảnh của video từ i.ytimg.com. Nếu muốn áp dụng cho toàn bộ trang web, bạn dùng thiết lập `ispa-element.embed.youtube_poster`. Mặc định không đổi, ảnh vẫn được hiển thị.
- Trên development server (`NODE_ENV` là `development`), `IButton` của Vue và React cảnh báo trong console khi gặp `variant` hoặc `size` không có trong thư viện. Khi chạy test và ở bản build production thì không có cảnh báo.
- Khi Windows bật forced colours (chế độ tương phản cao), button, ô nhập văn bản, select, dialog, checkbox, radio, switch, slider, thanh tiến trình, tab và segmented vẫn hiện rõ đường viền và trạng thái trong Vue, React, HTML thuần và CSS đã biên dịch. Giao diện ở chế độ màu thông thường không thay đổi.

## Hạn chế đã biết trong bản 2026.12.21

- Trên Firefox, khi nhấn Shift+Tab từ phần tử đầu tiên của hộp thoại trên cùng, focus sẽ ra khỏi hộp thoại đó trong một bước. Đây là cách xử lý của chính trình duyệt đối với `<dialog>` dạng modal.
- Trường hợp các hộp thoại mở chồng lên nhau đã được kiểm thử tự động trên Chromium, Firefox và WebKit, nhưng chưa được kiểm thử trên Safari cài trên máy, trên iOS hay với VoiceOver.
- Khi một khoảng giờ bị báo lỗi, React và Vue vẫn gửi giá trị bắt đầu trong form gốc của trình duyệt, còn các adapter khác không gửi giá trị nào.

**Lưu ý cho người viết test.** Có trường hợp test Playwright cần bấm vào một phần tử trong hộp thoại mà markup của hộp thoại này lại nằm trong một hộp thoại khác đang `inert`. Khi đó, bạn phải bấm bằng `page.mouse`, vì Playwright coi mọi thứ bên trong một phần tử `inert` là inert, còn trình duyệt thì không.

## Bổ sung trong bản 2026.12.22

Bản này không thay đổi component nào và bạn không cần sửa mã. Những phần mới dành cho coding agent và cho các công cụ đọc dữ liệu component, xem trang [Sử dụng iSPA Element với AI Agent](/guides/ai-agents).

- Registry trong `@ispa-tech/element-contracts` nay có dữ liệu cho contract của mọi component trên sáu adapter web, trong khi trước đây chỉ có chín component.
- `registry/catalog.json` là file cần đọc đầu tiên. `registry/lookup.json` giúp tìm component từ một tên bất kỳ của nó, còn `registry/groups.json` chứa cách chia nhóm.
- Mỗi mục cho biết các tên trong đó đã được đối chiếu đến mức nào.
- Repository của thư viện có agent skill dành cho Claude Code và Codex.

**Đối với công cụ đọc registry.** Số schema vẫn là 1, nhưng có hai điểm có thể làm lỗi những công cụ kiểm tra chặt: `example` có thể là `null`, và các handler gốc như `onclick` của Svelte đã chuyển từ `api.events` sang `api.native_handlers`. Một số giá trị sai trong các mục cũ đã được sửa.

## Bổ sung trong bản 2026.12.23

Bạn không cần sửa mã, nhưng một số màn hình và test có thể khác trước:

- Stat tile đặt ký hiệu tiền tệ đúng bên theo cách viết của từng ngôn ngữ, ví dụ `$187,268`, trên mọi adapter. Số âm được viết là `-$187,268`.
- Trong drawer có `extra` ở phần đầu, nút cuối cùng không còn nằm dưới nút đóng.
- Checkbox chọn dòng của bảng React được căn giữa theo dòng, và tên dành cho trình đọc màn hình có kèm nội dung của dòng, ví dụ "Select row: Pear".
- `IFormItem` trong Vue gắn nhãn với ô nhập cả khi nằm ngoài `IForm`. Nếu một form item có nhiều ô nhập, chúng trở thành một nhóm mang tên của nhãn.
- Trong Blade, nhãn của form item được nối với cả thẻ select thường.

**Kiểu dữ liệu trong Vue.** `@ispa-tech/element-vue` export thêm `FormRule`, `NamePath`, `TableColumn` và `MenuClick`:

```ts
import type { FormRule, TableColumn } from '@ispa-tech/element-vue'
```

**Lưu ý cho người viết test.** Nếu test tìm checkbox chọn dòng của bảng React bằng đúng tên "Select row", bạn cần cập nhật lại. Các snapshot có số tiền cũng vậy.

**Đối với coding agent.** Skill tìm được component từ mô tả bằng tiếng Anh hoặc tiếng Việt, nhận biết các lỗi thường gặp, và có sẵn quy trình cùng 20 mẫu màn hình. Registry đối chiếu 30 component giữa các adapter, trước đây là 14. Xem trang [Sử dụng iSPA Element với AI Agent](/guides/ai-agents).

## Thay đổi trong bản 2026.12.24

Không có prop, event hay slot nào bị gỡ bỏ. Bạn có thể nhận thấy những thay đổi sau trong cách hoạt động:

**Ngày và giờ gõ tay trong Vue.** Khi ô đang hiển thị nội dung không phải là ngày, ví dụ `31/02/2027`, form không còn gửi ngày cũ đi. `IForm` chặn lần gửi và `validate()`, `finishFailed` cho biết trường nào bị lỗi kèm lý do, và trường đó nhận focus. Form gửi theo cách mặc định của trình duyệt cũng bị chặn tương tự. Khoảng ngày để trống một đầu cũng bị báo lỗi. Cách xử lý này áp dụng cả khi form item không có rule nào. Nếu trang lưu dữ liệu mà không dùng form, bạn có thể lắng nghe event mới `textError`.

**Bấm ra ngoài picker trong Vue.** Nội dung đã gõ nay được đọc và ghi nhận, trong khi trước đây bị bỏ đi và giá trị cũ được trả lại. Phím Escape vẫn trả lại giá trị cũ. Nếu bảng chọn cần bấm **OK** mà người dùng chưa bấm, lựa chọn trong bảng vẫn bị bỏ.

**Phần của ngày mà định dạng không hiển thị.** Khi người dùng gõ vào picker, phần này nay được giữ theo giá trị hiện có, ở mọi adapter web. Ví dụ, khi gõ `6 May` trên một ngày của năm 2024 với định dạng `D MMM`, ngày vẫn thuộc năm 2024, và giờ gõ tay vẫn giữ nguyên ngày. Trước đây, picker lấy năm hoặc ngày của hôm nay thay vào. Khi chưa có giá trị, picker vẫn dùng ngày hôm nay.

**Số dòng mỗi trang trong Blade.** Sau khi người dùng chọn số dòng mới, danh sách chuyển về trang 1. Bạn dùng `keep-on-resize="page"` để giữ số trang, hoặc `"item"` để giữ mục đầu tiên đang hiển thị. Mặc định của các adapter khác không đổi và có thể điều chỉnh bằng `keepOnResize`.

**Nút tròn chỉ có icon.** Trước đây chiều rộng của nút lớn hơn chiều cao, còn nay nút là hình tròn đúng nghĩa, kể cả khi đang loading. Nếu từng đặt chiều rộng để khắc phục, bạn có thể bỏ phần đó. Trong HTML thuần, hãy thêm class `ispa-button--icon-only`.

**`parseDate` của package core.** Hàm đọc được tên tháng, và báo lỗi khi nội dung có thể hiểu thành hai ngày khác nhau, ví dụ `111 2026` với định dạng `DM YYYY`.

Các tính năng mới trong bản này:

- Vue: hiển thị [lỗi từ server](/guides/server-errors) tại các trường của form, `afterClose` cho `confirm()` và `headingLevel` cho `IResult`.
- React: `IToast` cùng `message`, `IConfirm` cùng `confirm()`, `IThemeSwitch`, `okType` cho `IModal`, `sortOrder` và `defaultSortOrder` cho các cột của `ITable`.
- Coding agent: registry đối chiếu 53 component giữa các adapter và skill có 23 mẫu màn hình.

Nếu dùng bản dịch riêng, bạn hãy bổ sung `ispa.datepicker.choose`, `ispa.rangepicker.incomplete` và `ispa.timepicker.incomplete`.

## Thay đổi trong bản 2026.12.25

Không có prop, event hay slot nào bị gỡ bỏ. Tuy nhiên, bản này tập trung vào dữ liệu mà form gửi đi nên có một số thay đổi trong cách hoạt động. Bạn hãy đọc danh sách dưới đây trước khi nâng cấp, và nâng cấp cùng lúc mọi package iSPA Element của dự án. Với Blade, đó là package Composer `ispa-tech/element-blade` và script npm `@ispa-tech/element-alpine`. Nếu view mới đi với script cũ, hoặc ngược lại, các lỗi cũ vẫn còn.

### Date picker và time picker

- **Bấm ra ngoài sẽ xác nhận lựa chọn.** Phần này áp dụng cho các picker cần bấm **OK** (khoảng ngày hoặc ngày có `show-time`, giờ, khoảng giờ). Trước đây, khi người dùng bấm ra ngoài thì lựa chọn bị bỏ. Nay cú bấm ở bất kỳ đâu bên ngoài, kể cả vùng trống của trang, xác nhận lựa chọn nếu đã đầy đủ và hợp lệ, rồi mới có tác dụng như bình thường. Nếu mới có một nửa cặp giá trị, nội dung ở lại trong ô kèm lý do và form không được gửi. Phím Escape vẫn trả lại giá trị cũ. Nút Cancel của trang chỉ trả lại giá trị cũ khi chính nó ghi lại giá trị đó. Thao tác cuộn trang trên màn hình cảm ứng không ảnh hưởng đến bảng chọn đang mở.
- **Ngày không đọc được sẽ chặn lần gửi**, ở Vue, React, Svelte, Astro, HTML thuần, Alpine và Blade. Nội dung như `31/02/2027`, ngày không được phép chọn hoặc khoảng chỉ có một đầu vẫn nằm trong ô kèm lý do, và giá trị cũ không được gửi thay, kể cả khi form có `novalidate`. Nếu trang gửi dữ liệu mà không dùng form, bạn cần lắng nghe lý do qua `textError` (Vue), `onTextError` (React), `ontexterror` (Svelte), event `ispa:text-error` (HTML và Astro) hoặc `text-error` (Alpine và Blade), và chỉ lưu khi lý do là chuỗi rỗng.
- Nếu bạn đã publish view Blade của bốn picker, các view này vẫn chặn được form nhưng không hiện thông báo, nên cần publish lại. View upload đã publish cũng vậy, vì khi thiếu dòng mới, view chỉ báo lý do tệp đang tải lên trong vùng thông báo lỗi của nó.

### Các trường khác

- **Tag đã gõ được giữ lại.** Trong select có `mode="tags"` (Vue và Blade), đoạn chữ đã gõ mà chưa nhấn Enter sẽ trở thành tag khi người dùng rời khỏi ô, và khi gửi form. Phím Escape bỏ đoạn chữ đó.
- **Ô nhập màu báo lỗi khi nội dung sai.** Khi gửi, form Vue đọc nội dung đang gõ của `IColorInput` và `IInputNumber`. Nếu nội dung không phải là màu, lần gửi bị chặn, trong khi trước đây màu cũ vẫn được gửi đi.
- **Tree và chip group giữ lại key lạ.** Trong Vue, React, Svelte và React Native, key đã chọn mà node hoặc option chưa được tải vẫn nằm trong giá trị. Vì vậy, key mà server đã xóa sẽ được gửi lại ở mỗi lần lưu. Nếu server không chấp nhận key lạ, bạn hãy loại chúng sau khi đã tải xong toàn bộ: `checked = checked.filter((key) => allKeys.has(key))`.

- **Upload trong Vue nêu tên những tệp bị bỏ.** Khi trang thay `fileList` bằng một danh sách khác trong lúc `beforeUpload` còn kiểm tra tệp, tệp đó không được thêm vào. Nay tên tệp hiện bên dưới component, và `reject` nhận tệp đó với lý do `replaced`. Nếu trang tải danh sách tệp muộn, bạn hãy đặt upload ở trạng thái disabled cho đến khi có danh sách.

### Form trong Blade

- **Form không gửi được khi tệp còn đang tải lên**, với upload có `action`. Trước đây form được gửi mà không kèm tệp. Nút có `formnovalidate` vẫn gửi được.
- **Reset khôi phục cả giá trị của Alpine.** Reset nay đưa mọi ô nhập về giá trị ban đầu, kể cả giá trị đến từ `x-model`. Handler `reset` của trang chạy trước, và những gì nó ghi được giữ lại, với điều kiện giá trị đó khác giá trị mà ô nhập đang giữ. Nếu muốn xóa form trong mọi trường hợp, bạn hãy dùng một nút không phải là nút reset.

### Tìm kiếm trên server

Khi các tùy chọn lấy từ server, component không còn đưa kết quả của từ khóa cũ ra như kết quả của từ khóa mới. Để được như vậy, bạn hãy truyền `optionsFor` (`options-for` trong Vue), tức là từ khóa mà các tùy chọn đang có thuộc về. Chỉ khi có prop này, component mới nhận biết được cả kết quả về muộn, request thất bại và khoảng chờ trước khi gửi request. Nếu không có, component chỉ so sánh được các mảng nhận vào. Xem trang [select](/components/select).

### Giao diện sáng và tối

Khi người dùng chọn giao diện ở một tab, các tab khác đang mở của trang web nay cũng đổi theo. Công tắc đang theo hệ điều hành không còn ghi `system` đè lên lựa chọn đã thực hiện ở tab khác.

### Chuỗi mới

Nếu dự án có bản dịch riêng, hoặc đã publish file ngôn ngữ của Blade, bạn cần bổ sung các key sau bằng tiếng Anh và tiếng Việt: `toast.label`, `datepicker.blocked`, `datepicker.invalid`, `datepicker.choose`, `rangepicker.incomplete`, `timepicker.invalid`, `timepicker.incomplete`, `upload.wait` và `upload.cancel`. Ở các package web ngoài Blade, key có thêm tiền tố `ispa.`. Riêng Vue còn có `ispa.upload.rejected_replaced`.

### Thay đổi khác có thể nhận thấy

- Trong Vue và Blade, tùy chọn có mô tả được đặt tên là "Binh Tran binh.tran", không còn dấu phẩy. Test nào tìm đúng tên cũ thì cần sửa.
- Khi có thông báo toast, Vue, React và Blade đặt chúng trong một vùng tên "Thông báo" (tiếng Anh là "Messages").
- `ITable` của React quay về trang 1 khi cách sắp xếp thay đổi.

### Tính năng mới trong bản này

- Blade: [`send-once`, `form-key` và `error-bag`](/getting-started/blade#form-va-hop-thoai-khi-dang-luu) trên `x-ispa::form`, `@ispaCell` trong table, và `opener` trên modal và drawer.
- React: `onSearch`, `filterOption` và `optionsFor` trên `ISelect`, và `afterClose` cho `confirm()`.
- Coding agent: skill có thêm các hướng dẫn ngắn cho trường hợp gửi hai lần, form trùng tên trường, component trong ô của bảng và một số trường hợp khác. Agent tìm được các hướng dẫn này bằng từ khóa tiếng Anh hoặc tiếng Việt.

### Giới hạn đã biết

`form.submit()` trong script và nút có `formnovalidate` bỏ qua các bước kiểm tra nói trên. `send-once` và nút đang loading giúp server tránh được phần lớn các cú bấm đúp, nhưng không bảo đảm idempotency. Vì vậy, ở những nơi một yêu cầu trùng gây thiệt hại, server phải tự từ chối.

## Ngừng khuyến nghị

`variant="danger"` trên button đã ngừng được khuyến nghị từ bản 2026.12.17. Với thao tác có tính phá hủy, bạn hãy dùng prop `danger`: `<i-button danger>`. Giá trị cũ vẫn hoạt động.
