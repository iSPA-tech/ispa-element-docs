---
title: Bắt đầu với React và Next.js
description: Cài component React cùng CSS dựng sẵn, rồi dùng trong ứng dụng Vite hoặc App Router của Next.js.
---

Package React có {% component-count platform="react" /%} component cho React 18 trở lên. Phần kiểu dáng là CSS dựng sẵn, nên dự án không cần Tailwind CSS hay CSS reset. Package có sẵn kiểu TypeScript.

Trang này giải thích cách thiết lập và các tùy chọn. Để xây dựng cả một trang từ thư mục trống, hãy làm theo [CRUD đầu tiên với React](/guides/first-crud-react), hoặc chép [starter kit cho React](/starters#react).

## Cài đặt

```bash
npm install --save-exact @ispa-tech/element-react @ispa-tech/element-css
```

Với ứng dụng, `--save-exact` ghi đúng một phiên bản vào `package.json`; hãy commit cả lockfile. Số phiên bản được đặt theo ngày tháng, không phải semantic version: khoảng `^` sẽ nhận mọi bản phát hành sau đó trong cùng năm, kể cả bản có thay đổi hành vi. Adapter cũng yêu cầu `@ispa-tech/element-css` đúng cùng phiên bản. Khi nâng cấp, hãy nâng cả hai, sau khi đã đọc [Nâng cấp](/guides/upgrading).

## Nạp CSS

Import file CSS một lần, ở nơi ứng dụng khởi động. File này chứa các token và mọi component, khoảng 37 kB sau khi nén gzip:

```ts
import '@ispa-tech/element-css/all.css'
```

Khi chưa nạp CSS, component vẫn hoạt động nhưng không có kiểu dáng.

{% callout title="Chỉ lấy phần CSS cần dùng" %}
Để trang nhẹ hơn, hãy import `tokens.css` một lần, rồi import file của những component bạn dùng, như `button.css`. Một số component cần nhiều hơn một file, ví dụ modal cần thêm `button.css`. [README của package](https://github.com/iSPA-tech/ispa-element/tree/main/packages/react#readme) liệt kê các file mà từng component cần.
{% /callout %}

Nếu trang của bạn dùng Tailwind CSS 4 và bạn muốn có các utility như `bg-surface` và `text-ink`, hãy cài `@ispa-tech/element-tokens` cùng phiên bản và import sau Tailwind:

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
- Switch, slider, đánh giá sao, segmented control, chip và các ô chọn ngày giờ chỉ hiện đúng `value` được truyền vào. Nếu thiếu `value` và `onChange`, bấm vào sẽ không có gì thay đổi. Ô nhập chữ, select, checkbox và radio vẫn dùng được khi không có hai prop này. Khi đó, đặt giá trị ban đầu bằng `defaultValue` hoặc `defaultChecked`.
- Thuộc tính viết theo tên của React. Ví dụ, `ariaLabel` trong bảng trên trang component là `aria-label` ở đây.
- Modal và drawer không tự đóng. Hãy đổi `open` trong `onClose`.
- Khi dữ liệu của tree và table thay đổi, hãy truyền vào một mảng mới. Tree không nhận ra thay đổi nằm bên trong mảng cũ.
- Package không có component form để kiểm tra dữ liệu. `IFormItem` hiện nhãn, gợi ý và `error` bạn truyền vào, nên dùng được với mọi thư viện form.

## Thông báo, hộp thoại xác nhận và theme

`message` và `confirm` là các hàm gọi được từ bất kỳ đâu. Mỗi hàm cần một component hiển thị, đặt một lần ở gần gốc của ứng dụng. Nếu thiếu, màn hình không hiện gì và console cũng không báo gì.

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

Nút đổi theme ghi nhớ lựa chọn của người dùng. Với ứng dụng render trên trình duyệt, hãy áp dụng lựa chọn đó trong file khởi động, trước `createRoot(…).render(…)`:

```ts
import { applyTheme, readTheme } from '@ispa-tech/element-react'

applyTheme(readTheme())
```

Adapter export hai hàm này từ bản 2026.12.26. Với bản cũ hơn, hãy import từ `@ispa-tech/element-core` và thêm package đó vào dependencies của bạn, cùng số phiên bản. Trang do server render thì cần một đoạn script trong `<head>`, xem [Theming](/guides/theming#dark-mode).

Component không tô màu nền cho trang. Hãy lấy màu từ token trong CSS của bạn:

```css
body {
  background: var(--color-bg);
  color: var(--color-ink);
}
```

Với TypeScript, danh sách cột khai báo riêng được ghi kiểu `ITableColumn<Row>[]`, trong đó `Row` là kiểu của bản ghi.

## Form và hộp thoại khi đang lưu

Khi một nút gửi của form đang ở trạng thái `loading`, form không được gửi thêm lần nào: nút gửi khác, phím Enter trong ô nhập và `requestSubmit()` đều không có tác dụng, và `onSubmit` không chạy. Lần bấm làm `loading` bật lên vẫn gửi form như bình thường. Nếu code của bạn bật `loading` để kiểm tra dữ liệu rồi tự gọi `requestSubmit()`, hãy tắt `loading` trước lệnh gọi đó.

`onOk` của modal có thể trả về một promise. Cho đến khi promise hoàn tất, nút OK ở trạng thái đang xử lý và người dùng không đóng được hộp thoại:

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

Khi promise bị từ chối (reject), hộp thoại vẫn mở và dùng lại được. Bạn cần tự hiện lỗi. Hãy đặt giới hạn thời gian cho yêu cầu, vì hộp thoại sẽ không đóng được nếu promise không bao giờ kết thúc.

**Ngày không đọc được.** Từ bản 2026.12.25, date picker và time picker giữ nội dung bị từ chối trong trường kèm lý do, và chặn lần submit của form. Trang không dùng form nhận lý do qua `onTextError` và chỉ lưu khi chuỗi này rỗng. Giá trị là một `Date`; trang [Ngày và giờ](/guides/dates) hướng dẫn cách gửi một ngày mà không bị lệch.

**Lỗi từ server.** Truyền thông báo vào `error` của `IFormItem`, xem [Hiển thị lỗi từ server trong form](/guides/server-errors#react).

## Tìm kiếm trên server

Từ bản 2026.12.25, `ISelect` báo nội dung đã gõ qua `onSearch`. `filterOption={false}` để server tự lọc, còn `optionsFor` cho biết `options` đang trả lời văn bản nào, nhờ đó người dùng không chọn nhầm kết quả của lần tìm cũ. Hãy giữ hai thứ trong cùng một giá trị. Nếu server cần, hãy thêm một khoảng chờ trước khi gửi request.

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

Package chạy được ngay trong App Router. Import file CSS trong layout gốc:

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

Component đặt được trong server component. HTML của nó có trên trang trước khi script chạy:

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

- **Hàm cần client component.** Next.js không gửi được một hàm như `onChange`, `onClick` hay `render` từ server component xuống trình duyệt. Hãy đặt component có các hàm này trong file bắt đầu bằng `'use client'`.
- **Form và server action.** Các ô nhập gửi giá trị theo `name`, nên server action đọc được từ `FormData`. Switch gửi `on` khi bật và không gửi gì khi tắt. Ô số và các ô chọn ngày giờ gửi đúng phần chữ đang hiện trong ô.
- **Hộp thoại.** Modal và drawer được dựng trên trình duyệt, nên nội dung bên trong không có trong HTML do server trả về.
- **Ngày.** Server không biết múi giờ của người đọc. Hãy truyền cho ô chọn ngày một `Date` tạo từ ngày, như `new Date(2027, 0, 15)`. Tránh dùng `Date` tạo từ một thời điểm, như `new Date('2027-01-15T00:00:00Z')`.

Repository có [một ứng dụng nhỏ](https://github.com/iSPA-tech/ispa-element/tree/main/examples/next) với form, table và drawer để tham khảo.

## Chữ hiển thị và ngôn ngữ

Component có sẵn chữ tiếng Anh, như "Close" và "Today". `IspaProvider` thay các chữ này cho mọi thứ nằm bên trong nó. Tên các khóa nằm trong bảng Chuỗi văn bản trên từng trang component:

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

`t` là một hàm, nên trong Next.js, provider phải nằm trong client component như ví dụ trên. Các component hiện số nhận prop `locale`, mặc định là `en-US`.

## Chế độ tối và màu của bạn

Đặt `class="dark"` hoặc `data-theme="dark"` trên `<html>`, hoặc trên phần tử bao quanh các component. Component không tự đổi theo cài đặt của hệ điều hành. Trang [Theming](/guides/theming) có đoạn script làm việc này và hướng dẫn cách đặt màu riêng.

## Khác với package Vue

- Slot của Vue trở thành một prop nhận nội dung React: `title`, `extra`, `footer`, `action`, `content`, `icon`. Các panel của `ICollapse` nằm trong `items`.
- `value` và `onChange` thay cho `v-model`.
- `ISlider` có thêm `onChangeEnd`, chạy một lần khi thả tay khỏi slider. Hãy dùng prop này để lưu dữ liệu.
- `ICard` không có `spotlight`.
- Không có plugin. Bạn import từng component ở nơi cần dùng, và bundler bỏ qua những component không được import.
