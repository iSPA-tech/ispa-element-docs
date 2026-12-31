---
title: Bắt đầu với Vue
description: Cài adapter Vue 3, các design token và dòng source của Tailwind.
---

Package Vue có đủ mọi component: {% component-count platform="vue" /%}. Package cần Vue 3.5 trở lên và Tailwind CSS 4.2 trở lên. Từ bản 2026.12.27, component cũng render được trên server, như với Nuxt. Phần kiểm tra dùng bộ render server của Vue, rồi để một trang trên trình duyệt tiếp nhận HTML đó. Một ứng dụng Nuxt đầy đủ thì chưa được kiểm tra.

Trang này giải thích cách thiết lập và các tùy chọn. Để xây dựng cả một trang từ thư mục trống, hãy làm theo [CRUD đầu tiên với Vue](/guides/first-crud-vue).

## Cài đặt

```bash
npm install --save-exact @ispa-tech/element-vue @ispa-tech/element-tokens dayjs
```

Các ô chọn ngày cần `dayjs`.

Với ứng dụng, `--save-exact` ghi đúng một phiên bản vào `package.json`; hãy commit cả lockfile. Số phiên bản được đặt theo ngày tháng, không phải semantic version: khoảng `^` sẽ nhận mọi bản phát hành sau đó trong cùng năm, kể cả bản có thay đổi hành vi. Khi nâng cấp, hãy nâng tất cả package iSPA Element cùng lúc, sau khi đã đọc [Nâng cấp](/guides/upgrading).

## Thiết lập Tailwind

Các component mang phần định dạng dưới dạng class tiện ích của Tailwind. Vì vậy Tailwind cần quét được package này. Nếu dự án chưa có Tailwind, hãy chạy `npm install --save-dev tailwindcss @tailwindcss/vite` và thêm plugin vào `vite.config.ts`:

```ts
import tailwindcss from '@tailwindcss/vite'
import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'

export default defineConfig({ plugins: [vue(), tailwindcss()] })
```

Trong file CSS chính, là `src/style.css` với dự án Vite mới, thêm:

```css
@import "tailwindcss";
@import "@ispa-tech/element-tokens";
@import "@ispa-tech/element-tokens/dark-variant.css";
@source "../node_modules/@ispa-tech/element-vue/dist";
```

