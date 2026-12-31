---
title: Form trong React
description: Giữ giá trị của form, kiểm tra, chỉ gửi một lần và hiển thị những lỗi server trả về, bằng hook useIspaForm của package React.
---

Từ bản 2026.12.28, package React có hook `useIspaForm` dành cho form. Hook này giữ các giá trị, kiểm tra chúng, hiển thị thông báo ngay tại trường tương ứng, mỗi lúc chỉ gửi một lần và đưa lỗi của server về đúng chỗ. Nó không render gì cả, nên bạn tự viết thẻ `<form>` và đặt các trường vào vị trí mình muốn. Package không có component form.

Bạn không bắt buộc phải dùng hook. `IFormItem` vẫn hiển thị mọi `error` bạn truyền vào, nên thư viện form vẫn dùng được như trước. Để có kiểu dữ liệu, hook cần TypeScript 5.4 trở lên.

## Form đầu tiên

```tsx
import { IAlert, IButton, IFormItem, IInput, ISelect, useIspaForm } from '@ispa-tech/element-react'
import { useState } from 'react'

const roles = [{ value: 1, label: 'Trainer' }, { value: 2, label: 'Assistant' }]

export function MemberForm({ onSaved }: { onSaved: () => void }) {
  const [notice, setNotice] = useState('')
  const form = useIspaForm({
    initial: { name: '', email: '', role: null as number | null },
    fields: {
      name: { label: 'Name', rules: [{ required: true, whitespace: true, message: 'Enter a name.' }] },
      email: { label: 'Email', rules: [{ required: true, message: 'Enter an email address.' }, { type: 'email', message: 'This is no email address.' }] },
      role: { label: 'Role' },
    },
    async onSubmit(values, { signal, setErrors }) {
      setNotice('')
      try {
        const answer = await fetch('/api/members', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(values),
          signal,
        })
        if (answer.ok) return onSaved()
        if (answer.status !== 422) return setNotice('Nothing was saved. Try again.')
        const { unknown, stale } = setErrors((await answer.json()).errors)
        const late = Object.keys(stale).length ? ['The form changed while it was saved. Save again.'] : []
        setNotice([...Object.values(unknown).flat(), ...late].join(' '))
      } catch {
        if (!signal.aborted) setNotice('The server could not be reached. Try again.')
      }
    },
  })

  return (
    <form {...form.props}>
      {notice && <IAlert variant="danger" className="mb-4">{notice}</IAlert>}
      <IFormItem {...form.item('name')}><IInput {...form.control('name')} /></IFormItem>
      <IFormItem {...form.item('email')}><IInput {...form.control('email')} type="email" /></IFormItem>
      <IFormItem {...form.item('role')}><ISelect {...form.control('role')} allowClear options={roles} /></IFormItem>
      <IButton type="submit" variant="primary" loading={form.pending}>Save</IButton>
    </form>
  )
}
```

| Thành phần | Đặt ở đâu |
| --- | --- |
| `form.props` | Trên thẻ `<form>` gốc. Nó cũng tắt phần kiểm tra của trình duyệt |
| `form.item('name')` | Trên `IFormItem`: nhãn, dấu sao và thông báo |
| `form.control('name')` | Trên ô nhập bên trong: id, name, value và `onChange` |
| `form.checked('news')` | Trên một `ICheckbox` đứng riêng, thay cho `control` |
| `form.pending` | Bằng true trong lúc form đang được kiểm tra và gửi |

Nếu muốn chạy một ứng dụng hoàn chỉnh dùng hook này, có danh sách, hộp thoại và một server nhỏ, bạn làm theo bài [CRUD đầu tiên với React](/guides/first-crud-react).

## Giá trị và kiểu dữ liệu

Kiểu dữ liệu được suy ra từ `initial`. `form.control('nmae')` sẽ không biên dịch được, còn `values.role` có kiểu `number | null`. Khi giá trị ban đầu chưa đủ để suy ra kiểu, bạn ghi rõ ra, như `null as number | null`.

