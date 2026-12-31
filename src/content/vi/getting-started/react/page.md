---
title: Bắt đầu với React và Next.js
description: Cài component React cùng CSS đã biên dịch sẵn, rồi dùng trong ứng dụng Vite hoặc App Router của Next.js.
---

Package React có {% component-count platform="react" /%} component, chạy với React 18 trở lên. Phần CSS đã được biên dịch sẵn nên dự án không cần Tailwind CSS hay CSS reset. Package cũng có sẵn kiểu TypeScript.

Trang này giải thích cách thiết lập và các tùy chọn. Nếu muốn làm cả một trang từ thư mục trống, hãy theo bài [CRUD đầu tiên với React](/guides/first-crud-react) hoặc chép [starter kit cho React](/starters#react).

## Cài đặt

```bash
npm install --save-exact @ispa-tech/element-react @ispa-tech/element-css
```

Với ứng dụng, bạn nên dùng `--save-exact` để ghi đúng một phiên bản vào `package.json`, và commit cả lockfile. Số phiên bản không theo semantic version mà gồm năm, tháng và số thứ tự, như `2026.12.28`. Vì vậy, khoảng `^` sẽ nhận mọi bản phát hành sau đó trong cùng năm, kể cả bản có thay đổi cách hoạt động. Ngoài ra, adapter cần `@ispa-tech/element-css` có đúng số phiên bản của nó. Chỉ nên nâng cấp khi bạn chủ động muốn vậy: đọc trang [Nâng cấp](/guides/upgrading) trước, rồi nâng cả hai package cùng lúc.

## Nạp CSS

Bạn import file CSS một lần, ở nơi ứng dụng khởi động. File này chứa các token và CSS của mọi component, khoảng 37 kB sau khi nén gzip:

```ts
import '@ispa-tech/element-css/all.css'
```

Nếu chưa nạp CSS, component vẫn hoạt động nhưng không có kiểu dáng.

Đây là cách mặc định và chạy được với mọi công cụ build.

### Chỉ nạp phần style bạn dùng

Từ bản 2026.12.28, package có thêm entry thứ hai là `/styled`. Entry này có cùng các component, nhưng mỗi component tự mang theo style của nó. Bạn chọn cách nào là ở dòng import: nạp `tokens.css` một lần thay cho `all.css`, rồi import component từ `/styled`:

```tsx
import '@ispa-tech/element-css/tokens.css' // once, where the application starts
import { IButton, ITable } from '@ispa-tech/element-react/styled'
```

Có giảm được dung lượng hay không còn tùy công cụ bạn dùng:

| Công cụ | Khi dùng `/styled` |
| --- | --- |
| Vite | Chỉ có style của những component bạn import |
| Next.js với Turbopack | Style không dùng đến bị bỏ ra |
| Next.js với webpack | Trang hiển thị y như cũ, không giảm được gì |
| Chỉ dùng esbuild | Trang hiển thị y như cũ, không giảm được gì |
| Node.js hoặc trình chạy test nạp thẳng package | Dừng ở các file CSS. Ở đó bạn dùng entry chính, hoặc để công cụ bundle luôn package, như `ssr.noExternal` trong Vite |

Với [starter kit cho React](/starters#react) build bằng Vite, phần style giảm từ khoảng 40 kB xuống còn 19 kB sau khi nén gzip. Con số của bạn phụ thuộc vào những component bạn dùng, nên hãy đo trên bản build của mình. Dung lượng script thì giữ nguyên.

- **Đừng nạp thêm `all.css`**, vì file này chứa lại toàn bộ style.
- **Thứ tự.** Style của cả hai entry không nằm trong cascade layer nào, nên utility của Tailwind không đè được lên chúng. Nếu muốn utility được ưu tiên, bạn giữ entry chính và import các file vào một layer trong CSS của mình: `@import "@ispa-tech/element-css/button.css" layer(components);`. [README của package](https://github.com/iSPA-tech/ispa-element/tree/main/packages/react#readme) liệt kê các file mà từng component cần.

Phần này chỉ dành cho React. Package Vue lấy style từ bản build Tailwind của bạn.

Nếu trang của bạn dùng Tailwind CSS 4 và bạn muốn có các utility như `bg-surface` và `text-ink`, hãy cài `@ispa-tech/element-tokens` cùng phiên bản rồi import sau Tailwind:

```css
@import "tailwindcss";
@import "@ispa-tech/element-tokens";
```

## Dùng component

```tsx
import { useState } from 'react'
import { IButton, IFormItem, IInput, IModal, ISwitch } from '@ispa-tech/element-react'

export function Profile() {
  const [name, setName] = useState('')
  const [news, setNews] = useState(true)
  const [open, setOpen] = useState(false)

  return (
    <>
      <IFormItem label="Name" required error={name ? '' : 'Enter a name'}>
        <IInput name="name" value={name} onChange={(event) => setName(event.target.value)} />
      </IFormItem>
      <ISwitch value={news} onChange={setNews} title="Send me the news" />
      <IButton variant="primary" disabled={!name} onClick={() => setOpen(true)}>
        Save
      </IButton>
      <IModal open={open} title="Save the profile?" onClose={() => setOpen(false)} onOk={() => setOpen(false)}>
        {name} {news ? 'gets' : 'does not get'} the news.
      </IModal>
    </>
  )
}
```

- `IInput`, `ITextarea` và `ICheckbox` trả về event của trình duyệt, giống ô nhập thông thường. Các component nhập liệu khác trả thẳng giá trị mới, nên bạn viết được `onChange={setNews}`.
- Switch, slider, đánh giá sao, segmented control, chip và các ô chọn ngày giờ chỉ hiển thị đúng `value` được truyền vào, nên nếu thiếu `value` và `onChange` thì người dùng bấm vào cũng không có gì thay đổi. Riêng ô nhập chữ, select, checkbox và radio vẫn dùng được khi không có hai prop này, và bạn đặt giá trị ban đầu bằng `defaultValue` hoặc `defaultChecked`.
- Thuộc tính được viết theo tên của React. Ví dụ, `ariaLabel` trong bảng trên trang component thì ở đây là `aria-label`.
- Modal và drawer không tự đóng, bạn phải đổi `open` trong `onClose`.
- Khi dữ liệu của tree và table thay đổi, hãy truyền vào một mảng mới, vì tree không nhận ra thay đổi nằm bên trong mảng cũ.
- Package không có component form mà có hook `useIspaForm`, lo việc kiểm tra các trường và chỉ gửi một lần, xem [Form trong React](/guides/react-form). `IFormItem` cũng hiển thị mọi `error` bạn truyền vào, nên bạn vẫn dùng được thư viện form.
- Trên điện thoại, bảng có thể hiển thị mỗi bản ghi thành các cặp nhãn và giá trị, xem [Bảng trên điện thoại và trong drawer](/guides/responsive-table).

## Thông báo, hộp thoại xác nhận và theme

`message` và `confirm` là hai hàm gọi được từ bất kỳ đâu. Mỗi hàm cần một component để hiển thị, đặt một lần ở gần gốc của ứng dụng. Nếu quên đặt component này, màn hình sẽ không hiện gì và console cũng không báo gì.

```tsx
import { IConfirm, IThemeSwitch, IToast } from '@ispa-tech/element-react'

export function Hosts() {
  return (
    <>
      <IToast />
      <IConfirm />
      <IThemeSwitch />
    </>
  )
}
```

Nút đổi theme ghi nhớ lựa chọn của người dùng. Với ứng dụng render trên trình duyệt, bạn cần áp dụng lại lựa chọn đó trong file khởi động, trước `createRoot(…).render(…)`:

```ts
import { applyTheme, readTheme } from '@ispa-tech/element-react'

applyTheme(readTheme())
```

Adapter export hai hàm này từ bản 2026.12.26. Với bản cũ hơn, bạn import từ `@ispa-tech/element-core` và thêm package đó vào dependencies, cùng số phiên bản. Còn nếu trang được render trên server, bạn cần đặt một đoạn script trong `<head>`, như hướng dẫn ở trang [Theming](/guides/theming#dark-mode).

Component không tô màu cho trang, nên bạn cần tự lấy màu từ token trong file CSS của mình:

```css
body {
  background: var(--color-bg);
  color: var(--color-ink);
}
```

Với TypeScript, nếu khai báo danh sách cột thành một biến riêng, bạn ghi kiểu cho biến đó là `ITableColumn<Row>[]`, trong đó `Row` là kiểu của bản ghi.

## Form và hộp thoại khi đang lưu

Khi một nút gửi của form đang ở trạng thái `loading`, form không thể gửi thêm lần nữa và `onSubmit` cũng không chạy, dù người dùng bấm một nút gửi khác, nhấn Enter trong ô nhập hay mã của bạn gọi `requestSubmit()`. Lần bấm làm `loading` bật lên thì vẫn gửi form như bình thường. Nếu bạn bật `loading` trong lúc kiểm tra dữ liệu rồi tự gọi `requestSubmit()`, hãy tắt `loading` trước khi gọi.

`onOk` của modal có thể trả về một promise. Trong lúc chờ promise, nút OK ở trạng thái đang xử lý và người dùng không đóng được hộp thoại:

```tsx
<IModal
  open={open}
  title="Save the profile?"
  onClose={() => setOpen(false)}
  onOk={async () => {
    await saveProfile()
    setOpen(false)
  }}
>
  The new name is shown to everyone.
</IModal>
```

`destroyOnClose` gỡ nội dung của hộp thoại đã đóng, nhờ đó form bên trong trống lại ở lần mở sau. Mặc định tùy chọn này tắt.

Khi promise bị reject, hộp thoại vẫn mở và thao tác lại được, còn việc hiển thị lỗi là phần của bạn. Hãy đặt giới hạn thời gian cho yêu cầu, vì nếu promise không bao giờ kết thúc thì hộp thoại cũng không bao giờ đóng được.

**Ngày không đọc được.** Từ bản 2026.12.25, khi người dùng gõ ngày hoặc giờ không hợp lệ, ô chọn ngày và ô chọn giờ giữ nguyên nội dung đó, hiển thị lý do và không cho gửi form. Nếu trang không dùng form, bạn nhận lý do qua `onTextError` và chỉ lưu khi lý do là chuỗi rỗng. Giá trị của hai ô này là một `Date`. Trang [Ngày và giờ](/guides/dates) hướng dẫn cách gửi một ngày mà không bị lệch.

**Lỗi từ server.** `setErrors` của form hook đưa lỗi về đúng trường. Xem [Hiển thị lỗi từ server trong form](/guides/server-errors#react).

## Tìm kiếm trên server

Từ bản 2026.12.25, `ISelect` báo nội dung người dùng gõ qua `onSearch`. `filterOption={false}` giao việc lọc cho server, còn `optionsFor` cho biết `options` là kết quả của từ khóa nào, nhờ đó người dùng không thể chọn nhầm kết quả của lần tìm trước. Bạn nên giữ từ khóa và kết quả trong cùng một biến. Nếu server cần, hãy thêm một khoảng chờ trước khi gửi yêu cầu.

```tsx
import { ISelect } from '@ispa-tech/element-react'
import { useRef, useState } from 'react'

type Person = { value: number; label: string }

export function PersonSelect({ find }: { find: (query: string) => Promise<Person[]> }) {
  const [answer, setAnswer] = useState<{ query: string; people: Person[] }>({ query: '', people: [] })
  const [value, setValue] = useState<number | null>(null)
  const [loading, setLoading] = useState(false)
  const latest = useRef(0)

  async function search(query: string) {
    const request = ++latest.current
    setLoading(true)
    try {
      const people = await find(query)
      if (request === latest.current) setAnswer({ query, people })
    } catch {
      if (request === latest.current) setAnswer({ query, people: [] })
    } finally {
      if (request === latest.current) setLoading(false)
    }
  }

  return (
    <ISelect<number>
      aria-label="Person"
      showSearch
      filterOption={false}
      options={answer.people}
      optionsFor={answer.query}
      loading={loading}
      value={value}
      onSearch={search}
      onChange={(next) => setValue(next ?? null)}
    />
  )
}
```

## Next.js

Package chạy được ngay trong App Router. Bạn chỉ cần import file CSS trong layout gốc:

```tsx
// app/layout.tsx
import '@ispa-tech/element-css/all.css'
import type { ReactNode } from 'react'

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
```

Bạn có thể đặt component trong server component, và HTML của nó đã có trên trang trước khi script chạy:

```tsx
// app/page.tsx
import { ICard, IStatistic } from '@ispa-tech/element-react'

export default function Page() {
  return (
    <ICard title="Today">
      <IStatistic title="Orders" value={1284} />
    </ICard>
  )
}
```

- **Hàm phải nằm trong client component.** Next.js không gửi được những hàm như `onChange`, `onClick` hay `render` từ server component xuống trình duyệt, nên bạn hãy đặt component có các hàm này trong file bắt đầu bằng `'use client'`.
- **Form và server action.** Các ô nhập gửi giá trị theo `name`, nên server action đọc được từ `FormData`. Switch gửi `on` khi bật và không gửi gì khi tắt, còn ô số và các ô chọn ngày gửi đúng phần chữ đang hiện trong ô.
- **Hộp thoại.** Modal và drawer chỉ được render trên trình duyệt, nên nội dung bên trong không có trong HTML do server trả về.
- **Ngày.** Server không biết múi giờ của người đọc. Vì vậy, bạn nên truyền cho ô chọn ngày một `Date` tạo từ ngày, như `new Date(2027, 0, 15)`, thay vì tạo từ một thời điểm như `new Date('2027-01-15T00:00:00Z')`.

**Liên kết và router của bạn.** Breadcrumb, stat tile và button có `href` là liên kết thông thường, nên bấm vào sẽ tải lại trang. Từ bản 2026.12.28, `<main onClick={routeLinks(navigate)}>` chuyển các lượt bấm này cho router của ứng dụng. `navigate` là hàm của router nhận vào một địa chỉ.

Trong repository có [một ứng dụng nhỏ](https://github.com/iSPA-tech/ispa-element/tree/main/examples/next) với form, table và drawer để bạn tham khảo.

## Chữ hiển thị và ngôn ngữ

Các dòng chữ có sẵn trong component là tiếng Anh, như "Close" và "Today". `IspaProvider` thay chúng cho mọi component nằm bên trong. Tên các key có trong bảng Chuỗi văn bản trên trang của từng component:

```tsx
'use client'

import { IspaProvider } from '@ispa-tech/element-react'
import type { ReactNode } from 'react'

const texts: Record<string, string> = {
  'ispa.modal.close': 'Đóng',
  'ispa.datepicker.today': 'Hôm nay',
}

export function Texts({ children }: { children: ReactNode }) {
  return <IspaProvider t={(key, fallback) => texts[key] ?? fallback}>{children}</IspaProvider>
}
```

Vì `t` là một hàm, provider trong Next.js phải nằm trong client component như ví dụ trên. Các component có hiển thị số nhận prop `locale`, mặc định là `en-US`.

## Chế độ tối và màu của bạn

Bạn đặt `class="dark"` hoặc `data-theme="dark"` trên `<html>`, hoặc trên phần tử bao quanh các component. Component không tự đổi theo cài đặt của hệ điều hành. Nếu cần như vậy, bạn dùng đoạn script trong trang [Theming](/guides/theming), nơi cũng có hướng dẫn đặt màu riêng.

## Khác với package Vue

- Mỗi slot của Vue trở thành một prop nhận nội dung React, gồm `title`, `extra`, `footer`, `action`, `content`, `icon`. Riêng các panel của `ICollapse` nằm trong `items`.
- `value` và `onChange` thay cho `v-model`.
- `ISlider` có thêm `onChangeEnd`, chạy một lần khi người dùng thả slider, nên bạn hãy lưu dữ liệu ở đây.
- `ICard` không có `spotlight`.
- React không có plugin. Bạn import từng component ở nơi cần dùng, và bundler sẽ loại những component không được import.