Nếu dự án đã có trang và CSS riêng, hãy đọc [Dự án có CSS riêng](/getting-started/packages#du-an-co-css-rieng) trước, vì các dòng này làm thay đổi kiểu mặc định của các thẻ HTML.

Hãy sửa đường dẫn tương đối của dòng `@source` cho đúng với vị trí file CSS của bạn. Dòng này trỏ tới `dist/index.js` và `dist/classes.txt`. File thứ hai liệt kê mọi class Tailwind có trong mã nguồn component. Danh sách này do chính bộ quét của Tailwind tạo ra, nên các class được tạo từ binding và class map cũng không bị sót.

Dòng `dark-variant.css` giúp `dark:` của Tailwind đổi theo theme của trang, như giải thích ở phần [Dark mode](#dark-mode). Nếu dự án đã khai báo variant `dark` riêng, hãy bỏ dòng này.

Package không chèn CSS nào khi chạy.

## Dùng một component

Hãy import từng component theo tên, ngay trong component cần dùng. Bundler sẽ bỏ qua những component bạn không import.

```html
<script setup lang="ts">
import { IButton, IInput } from '@ispa-tech/element-vue'
import { ref } from 'vue'

const name = ref('')
const saving = ref(false)
</script>

<template>
  <IInput v-model="name" aria-label="Name" placeholder="Type a name" />
  <IButton variant="primary" :loading="saving">Save changes</IButton>
</template>
```

Trong template, `<IButton>` và `<i-button>` là cùng một component. Các trang component viết theo dạng thứ hai.

Mọi ô nhập liệu đều gắn giá trị bằng `v-model`, kể cả select. Nếu bạn quen Ant Design Vue, hãy lưu ý: mặc định, `v-model:value` không gây lỗi và cũng không có cảnh báo, nhưng giá trị không bao giờ được ghi lại. Khi bật [`checkUnknownProps`](/guides/vue-type-check), `vue-tsc` sẽ báo lỗi này.

Danh sách cột khai báo riêng cần được ghi kiểu. Nếu không, `align` và `fixed` trở thành chuỗi thường và bước kiểm tra kiểu sẽ báo lỗi:

```ts
import { type TableColumn } from '@ispa-tech/element-vue'

const columns: TableColumn[] = [{ title: 'Stock', dataIndex: 'stock', align: 'right' }]
```

Props, slot và event của từng component nằm trên trang riêng của component, trong mục [Component](/components). Các ví dụ chạy trực tiếp trên trang đó chính là những file mà cổng kiểm tra chất lượng chạy.

## Đăng ký mọi component

Plugin đăng ký tất cả component cùng lúc với tiền tố `i-`: `<i-button>`, `<i-input>`, `<i-table>`. Khi đó bạn không cần import trong từng component:

```ts
import { createApp } from 'vue'
import { IspaElement } from '@ispa-tech/element-vue'
import App from './App.vue'
import './style.css'

createApp(App)
  .use(IspaElement, { locale: () => 'en-US' })
  .mount('#app')
```

Đổi lại, bundle sẽ lớn hơn vì chứa mọi component. Với [một trang danh sách quản trị dùng 13 component](https://github.com/iSPA-tech/ispa-element/tree/main/examples/vue-admin-list), toàn bộ JavaScript của ứng dụng là 246 kB khi dùng plugin và 102 kB khi import theo tên (gzip, phiên bản 2026.12.17). Phần CSS như nhau.

## Tùy chọn

Bạn có thể bỏ qua bất kỳ tùy chọn nào. Khi dùng plugin, các tùy chọn là tham số thứ hai của `app.use`. Khi không dùng plugin, hãy tự cung cấp chúng:

```ts
import { ISPA_ELEMENT_CONFIG } from '@ispa-tech/element-vue'

app.provide(ISPA_ELEMENT_CONFIG, { locale: () => 'en-US' })
```

| Tùy chọn | Mục đích |
| --- | --- |
| `locale` | Hàm trả về mã locale hiện tại. Dùng để định dạng số và ngày trong `count`, `stat-tile` và `chart`. |
| `t` | Hàm `(key, fallback) => string` trả về chuỗi mặc định của component. Xem phần [Chữ hiển thị và ngôn ngữ](#chu-hien-thi-va-ngon-ngu). |
| `icons` | Bảng ánh xạ từ tên icon sang đường dẫn SVG. Package không kèm sẵn bảng icon, nên bạn cần đăng ký các icon mà ứng dụng dùng. |
| `router` | Đặt là `true` để `button` render `RouterLink` cho prop `to`, khi bạn đã cài vue-router. |

Các đường dẫn SVG trong ví dụ này lấy từ `@mdi/js`. Hãy cài package này bằng `npm install @mdi/js`.

```ts
import { mdiCheck, mdiHome } from '@mdi/js'

app.provide(ISPA_ELEMENT_CONFIG, {
  icons: { check: mdiCheck, home: mdiHome },
})
```

Sau đó `IIcon` vẽ icon theo tên. Prop `icon` của `IButton` nhận một component hoặc VNode, vì vậy hãy đặt icon đã đăng ký vào slot của nó:

```html
<script setup lang="ts">
import { IButton, IIcon } from '@ispa-tech/element-vue'
</script>

<template>
  <IButton><template #icon><IIcon icon="home" :size="16" /></template>Home</IButton>
</template>
```

## Chữ hiển thị và ngôn ngữ

Component có sẵn chữ tiếng Anh, chẳng hạn "Close" và "Today". Package còn có một gói chữ tiếng Anh và một gói chữ tiếng Việt. Mỗi gói được import riêng, nên bundle chỉ chứa gói bạn dùng:

```ts
import { ISPA_ELEMENT_CONFIG, textsOf } from '@ispa-tech/element-vue'
import vi from '@ispa-tech/element-vue/locale/vi'

app.provide(ISPA_ELEMENT_CONFIG, { locale: () => 'vi-VN', t: textsOf(vi) })
```

Nếu dùng plugin, hãy truyền các tùy chọn này vào `app.use(IspaElement, …)`.

Danh sách key nằm trong bảng Chuỗi văn bản trên trang của từng component. Muốn đổi một vài chữ, hãy sao chép gói chữ rồi ghi đè các key đó. Với key không có trong gói, component dùng chữ tiếng Anh của nó:

```ts
textsOf({ ...vi, 'ispa.modal.ok': 'Đồng ý' })
```

Với ứng dụng có nhiều ngôn ngữ, `t` đọc ngôn ngữ hiện tại và chữ trên trang đổi theo:

```ts
import en from '@ispa-tech/element-vue/locale/en'
import vi from '@ispa-tech/element-vue/locale/vi'
import { ref } from 'vue'

const packs = { en, vi }
export const language = ref<'en' | 'vi'>('en')

app.provide(ISPA_ELEMENT_CONFIG, {
  locale: () => (language.value === 'vi' ? 'vi-VN' : 'en-US'),
  t: (key, fallback) => textsOf(packs[language.value])(key, fallback),
})
```

## Thông báo, hộp thoại xác nhận và theme

`message` và `confirm` là các hàm gọi được từ bất kỳ đâu. Mỗi hàm cần một component hiển thị, đặt một lần ở gần gốc của ứng dụng. Nếu thiếu, màn hình không hiện gì và console cũng không báo gì.

```html
<script setup lang="ts">
import { IConfirm, IThemeSwitch, IToast } from '@ispa-tech/element-vue'
</script>

<template>
  <IToast />
  <IConfirm />
  <IThemeSwitch />
</template>
```

Khi dùng plugin, bạn viết `<i-toast />`, `<i-confirm />` và `<i-theme-switch />` mà không cần import.

Nút đổi theme ghi nhớ lựa chọn của người dùng. Hãy áp dụng lựa chọn đó trong file khởi động, trước khi mount ứng dụng:

```ts
import { applyTheme, readTheme } from '@ispa-tech/element-vue'

applyTheme(readTheme())
```

Adapter export hai hàm này từ bản 2026.12.26. Với bản cũ hơn, hãy import từ `@ispa-tech/element-core` và thêm package đó vào dependencies của bạn, cùng số phiên bản.

Component không tô màu nền cho trang. Hãy lấy màu từ token trong CSS của bạn:

```css
body {
  background: var(--color-bg);
  color: var(--color-ink);
}
```

## Form và hộp thoại khi đang lưu

Khi một nút gửi của form đang ở trạng thái `loading`, form không được gửi thêm lần nào: nút gửi khác, phím Enter trong ô nhập và `requestSubmit()` đều không có tác dụng. Lần bấm làm `loading` bật lên vẫn gửi form như bình thường. Nếu code của bạn bật `loading` để kiểm tra dữ liệu rồi tự gọi `requestSubmit()`, hãy tắt `loading` trước lệnh gọi đó.

Modal cũng hoạt động như vậy. Khi `confirm-loading` là true, nút OK ở trạng thái đang xử lý và người dùng không đóng được hộp thoại. Nếu yêu cầu thất bại, hãy đặt lại thành `false` và hiện lỗi; hộp thoại vẫn đang mở:

```html
<IModal v-model="open" title="Rename the tag" :confirm-loading="saving" @ok="save">
  <IInput v-model="name" aria-label="Name" />
</IModal>
```

**Nội dung đang gõ.** Ngày hoặc giờ không đọc được, và từ bản 2026.12.25 là cả nội dung màu sai, chặn lần submit của `IForm` kèm lý do tại trường. Lựa chọn trong picker đang mở được xác nhận khi người dùng bấm nút lưu. Trang [Ngày và giờ](/guides/dates) có thêm chi tiết.

**Lỗi từ server.** `IForm` hiện các lỗi của phản hồi 422 tại đúng trường, xem [Hiển thị lỗi từ server trong form](/guides/server-errors).

**Drawer** hoạt động như modal: `v-model` mở drawer. Hãy dùng modal cho một câu hỏi hoặc form ngắn, và dùng drawer khi có nhiều trường hơn hoặc khi cần xem chi tiết bên cạnh danh sách.

## Tìm kiếm trên server

Select có thể hỏi server trong lúc người dùng gõ. `:filter-option="false"` để server tự lọc. `options-for` cho biết `options` đang trả lời nội dung nào, nhờ đó người dùng không chọn nhầm kết quả của lần tìm cũ. Hãy giữ hai thứ trong cùng một giá trị:

```vue
<script setup lang="ts">
import { ISelect } from '@ispa-tech/element-vue'
import { ref } from 'vue'

type Person = { value: number; label: string }

const props = defineProps<{ find: (query: string) => Promise<Person[]> }>()
const person = defineModel<number | null>({ default: null })
const answer = ref<{ query: string; people: Person[] }>({ query: '', people: [] })
const loading = ref(false)
let latest = 0

async function search(query: string) {
  const request = ++latest
  loading.value = true
  let people: Person[] = []
  try {
    people = await props.find(query)
  } catch {
    // Nothing was found out: the list stays empty.
  }
  // A newer search has started: this answer comes too late.
  if (request !== latest) return
  answer.value = { query, people }
  loading.value = false
}
</script>

<template>
  <ISelect
    v-model="person"
    aria-label="Person"
    show-search
    :filter-option="false"
    :options="answer.people"
    :options-for="answer.query"
    :loading="loading"
    @search="search"
  />
</template>
```

`search` được phát khi người dùng gõ xong một từ, hoặc khi nội dung giữ nguyên trong 400 ms trong lúc bộ gõ đang ghép chữ. Nếu server cần, hãy thêm một khoảng chờ riêng. Để hiện tên của lựa chọn đã lưu, hãy đưa sẵn người đó vào `people` lúc đầu. [Starter kit cho Vue](/starters#vue) làm việc này trong `src/components/CoachSelect.vue`.

## Tự động import

Nếu không muốn import trong từng file mà cũng không muốn đăng ký tất cả, hãy dùng resolver với `unplugin-vue-components`:

```ts
import Components from 'unplugin-vue-components/vite'
// The resolver has its own entry: a Vite config runs in Node, which cannot load the components.
import { IspaElementResolver } from '@ispa-tech/element-vue/resolver'

Components({ resolvers: [IspaElementResolver()] }) // <i-button> and <IButton>
```

## Dark mode

Các token ghi giá trị dark mode dưới `.dark` và `[data-theme="dark"]`. Chỉ cần thêm class hoặc thuộc tính đó vào `<html>`, mọi component sẽ đổi theo.

Một số component, chẳng hạn bảng và tag, còn dùng variant `dark:` của Tailwind. Mặc định variant này theo hệ điều hành, không theo class hay thuộc tính của bạn. Dòng import `@ispa-tech/element-tokens/dark-variant.css` ở phần trên khắc phục điều đó. Nếu thiếu dòng này, khi trang ở chế độ tối mà máy đang dùng giao diện sáng, đường kẻ của bảng vẫn trắng và tag vẫn có màu sáng.

Muốn trang theo cài đặt của hệ điều hành, hãy đặt thuộc tính bằng đoạn script trong trang [Theming](/guides/theming#dark-mode). Nếu trang không có nút đổi theme, bạn có thể bỏ qua script và import `@ispa-tech/element-tokens/system-dark.css` thay cho `dark-variant.css`. Đừng import cả hai file, vì khi đó đường kẻ của bảng và tag vẫn giữ màu sáng lúc hệ điều hành ở chế độ tối.

## Unit test với Vitest

Hãy để Vite xử lý package này. Nhờ vậy các bài test dùng chung một bản Vue:

```ts
test: { server: { deps: { inline: [/@ispa-tech\/element-/] } } }
```

## Bước tiếp theo

- [CRUD đầu tiên với Vue](/guides/first-crud-vue): một danh sách, một hộp thoại và một server, viết từng file một.
- [Starter kit cho Vue](/starters#vue): cùng nội dung đó dưới dạng ứng dụng để bạn chép về.
- [Trang danh sách quản trị](https://examples-element.ispa.tech/demo/admin-list/) làm bằng package này: bộ lọc, bảng, form chỉnh sửa, cách xử lý khi yêu cầu chậm hoặc lỗi, có tiếng Anh và tiếng Việt. [Mã nguồn](https://github.com/iSPA-tech/ispa-element/tree/main/examples/vue-admin-list) nằm trong repository.
- [Theming](/guides/theming): ánh xạ bảng màu của bạn vào các token.
- [Lớp expressive](/guides/expressive): bật chuyển động và chiều sâu nhiều hơn.