Khi người dùng xóa lựa chọn trong select, giá trị là `null`. Ô số cho ra một số hoặc `null`, còn date picker cho ra một `Date` hoặc `null`. Cách gửi một ngày được hướng dẫn ở trang [Ngày và giờ](/guides/dates).

## Rule

Các rule giống hệt bên Vue, gồm `required`, `type`, `min`, `max`, `len`, `pattern`, `whitespace`, `enum` và `validator`. Nếu bạn không ghi `message`, package tự viết một thông báo tiếng Anh kèm nhãn của trường.

- **Với số, danh sách hoặc ngày, bạn phải ghi kiểu:** `{ required: true, type: 'number', message: 'Enter a price.' }`.
- **Dấu sao ở nhãn** xuất hiện khi có `required`.
- **`trigger` không có tác dụng ở đây.** Lần gửi đầu tiên kiểm tra mọi trường và chuyển focus tới trường đầu tiên có thông báo. Sau đó, trường nào đang có thông báo thì được kiểm tra lại mỗi khi thay đổi.

Nếu muốn kiểm tra một trường ngay khi người dùng rời khỏi nó, bạn gọi như sau:

```tsx
<IInput {...form.control('email')} type="email" onBlur={() => void form.validate(['email'])} />
```

**Rule so sánh hai trường.** Bạn khai báo `fields` dưới dạng hàm, hàm này nhận các giá trị đang được kiểm tra:

```tsx
fields: (values) => ({
  password: { label: 'Password', rules: [{ required: true, min: 12 }] },
  again: { label: 'Password again', rules: [{ validator: (_, value) => value === values.password, message: 'The two passwords differ.' }] },
}),
```

**Kiểm tra mất thời gian.** `validator` có thể trả về một promise. Form ở trạng thái `pending` cho tới khi promise có kết quả, và kết quả của nội dung cũ sẽ bị bỏ qua. Server vẫn phải kiểm tra lại khi lưu, vì trong khoảng thời gian đó có thể người khác đã lấy mất tên này:

```tsx
name: {
  label: 'Name',
  rules: [
    { required: true, message: 'Enter a name.' },
    {
      validator: async (_, value) => {
        if (value && (await isTaken(String(value)))) throw new Error('This name is taken.')
      },
    },
  ],
},
```

**Schema của riêng bạn.** `check` nhận toàn bộ giá trị và trả về các thông báo theo tên trường. Hàm này chạy cùng với các rule và có thể là hàm bất đồng bộ:

```tsx
check: (values) => ({ until: values.until && values.from && values.until < values.from ? 'The end is before the start.' : undefined }),
```

## Lỗi từ server

`setErrors` nhận nguyên `errors` trong phản hồi 422 của Laravel, mỗi tên đi kèm một danh sách thông báo hoặc một chuỗi. Thông báo biến mất khi trường của nó thay đổi. Nó cũng không chặn lần gửi tiếp theo, nên người dùng vẫn gửi lại được đúng giá trị đó.

Hàm này trả về những lỗi nó chưa hiển thị. Bạn hãy hiển thị cả hai phần, nếu không người dùng sẽ thấy một form bấm gửi mà không có gì xảy ra:

| Phần | Ý nghĩa |
| --- | --- |
| `unknown` | Trên trang không có trường nào mang tên này |
| `stale` | Trường đã bị sửa trong lúc form đang được lưu |

Bạn cần bắt lỗi mà request của mình ném ra, như trong ví dụ đầu tiên. Hook không tự hiển thị thông báo khi kết nối thất bại.

## Chỉ gửi một lần

Trong lúc `onSubmit` đang chạy, `pending` bằng true, nên bấm thêm lần nữa hay nhấn Enter đều không có tác dụng. Khi promise kết thúc, form sẵn sàng trở lại. Cách này chặn được phần lớn request trùng nhưng không chặn hết, vì một tab khác vẫn gửi được. Ở những chỗ mà dữ liệu trùng gây hại, server phải tự từ chối.

Trong lúc đó người dùng vẫn gõ tiếp được. Nếu trang bỏ form đi sau khi lưu, bạn đặt `disabled={form.pending}` trên các trường.

