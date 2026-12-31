---
title: Bắt đầu với Vue
description: Cài adapter Vue 3, các design token và khai báo dòng source cho Tailwind.
---

Package Vue có đủ mọi component, tổng cộng {% component-count platform="vue" /%}, và cần Vue 3.5 trở lên cùng Tailwind CSS 4.2 trở lên. Từ bản 2026.12.27, component cũng render được trên server, theo cách mà Nuxt vẫn làm. Bài kiểm tra render component bằng bộ render server của Vue, rồi để một trang trên trình duyệt tiếp nhận HTML đó, nhưng chưa thử với một ứng dụng Nuxt nào.

Trang này giải thích cách thiết lập và các tùy chọn. Nếu muốn làm cả một trang từ thư mục trống, hãy theo bài [CRUD đầu tiên với Vue](/guides/first-crud-vue).

## Cài đặt

```bash
npm install --save-exact @ispa-tech/element-vue @ispa-tech/element-tokens dayjs
```

Các ô chọn ngày cần `dayjs`.

Với ứng dụng, bạn nên dùng `--save-exact` để ghi đúng một phiên bản vào `package.json`, và commit cả lockfile. Số phiên bản không theo semantic version mà gồm năm, tháng và số thứ tự, như `2026.12.28`. Vì vậy, khoảng `^` sẽ nhận mọi bản phát hành sau đó trong cùng năm, kể cả bản có thay đổi cách hoạt động. Chỉ nên nâng cấp khi bạn chủ động muốn vậy: đọc trang [Nâng cấp](/guides/upgrading) trước, rồi nâng tất cả package iSPA Element cùng lúc.

## Thiết lập Tailwind

Kiểu dáng của component được viết bằng class utility của Tailwind, vì vậy Tailwind phải quét được package này. Nếu dự án chưa có Tailwind, hãy chạy `npm install --save-dev tailwindcss @tailwindcss/vite` rồi thêm plugin vào `vite.config.ts`:

```ts
import tailwindcss from '@tailwindcss/vite'
import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'

export default defineConfig({ plugins: [vue(), tailwindcss()] })
```

Tiếp theo, thêm các dòng sau vào file CSS chính. Với dự án Vite mới, đó là file `src/style.css`:

```css
@import "tailwindcss";
@import "@ispa-tech/element-tokens";
@import "@ispa-tech/element-tokens/dark-variant.css";
@source "../node_modules/@ispa-tech/element-vue/dist";
```

