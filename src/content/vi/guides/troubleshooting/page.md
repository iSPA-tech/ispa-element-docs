---
title: Xử lý sự cố
description: Những lỗi dễ mắc nhưng khó nhận ra khi dùng iSPA Element, kèm nguyên nhân và cách sửa.
---

Trang này tập hợp những lỗi bạn có thể gặp với các phiên bản đã phát hành, mỗi mục nêu nguyên nhân trước rồi đến cách sửa. Để tìm nhanh, bạn hãy tìm trong trang đúng dòng chữ đang thấy trên màn hình hoặc trong console.

Trước khi đi vào từng lỗi, hãy kiểm tra hai điểm hay gây lỗi nhất: mọi package iSPA Element phải có [cùng số phiên bản](#hai-package-i-spa-element-khac-so-phien-ban), và CSS dành cho [framework bạn dùng](/getting-started/packages) phải được nạp.

## Component hiển thị nhưng không có style

**Vue.** Tailwind chỉ tạo những class mà nó tìm thấy trong mã nguồn, nên bạn cần khai báo package là một nguồn trong file CSS đầu vào. Đường dẫn được tính từ chính file CSS đó:

```css
@source "../node_modules/@ispa-tech/element-vue/dist";
```

**Blade.** Các view của package và plugin Alpine là hai nguồn riêng. Các class trong hộp thoại của `$ispaConfirm` được gán từ JavaScript, nên nếu thiếu nguồn thứ hai, hộp thoại sẽ nằm ở góc trang, bị hẹp và có lớp nền rất mờ:

```css
@source "../../vendor/ispa-tech/element-blade/resources/views";
@source "../../node_modules/@ispa-tech/element-alpine/dist/classes.txt";
```

Trước bản 2026.12.28, ô chọn ngày vẫn xếp các ngày thành một cột dù đã có hai dòng này, khi đó bạn hãy cập nhật package.

Đường dẫn được tính từ `resources/css/app.css`. Vì Laravel lưu lại các view đã biên dịch, trang có thể vẫn hiển thị đúng nhờ bản build cũ dù dòng `@source` đang sai. Để chắc chắn, hãy chạy `php artisan view:clear` trước khi build rồi kiểm tra lại.

**React.** Toàn bộ style nằm trong một file CSS mà ứng dụng chỉ cần import một lần ở file đầu vào: `import '@ispa-tech/element-css/all.css'`. Nếu bạn import component từ `@ispa-tech/element-react/styled`, hãy nạp `tokens.css` ở đó thay cho file này.

**HTML thuần.** Với `@ispa-tech/element-html`, toàn bộ style nằm trong một file `element.css`, nên trước tiên hãy kiểm tra xem trang đã nạp file này chưa. Nếu chỉ dùng `@ispa-tech/element-css`, mỗi component dùng qua class, ví dụ `class="ispa-pagination"`, có một file riêng là `@ispa-tech/element-css/<name>.css`. Bạn cần thêm script của `@ispa-tech/element-html` khi dùng các custom element như `<ispa-dialog>`. Một số component dùng qua class cũng cần script này, cụ thể là nút đóng của alert, tag hoặc badge, các nút trong ô nhập, toggle button và trạng thái đang xử lý để chặn lần bấm thứ hai.

## Tailwind CSS 3 dừng ở `@layer base`

Quá trình build dừng lại với thông báo "`@layer base` is used but no matching `@tailwind base` directive is present".

**Nguyên nhân.** CSS đã biên dịch sẵn của thư viện, đến bản 2026.12.27, dùng `@layer base`, một cascade layer của CSS, nhưng Tailwind CSS 3 lại hiểu đó là tên riêng của mình.

**Cách sửa.** Cập nhật lên bản 2026.12.28 trở lên, vì các file biên dịch sẵn từ bản này build được với Tailwind CSS 3. Nếu chưa cập nhật được, bạn hãy để file này nằm ngoài quá trình build bằng cách chép `node_modules/@ispa-tech/element-css/dist/all.css` vào thư mục public của site rồi nạp bằng thẻ `<link>`. Riêng package Vue và Blade thì bắt buộc phải có Tailwind CSS 4.2.

## `<i-button>` hiện ra như văn bản thường, console báo "Failed to resolve component"

Vue không nhận ra thẻ này vì component chưa được đăng ký: plugin chưa được cài, hoặc tên thẻ bị gõ sai (`<i-buton>`). Trong trường hợp đó, Vue vẫn render ra một phần tử không xác định và chỉ cảnh báo ở môi trường development.

Bạn có thể import component theo tên ngay trong file dùng nó, hoặc cài plugin một lần cho cả ứng dụng:

```ts
import { IButton } from '@ispa-tech/element-vue'
```

Import theo tên còn giúp bundle nhỏ hơn. Trong ví dụ `vue-admin-list`, phần JavaScript nặng 812 kB khi dùng plugin và chỉ 319 kB khi import theo tên, tính trước khi nén (với gzip là 246 kB và 102 kB, đo ở phiên bản 2026.12.17).

## Button hiển thị sai kiểu mà không có cảnh báo

`variant`, `size` và `shape` có kiểu là chuỗi, nên một giá trị sai vẫn qua được bước kiểm tra kiểu và bước build. Từ bản 2026.12.21, khi chạy development server, Vue và React sẽ cảnh báo trong console nếu gặp `variant` hoặc `size` không có trong thư viện.

| Bạn viết | Kết quả hiển thị | Nên viết |
|---|---|---|
| `variant="nonsense"` | Kiểu màu xám | Một variant có trên [trang button](/components/button) |
| `size="small"`, `size="large"` | Kích thước base (32px) | `xs`, `sm`, `base`, `md` hoặc `lg` |
| `type="primary"` | Kiểu mặc định, vì `type` không phải là prop | `variant="primary"` |
| `html-type="submit"` | Không có tác dụng, vì thuộc tính bị bỏ qua | `native-type="submit"` |

Hai dòng cuối là cách viết quen thuộc của Ant Design Vue. Package `@ispa-tech/element-codemod` có thể tự chuyển đổi những chỗ này.

## Gọi `message` hoặc `confirm` nhưng không thấy gì

**Nguyên nhân.** Ứng dụng chưa có component dùng để hiển thị chúng. Khi đó lệnh gọi không có tác dụng mà console cũng không báo gì.

**Cách sửa.** Với Vue và React, đặt `<IToast />` và `<IConfirm />` một lần ở gần gốc của ứng dụng. Với Blade, đặt `<x-ispa::toast />` và `<x-ispa::strings />` vào layout.

## Hộp thoại không mở hoặc không đóng

| Hiện tượng | Nguyên nhân | Cách sửa |
| --- | --- | --- |
| React: hộp thoại vẫn mở sau khi bấm Cancel, Escape hoặc OK | Modal và drawer không bao giờ tự đóng | Đổi `open` trong `onClose`, và đổi trong `onOk` sau khi xử lý xong |
| Vue: bấm OK mà hộp thoại không đóng, hoặc không còn cách nào đóng được | `confirm-loading` vẫn là `true` | Đặt lại thành `false` khi yêu cầu kết thúc, kể cả khi thất bại |
| Blade: bấm button nhưng không có gì xảy ra | Button nằm ngoài mọi component Alpine | Thêm `x-data` vào button, và dùng `id` của hộp thoại trong `$dispatch('ispa-dialog-open', { id: '…' })` |
| Blade: hộp thoại đóng trước khi yêu cầu hoàn tất | Nút OK đóng hộp thoại ngay khi bấm | Truyền promise vào `$event.detail.wait(…)`, xem [Form và hộp thoại khi đang lưu](/getting-started/blade#form-va-hop-thoai-khi-dang-luu) |
| Blade: sau khi dữ liệu bị từ chối, trang hiện lại nhưng không có hộp thoại | Trang được tải lại với hộp thoại đang đóng | Đặt `:open`, như trong [CRUD đầu tiên với Laravel Blade](/guides/first-crud-blade#6-viet-hop-thoai) |

## Bảng lấy bản ghi từ server không có phân trang, hoặc phân trang sai

**Nguyên nhân.** Khi không có `total`, bảng coi số bản ghi nhận được là toàn bộ danh sách và tự chia trang từ đó. Vì vậy, nếu server trả về mười bản ghi thì bảng chỉ có một trang.

**Cách sửa.** Truyền cho bảng `total`, số trang hiện tại và số dòng mỗi trang, rồi tải bản ghi mỗi khi người dùng chuyển trang. Trong Vue:

```html
<ITable :columns="columns" :data-source="rows" row-key="id"
  :pagination="{ current: page, pageSize: 20, total }" @change="({ current }) => load(current)" />
```

Cách khác là tắt phần phân trang của bảng bằng `:pagination="false"` rồi đặt một `IPagination` bên dưới, như trong [các bài hướng dẫn](/guides/first-crud-vue). Với Blade, bạn truyền thẳng paginator vào `data-source`.

Khi bộ lọc thay đổi, hãy tải lại từ trang 1. Nếu không, người dùng có thể đang ở trang 4 của một danh sách chỉ còn một trang.

## Test tìm thấy hai phần tử theo nhãn của select

**Nguyên nhân.** Từ bản 2026.12.28, danh sách đang mở của select mang cùng tên với trường của nó. Vì vậy, `getByLabel('Country')` của Playwright tìm thấy cả trường lẫn danh sách.

**Cách sửa.** Tìm đúng trường bằng `getByRole('combobox', { name: 'Country' })`.

## Ngày bị lệch một ngày

**Nguyên nhân.** Ngày đã bị chuyển thành một thời điểm theo giờ UTC, do dùng `toISOString()` hoặc `new Date('2027-03-01')`.

**Cách sửa.** Luôn giữ ngày dưới dạng chuỗi `2027-03-01`. Xem [Ngày và giờ](/guides/dates).

## Tải lại trang thì gặp lỗi 404

**Nguyên nhân.** Ứng dụng tự xử lý đường dẫn trong trình duyệt, còn trên server không có file nào tên là `/members`.

**Cách sửa.** Cấu hình để web server trả về `index.html` cho những địa chỉ mà nó không biết. Development server của Vite đã tự làm như vậy, nên lỗi này chỉ lộ ra sau khi bạn đưa ứng dụng lên mạng.

## Laravel trả lời 419 cho `fetch`

**Nguyên nhân.** Yêu cầu gửi đi thiếu CSRF token.

**Cách sửa.** Gửi chính form đó bằng `new FormData(form)`, vì `<x-ispa::form>` đã ghi sẵn token vào form. Nếu yêu cầu không đi kèm form nào, hãy đặt `<meta name="csrf-token" content="{{ csrf_token() }}">` vào layout và gửi giá trị này trong header `X-CSRF-TOKEN`.

## Thông báo của trình duyệt hiện ra thay cho thông báo của form

Nếu trong form có ô nhập gốc của trình duyệt mang `type="email"` hoặc `required`, trình duyệt sẽ kiểm tra trước và hiện thông báo của riêng nó, theo ngôn ngữ của trình duyệt. Lúc này form không được gửi và `finishFailed` cũng không được phát, nên thông báo trong các rule của bạn không bao giờ hiện ra.

Để tránh điều đó, hãy thêm `novalidate` vào form. Thư viện sẽ tự kiểm tra các rule, hiện thông báo của bạn bên dưới trường và gắn thông báo với trường để trình đọc màn hình đọc được:

```html
<i-form :model="model" :rules="rules" novalidate @finish="save">
```

Dù có hay không có `novalidate`, dữ liệu sai đều không được gửi đi.

## Trường số bắt buộc báo là đang trống, và form không được gửi

Lỗi này chỉ có ở package Vue, từ bản 2026.12.11 đến 2026.12.18. Nếu form item có `label` hoặc `name` và rule chỉ ghi `required`, mọi giá trị không phải văn bản đều bị báo lỗi, gồm số, boolean, danh sách, ngày và object. Rule ghi `required: false` cũng gặp lỗi tương tự. Form item khi đó hiện thông báo của rule, hoặc "is not a string", dù trường đã có giá trị.

Lỗi đã được sửa từ bản 2026.12.19. Trong lúc chưa nâng cấp được, bạn hãy khai báo thêm kiểu của giá trị trong rule:

```ts
discount: [{ required: true, type: 'number', message: 'Enter a discount' }]
```

Với các kiểu giá trị khác, dùng `type: 'boolean'`, `'array'`, `'date'` hoặc `'object'`.

## Gửi form mà không có gì xảy ra

Từ bản 2026.12.21, form trong Vue có thể dừng giữa chừng một lần gửi. Khi đó form phát `finishFailed` với `outOfDate: true`, và nếu chưa rule nào báo lỗi thì `errorFields` là `[]`, nên trên form không hiện gì cả. Nguyên nhân thường gặp là một rule làm thay đổi giá trị của trường ở mọi lượt kiểm tra, ví dụ ghi vào model một bộ đếm, thời gian hoặc `status = 'checking'`. Lần gửi cũng dừng như vậy khi có một giá trị không đọc hoặc không so sánh được, do getter hoặc `format()` bên trong ném lỗi. Trong trường hợp này, console sẽ cho biết đó là lỗi gì.

Bạn nên để những trạng thái như vậy bên ngoài các trường của form, đồng thời xử lý event này:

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

## Khoảng ngày hoặc khoảng giờ gõ tay bị đổi chỗ với giá trị cũ

Lỗi này có ở các phiên bản đến 2026.12.19, trong range picker và trong time range picker có bật tự đổi chỗ hai giờ. Giả sử bạn gõ một khoảng mới đè lên khoảng cũ, với giá trị bắt đầu nằm sau giá trị kết thúc cũ (hoặc giá trị kết thúc nằm trước giá trị bắt đầu cũ). Ngay khi bạn nhấn Enter, hai đầu bị đổi chỗ, nên giá trị cũ nằm vào đúng chỗ của giá trị vừa gõ.

Hãy nâng cấp lên 2026.12.21 trở lên. Từ bản này, giá trị gõ trước sẽ chờ trong ô của nó cho đến khi bạn gõ nốt giá trị còn lại.

## Rule của form lỗi trong Vitest với thông báo "Schema is not a constructor"

Lỗi này có ở các phiên bản đến 2026.12.17 và hết khi bạn nâng cấp lên 2026.12.18 trở lên. Nếu chưa nâng cấp được, hãy khai báo inline cho các package trong cấu hình Vitest:

```ts
test: { server: { deps: { inline: [/@ispa-tech/] } } }
```

## Phím Enter chọn hoặc lưu ngay khi đang gõ tiếng Việt

**Nguyên nhân.** Với Telex, pinyin và các bộ gõ tương tự, người dùng có thể nhấn Enter để chốt từ đang gõ. Các bản đến 2026.12.25 có thể hiểu nhầm đó là Enter dành cho trang, rồi chọn một mục, thêm tag, lưu hoặc tìm kiếm.

**Cách sửa.** Cập nhật lên bản 2026.12.26 trở lên. Nếu tự viết hàm xử lý phím, bạn cũng cần bỏ qua lần nhấn Enter này. Riêng Safari gửi phím sau khi từ đã được chốt, nên phải kiểm tra thêm key code:

```ts
if (event.isComposing || event.keyCode === 229) return
```

## Tìm kiếm bắt đầu chậm, hoặc không bắt đầu, trên điện thoại

**Nguyên nhân.** Nhiều bàn phím điện thoại ghép chữ cho mọi từ, kể cả từ tiếng Anh, nên trong lúc người dùng đang gõ, đoạn chữ vẫn được coi là chưa hoàn chỉnh. Từ bản 2026.12.26, select, auto-complete và cascader của Vue, React và Blade gọi `search` khi từ đã gõ xong, hoặc khi chữ không đổi trong 400 ms. Vì vậy, kết quả đến chậm một chút là bình thường.

Riêng `IInput` của Vue không phát giá trị, `input` hay `change` cho đến khi từ được gõ xong, nên phần tìm kiếm gắn với ô này cũng phải đợi đến lúc đó mới chạy.

**Cách sửa.** Nếu danh sách lựa chọn lấy từ server, hãy dùng event `search` của [select](/components/select) hoặc [auto-complete](/components/auto-complete) thay cho phần tìm kiếm tự viết. Còn nếu vẫn tự viết, bạn đừng chỉ đợi `compositionend`, vì người dùng dừng giữa chừng một từ sẽ không thấy kết quả nào. Hãy tìm cả khi chữ không đổi trong một khoảng thời gian ngắn.

## `await form.validate()` reject với thông báo "Vui lòng nhập xong ô này trước"

**Nguyên nhân.** Từ bản 2026.12.26, hàm này reject khi ô đang được focus trong form Vue còn chứa nội dung chưa trở thành giá trị, chẳng hạn một số ngoài giới hạn, một chuỗi không phải là số, một màu chưa được nhận hoặc một tag chưa nhập xong. Nếu hàm resolve trong tình huống đó, bạn sẽ nhận phải giá trị cũ. Nội dung đang gõ được giữ nguyên và ô không hiện lỗi. Thông báo tiếng Anh là "Finish typing in this field first".

**Cách sửa.** Hãy hiểu lần reject này là "chưa xong" và khoan lưu dữ liệu. Thông tin về ô đó nằm trong `errorFields`:

```ts
try {
  const values = await form.value.validate()
  await save(values)
} catch {
  // Nothing to save yet.
}
```

Nếu muốn lưu đúng những gì người dùng đã gõ, hãy dùng thao tác gửi form, vì khi gửi, form sẽ đọc nội dung đang gõ trước. Dòng thông báo này có khóa là `ispa.form.unfinished`.

## Hai package iSPA Element khác số phiên bản

**Nguyên nhân.** Có một package được cập nhật riêng. Các package trong cùng một bản phát hành mang chung một số và được viết để chạy cùng nhau. Chẳng hạn, `@ispa-tech/element-react` yêu cầu `@ispa-tech/element-css` đúng bằng phiên bản của nó, nên khi hai số lệch nhau, npm sẽ dừng và báo `ERESOLVE`. Còn nếu view Blade của bản này chạy với script của bản khác, các lỗi cũ có thể vẫn còn.

**Cách sửa.** Đưa mọi package về cùng một số phiên bản. Từ bản 2026.12.26, bạn có thể dùng công cụ sau để tìm chỗ lệch và ghim lại, xem [Nâng cấp](/guides/upgrading#nang-cap-bang-cong-cu):

```bash
npx @ispa-tech/element-codemod check
```

Riêng package Composer `ispa-tech/element-blade` thì công cụ chỉ báo cáo. Bạn tự đổi bằng lệnh `composer require ispa-tech/element-blade:<version>`.