## Trường lồng nhau và các dòng

Tên trường là một đường dẫn dùng dấu chấm, giống cách Laravel viết, như `address.city` hay `rows.0.price`. Các dòng là một mảng trong giá trị của form. Bạn thêm, xóa và đổi chỗ các dòng bằng `set`, và cho mỗi dòng một key riêng:

```tsx
type Row = { key: number; item: string; price: number | null }

export function OrderForm({ save }: { save: (rows: Row[]) => Promise<void> }) {
  const next = useRef(1)
  const form = useIspaForm({
    initial: { rows: [{ key: 0, item: '', price: null }] as Row[] },
    fields: (values) =>
      Object.fromEntries(
        values.rows.flatMap((_, index) => [
          [`rows.${index}.item`, { label: 'Item', rules: [{ required: true, message: 'Enter an item.' }] }],
          [`rows.${index}.price`, { label: 'Price', rules: [{ required: true, type: 'number' as const, message: 'Enter a price.' }] }],
        ]),
      ),
    onSubmit: ({ rows }) => save(rows),
  })

  return (
    <form {...form.props}>
      {form.values.rows.map((row, index) => (
        <div key={row.key} className="flex items-start gap-2">
          <IFormItem {...form.item(`rows.${index}.item`)}><IInput {...form.control(`rows.${index}.item`)} /></IFormItem>
          <IFormItem {...form.item(`rows.${index}.price`)}><IInputNumber {...form.control(`rows.${index}.price`)} min={0} /></IFormItem>
          <IButton aria-label={`Remove row ${index + 1}`} onClick={() => form.set('rows', (rows) => rows.filter((other) => other !== row))}>Remove</IButton>
        </div>
      ))}
      <IButton onClick={() => form.set('rows', (rows) => [...rows, { key: next.current++, item: '', price: null }])}>Add a row</IButton>
      <IButton type="submit" variant="primary" loading={form.pending}>Save</IButton>
    </form>
  )
}
```

Ví dụ này cần import `useRef` từ React, cùng `IButton`, `IFormItem`, `IInput`, `IInputNumber` và `useIspaForm` từ package. Khi một dòng bị xóa, thông báo của các dòng khác vẫn đi theo đúng dòng.

## Reset, và form trong hộp thoại

`initial` chỉ được đọc một lần. Khi chuyển sang bản ghi khác, bạn có hai cách:

- **Cho hộp thoại một `key` mới** mỗi lần mở, khi đó React tạo một form mới. [Bài hướng dẫn](/guides/first-crud-react#5-viet-hop-thoai) làm theo cách này.
- **Gọi `form.reset(values)`** khi hộp thoại mở. Các giá trị này trở thành giá trị ban đầu mới, và mọi thông báo được gỡ.

`form.reset()` không truyền giá trị, hoặc một button có `type="reset"`, đưa form về giá trị ban đầu. Khi form được reset hoặc đóng, lần gửi đang chạy bị hủy: `signal` của nó được abort và phản hồi đến muộn không được hiển thị. Tuy vậy, server có thể đã lưu dữ liệu rồi.

`destroyOnClose` trên `IModal` gỡ nội dung của hộp thoại đã đóng, nên không còn gì của nó nằm lại trên trang. Mặc định tùy chọn này tắt.

## Giới hạn

- Hook dành cho React chạy trên trình duyệt. Với Next.js, form phải nằm trong client component.
- Hook không lưu bản nháp và không cảnh báo khi người dùng rời trang lúc còn thay đổi chưa lưu.
- Trường nằm trong một panel đang đóng của `ICollapse` chỉ được tìm thấy để chuyển focus khi panel có `forceRender`.
- Nếu lượt kiểm tra nào giá trị cũng bị thay đổi, form dừng lại sau mười lượt. Khi đó `onFailed` nhận `outOfDate: true`, và trang của bạn phải thông báo cho người dùng.

Tài liệu tham chiếu nằm ở trang [form](/components/form), còn mẫu [Lỗi từ server](/patterns#server-errors) có bản xem trước.