Nếu dự án đã có trang và CSS riêng, hãy đọc [Dự án có CSS riêng](/getting-started/packages#du-an-co-css-rieng) trước, vì các dòng này làm thay đổi kiểu mặc định của thẻ HTML.

Bạn cần sửa đường dẫn tương đối trong dòng `@source` cho đúng với vị trí file CSS của mình. Dòng này bao gồm `dist/index.js` và `dist/classes.txt`. File thứ hai liệt kê mọi class Tailwind có trong mã nguồn component. Danh sách do chính bộ quét của Tailwind tạo ra, nên không bỏ sót những class được ghép từ binding và class map.

Dòng `dark-variant.css` làm cho `dark:` của Tailwind đổi theo theme của trang, như giải thích ở phần [Dark mode](#dark-mode). Nếu dự án đã tự khai báo variant `dark`, hãy bỏ dòng này.

Khi chạy, package không tự chèn thêm CSS vào trang.

## Dùng một component

Bạn import từng component theo tên, ngay trong file cần dùng. Những component không được import sẽ bị bundler loại khỏi bundle.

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

Trong template, `<IButton>` và `<i-button>` là cùng một component. Các trang component dùng cách viết thứ hai.

Mọi ô nhập đều gắn giá trị bằng `v-model`, kể cả select. Nếu đã quen với Ant Design Vue, bạn cần lưu ý rằng `v-model:value` theo mặc định không gây lỗi, cũng không có cảnh báo, nhưng giá trị thì không bao giờ được ghi lại. Khi bạn bật [`checkUnknownProps`](/guides/vue-type-check), `vue-tsc` sẽ báo lỗi này.

Nếu khai báo danh sách cột thành một biến riêng, bạn phải ghi kiểu cho biến đó. Nếu không, `align` và `fixed` bị hiểu là chuỗi thường và bước kiểm tra kiểu sẽ báo lỗi:

```ts
import { type TableColumn } from '@ispa-tech/element-vue'

const columns: TableColumn[] = [{ title: 'Stock', dataIndex: 'stock', align: 'right' }]
```

Trong mục [Component](/components), mỗi component có một trang riêng ghi đủ props, slot và event. Các ví dụ chạy trực tiếp ở đó cũng chính là những file được dùng để kiểm tra chất lượng trước khi phát hành.

## Đăng ký mọi component

Plugin đăng ký tất cả component cùng lúc với tiền tố `i-`, chẳng hạn `<i-button>`, `<i-input>`, `<i-table>`, nên bạn không cần import trong từng file:

```ts
import { createApp } from 'vue'
import { IspaElement } from '@ispa-tech/element-vue'
import App from './App.vue'
import './style.css'

createApp(App)
  .use(IspaElement, { locale: () => 'en-US' })
  .mount('#app')
```

Đổi lại, bundle sẽ lớn hơn vì chứa mọi component. Với [một trang danh sách quản trị dùng 13 component](https://github.com/iSPA-tech/ispa-element/tree/main/examples/vue-admin-list), toàn bộ JavaScript của ứng dụng là 246 kB khi dùng plugin và 102 kB khi import theo tên (gzip, phiên bản 2026.12.17). Dung lượng CSS thì như nhau.

## Tùy chọn

Mọi tùy chọn đều không bắt buộc. Nếu dùng plugin, bạn truyền các tùy chọn vào tham số thứ hai của `app.use`. Nếu không dùng plugin, bạn tự provide:

```ts
import { ISPA_ELEMENT_CONFIG } from '@ispa-tech/element-vue'

app.provide(ISPA_ELEMENT_CONFIG, { locale: () => 'en-US' })
```

| Tùy chọn | Mục đích |
| --- | --- |
| `locale` | Hàm trả về mã locale hiện tại, dùng để định dạng số và ngày trong `count`, `stat-tile` và `chart`. |
| `t` | Hàm `(key, fallback) => string` trả về các dòng chữ mặc định của component. Xem phần [Chữ hiển thị và ngôn ngữ](#chu-hien-thi-va-ngon-ngu). |
| `icons` | Bảng ánh xạ từ tên icon sang đường dẫn SVG. Package không kèm sẵn icon nào ở đây, nên bạn cần đăng ký những icon mà ứng dụng dùng. |
| `router` | Đặt là `true` để `button` render `RouterLink` khi có prop `to`, với điều kiện dự án đã cài vue-router. |

Đường dẫn SVG trong ví dụ này lấy từ `@mdi/js`, cài bằng lệnh `npm install @mdi/js`.

```ts
import { mdiCheck, mdiHome } from '@mdi/js'

app.provide(ISPA_ELEMENT_CONFIG, {
  icons: { check: mdiCheck, home: mdiHome },
})
```

Sau khi đăng ký, bạn chỉ cần truyền tên icon cho `IIcon`. Prop `icon` của `IButton` thì nhận một component hoặc VNode, nên muốn dùng icon đã đăng ký, bạn hãy đặt nó vào slot:

```html
<script setup lang="ts">
import { IButton, IIcon } from '@ispa-tech/element-vue'
</script>

<template>
  <IButton><template #icon><IIcon icon="home" :size="16" /></template>Home</IButton>
</template>
```

## Chữ hiển thị và ngôn ngữ

Các dòng chữ có sẵn trong component là tiếng Anh, chẳng hạn "Close" và "Today". Package kèm theo một gói chữ tiếng Anh và một gói tiếng Việt. Mỗi gói được import riêng, nên bundle chỉ chứa gói bạn dùng:

```ts
import { ISPA_ELEMENT_CONFIG, textsOf } from '@ispa-tech/element-vue'
import vi from '@ispa-tech/element-vue/locale/vi'

app.provide(ISPA_ELEMENT_CONFIG, { locale: () => 'vi-VN', t: textsOf(vi) })
```

Nếu dùng plugin, bạn truyền chính các tùy chọn này vào `app.use(IspaElement, …)`.

Danh sách key nằm trong bảng Chuỗi văn bản trên trang của từng component. Nếu chỉ muốn đổi một vài chỗ, bạn sao chép gói chữ rồi ghi đè những key tương ứng. Key nào không có trong gói thì component dùng chữ tiếng Anh mặc định:

```ts
textsOf({ ...vi, 'ispa.modal.ok': 'Đồng ý' })
```

Với ứng dụng có nhiều ngôn ngữ, bạn cho `t` đọc ngôn ngữ hiện tại, khi đó chữ trên trang sẽ đổi theo:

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

`message` và `confirm` là hai hàm gọi được từ bất kỳ đâu. Mỗi hàm cần một component để hiển thị, đặt một lần ở gần gốc của ứng dụng. Nếu quên đặt component này, màn hình sẽ không hiện gì và console cũng không báo gì.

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

Nút đổi theme ghi nhớ lựa chọn của người dùng. Bạn cần áp dụng lại lựa chọn đó trong file khởi động, trước khi mount ứng dụng:

```ts
import { applyTheme, readTheme } from '@ispa-tech/element-vue'

applyTheme(readTheme())
```

Adapter export hai hàm này từ bản 2026.12.26. Với bản cũ hơn, bạn import từ `@ispa-tech/element-core` và thêm package đó vào dependencies, cùng số phiên bản.

Component không tô màu cho trang, nên bạn cần tự lấy màu từ token trong file CSS của mình:

```css
body {
  background: var(--color-bg);
  color: var(--color-ink);
}
```

## Form và hộp thoại khi đang lưu

Khi một nút gửi của form đang ở trạng thái `loading`, form không thể gửi thêm lần nữa, dù người dùng bấm một nút gửi khác, nhấn Enter trong ô nhập hay mã của bạn gọi `requestSubmit()`. Lần bấm làm `loading` bật lên thì vẫn gửi form như bình thường. Nếu bạn bật `loading` trong lúc kiểm tra dữ liệu rồi tự gọi `requestSubmit()`, hãy tắt `loading` trước khi gọi.

Modal cũng hoạt động như vậy. Khi `confirm-loading` là true, nút OK ở trạng thái chờ và người dùng không đóng được hộp thoại. Nếu yêu cầu thất bại, bạn đặt lại thành `false` rồi hiển thị lỗi. Lúc này hộp thoại vẫn đang mở:

```html
<IModal v-model="open" title="Rename the tag" :confirm-loading="saving" @ok="save">
  <IInput v-model="name" aria-label="Name" />
</IModal>
```

**Giá trị gõ tay.** Khi người dùng gõ ngày hoặc giờ không đọc được, `IForm` không gửi form và hiển thị lý do ngay tại trường đó. Từ bản 2026.12.25, mã màu sai cũng được xử lý như vậy. Nếu picker đang mở, giá trị đang chọn được xác nhận khi người dùng bấm nút lưu. Xem thêm ở trang [Ngày và giờ](/guides/dates).

**Bảng trên điện thoại** có thể hiển thị mỗi bản ghi thành các cặp nhãn và giá trị, xem [Bảng trên điện thoại và trong drawer](/guides/responsive-table).

**Lỗi từ server.** `IForm` hiển thị các lỗi trong phản hồi 422 tại đúng trường. Xem [Hiển thị lỗi từ server trong form](/guides/server-errors).

**Drawer** hoạt động như modal và cũng mở bằng `v-model`. Bạn nên dùng modal cho một câu hỏi hoặc một form ngắn, còn drawer hợp với form có nhiều trường hơn hoặc khi cần xem chi tiết bên cạnh danh sách.

## Tìm kiếm trên server

Select có thể tìm trên server trong lúc người dùng gõ. `:filter-option="false"` giao việc lọc cho server, còn `options-for` cho biết `options` là kết quả của từ khóa nào, nhờ đó người dùng không thể chọn nhầm kết quả của lần tìm trước. Bạn nên giữ từ khóa và kết quả trong cùng một biến:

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

Event `search` được phát khi người dùng gõ xong một từ, hoặc khi bộ gõ đang ghép chữ mà nội dung không đổi trong 400 ms. Nếu server cần, bạn có thể thêm một khoảng chờ riêng. Để hiển thị tên của lựa chọn đã lưu, hãy đưa sẵn người đó vào `people` ngay từ đầu. [Starter kit cho Vue](/starters#vue) làm theo cách này trong `src/components/CoachSelect.vue`.

## Tự động import

Nếu không muốn import trong từng file mà cũng không muốn đăng ký tất cả, bạn dùng resolver cùng với `unplugin-vue-components`:

```ts
import Components from 'unplugin-vue-components/vite'
// The resolver has its own entry: a Vite config runs in Node, which cannot load the components.
import { IspaElementResolver } from '@ispa-tech/element-vue/resolver'

Components({ resolvers: [IspaElementResolver()] }) // <i-button> and <IButton>
```

## Dark mode

Giá trị dark mode của các token nằm dưới `.dark` và `[data-theme="dark"]`. Chỉ cần thêm class hoặc thuộc tính đó vào `<html>` là mọi component đổi theo.

Một số component, chẳng hạn bảng và tag, còn dùng variant `dark:` của Tailwind. Theo mặc định, variant này đi theo hệ điều hành chứ không theo class hay thuộc tính của bạn, và dòng import `@ispa-tech/element-tokens/dark-variant.css` ở phần trên dùng để sửa điểm này. Nếu thiếu dòng đó, trang ở giao diện tối trên một máy đang đặt giao diện sáng vẫn có đường kẻ bảng màu trắng và tag màu sáng.

Muốn trang theo cài đặt của hệ điều hành, bạn đặt thuộc tính bằng đoạn script trong trang [Theming](/guides/theming#dark-mode). Nếu trang không có nút đổi theme thì không cần đến script, chỉ cần import `@ispa-tech/element-tokens/system-dark.css` thay cho `dark-variant.css`. Đừng import cả hai file, vì khi đó đường kẻ của bảng và tag vẫn giữ màu sáng lúc hệ điều hành ở chế độ tối.

## Unit test với Vitest

Hãy để Vite xử lý package này để các bài test dùng chung một bản Vue:

```ts
test: { server: { deps: { inline: [/@ispa-tech\/element-/] } } }
```

## Bước tiếp theo

- [CRUD đầu tiên với Vue](/guides/first-crud-vue): làm một danh sách, một hộp thoại và một server, lần lượt từng file.
- [Starter kit cho Vue](/starters#vue): cùng nội dung đó nhưng là ứng dụng hoàn chỉnh để bạn chép về.
- [Trang danh sách quản trị](https://examples-element.ispa.tech/demo/admin-list/) làm bằng package này, có bộ lọc, bảng, form chỉnh sửa, cách xử lý khi yêu cầu chậm hoặc lỗi, bằng tiếng Anh và tiếng Việt. [Mã nguồn](https://github.com/iSPA-tech/ispa-element/tree/main/examples/vue-admin-list) nằm trong repository.
- [Theming](/guides/theming): gán bảng màu của bạn vào các token.
- [Lớp expressive](/guides/expressive): bật chuyển động và chiều sâu phong phú hơn.
