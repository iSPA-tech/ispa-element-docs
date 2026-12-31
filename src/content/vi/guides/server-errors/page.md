---
title: Hiển thị lỗi từ server trong form
description: Cách đưa lỗi trong phản hồi 422 của Laravel về đúng trường trong Vue, React, Blade và HTML thuần, báo cho người dùng những lỗi chưa hiển thị được và bỏ qua phản hồi đến muộn.
---

Có những giá trị đã qua hết các rule trên trình duyệt mà server vẫn không chấp nhận, ví dụ một cái tên đã có người dùng. Khi đó Laravel trả về status 422 kèm đoạn JSON dưới đây, và server khác cũng có thể trả về theo cách này:

```json
{ "message": "The email is taken.", "errors": { "email": ["The email is taken."] } }
```

Phần lớn trang này dành cho Vue. Phần dành cho [React](#react), [Blade](#blade) và [HTML thuần](#html-thuan) nằm ở cuối trang.

Trong Vue, từ bản 2026.12.24, `IForm` có phương thức `setFieldErrors(errors, values)` để hiển thị những lỗi này tại đúng trường. Bạn truyền nguyên object `errors` vào mà không cần chuyển đổi.

## Ví dụ hoàn chỉnh

```vue
<script setup lang="ts">
import { IAlert, IButton, IForm, IFormItem, IInput } from '@ispa-tech/element-vue'
import { reactive, ref } from 'vue'

const form = ref<InstanceType<typeof IForm>>()
const model = reactive({ name: '', email: '' })
const saving = ref(false)
const notice = ref('')

async function save(values: Record<string, unknown>) {
  if (saving.value) return
  saving.value = true
  notice.value = ''
  try {
    const response = await fetch('/api/members', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(values),
    })
    if (response.status === 422) {
      const { errors } = await response.json()
      const result = form.value?.setFieldErrors(errors, values)
      const other = Object.values(result?.unknown ?? {}).flat()
      const late = !result || Object.keys(result.stale).length > 0
      notice.value = [...other, late ? 'Nội dung đã thay đổi trong lúc lưu. Vui lòng lưu lại.' : ''].join(' ').trim()
    } else if (!response.ok) {
      notice.value = 'Không lưu được. Vui lòng thử lại.'
    }
  } catch {
    notice.value = 'Không kết nối được với server. Vui lòng thử lại.'
  } finally {
    saving.value = false
  }
}
</script>

<template>
  <IForm ref="form" :model="model" layout="vertical" @finish="save">
    <IAlert v-if="notice" variant="danger" :message="notice" />
    <IFormItem label="Họ tên" name="name"><IInput v-model="model.name" /></IFormItem>
    <IFormItem label="Email" name="email"><IInput v-model="model.email" /></IFormItem>
    <IButton native-type="submit" variant="primary" :loading="saving">Lưu</IButton>
  </IForm>
</template>
```

Tên lồng nhau được viết bằng dấu chấm như trong Laravel, ví dụ `address.city`, hoặc `rows.0.price` cho một dòng trong danh sách.

## Truyền đúng object của `finish`

Tham số thứ hai phải là chính object mà `finish` đưa ra, không phải bản sao như `{ ...values }`. Form dựa vào object này để biết phản hồi thuộc về lần gửi nào. Nhờ vậy, nếu người dùng đã sửa trường hoặc gửi lại form trong lúc chờ, lỗi của giá trị cũ sẽ không bị hiển thị ở giá trị mới.

Object do `validate()` trả về thì không dùng được ở đây. Nếu nút lưu nằm ngoài form, bạn hãy submit chính phần tử form rồi lưu dữ liệu trong `finish`:

```ts
form.value?.$el.requestSubmit()
```

## Hiển thị phần được trả về

`setFieldErrors` trả về những lỗi mà nó chưa hiển thị được, chia thành hai phần. Bạn cần hiển thị cả hai, nếu không người dùng sẽ thấy form không có phản ứng gì:

| Phần | Ý nghĩa |
| --- | --- |
| `unknown` | Form không có trường nào mang tên này. |
| `stale` | Lỗi đến quá muộn: trường đã được sửa hoặc đã bị gỡ, hoặc form đã được gửi lại hay reset. |

## Khi nào lỗi được gỡ bỏ

Lỗi được gỡ khi giá trị của trường thay đổi, khi dòng chứa trường bị xóa, hoặc khi lần gửi tiếp theo vượt qua các rule. Lỗi từ server không bao giờ chặn lần gửi tiếp theo, vì vậy người dùng vẫn có thể gửi lại đúng giá trị cũ.

Trong danh sách, mỗi dòng cần có `:key` riêng, ví dụ id của bản ghi, chứ không dùng số thứ tự. Khi đó lỗi luôn đi theo đúng dòng của nó.

## Hộp thoại giữ lại form

Form trong hộp thoại chỉnh sửa thường lần lượt hiển thị nhiều bản ghi trên cùng một model. Vì vậy, hãy gọi `resetFields()` trước khi ghi bản ghi tiếp theo vào model, để phản hồi đến muộn của bản ghi trước không hiển thị ở bản ghi sau:

```ts
function edit(member: Member) {
  form.value?.resetFields()
  Object.assign(model, member)
  open.value = true
}
```

Nếu model có trường `id`, form cũng dựa vào đó để nhận ra một bản ghi khác. Quy tắc đầy đủ nằm trong tài liệu tham chiếu của [form](/components/form).

## React

Bản React không có component form, nên bạn giữ các thông báo trong state và truyền từng thông báo vào `error` của `IFormItem` tương ứng:

```tsx
import { IAlert, IButton, IFormItem, IInput } from '@ispa-tech/element-react'
import { useState, type FormEvent } from 'react'

export function MemberForm() {
  const [email, setEmail] = useState('')
  const [errors, setErrors] = useState<Record<string, string[]>>({})
  const [notice, setNotice] = useState('')
  const [saving, setSaving] = useState(false)

  async function save(event: FormEvent) {
    event.preventDefault()
    if (saving) return
    setSaving(true)
    setErrors({})
    setNotice('')
    try {
      const response = await fetch('/api/members', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ email }),
      })
      if (response.status === 422) setErrors((await response.json()).errors)
      else setNotice(response.ok ? 'Saved.' : 'Saving failed. Try again.')
    } catch {
      setNotice('The server could not be reached. Try again.')
    } finally {
      setSaving(false)
    }
  }

  // Without this, an error of a field that the form does not have would be shown nowhere.
  const other = Object.entries(errors).flatMap(([name, messages]) => (name === 'email' ? [] : messages))

  return (
    <form noValidate onSubmit={save}>
      {[...other, notice].filter(Boolean).map((text) => <IAlert key={text}>{text}</IAlert>)}
      <IFormItem label="Email" htmlFor="email" error={errors.email?.[0]}>
        <IInput
          id="email"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value)
            setErrors((old) => ({ ...old, email: [] })) // the message goes when its field changes
          }}
        />
      </IFormItem>
      <IButton type="submit" variant="primary" loading={saving}>Save</IButton>
    </form>
  )
}
```

Trang [CRUD đầu tiên với React](/guides/first-crud-react) có một hộp thoại hoàn chỉnh, gồm cả phần chuyển focus đến trường đầu tiên bị lỗi. Nếu dùng một thư viện form, bạn cũng chỉ cần truyền thông báo của thư viện đó vào `error`.

## Blade

Với Blade, bạn không cần nối thêm gì. Khi dữ liệu không hợp lệ, Laravel đưa người dùng trở lại trang trước, `x-ispa::form-item` hiển thị thông báo ứng với `name` của nó, và trường giữ nguyên nội dung đã nhập. Controller chỉ cần kiểm tra dữ liệu bằng `$request->validate()` hoặc một form request.

Có hai trường hợp phải thêm một thuộc tính, cả hai được giải thích trong phần [Form và hộp thoại khi đang lưu](/getting-started/blade#form-va-hop-thoai-khi-dang-luu):

- Khi một trang có nhiều form trùng tên trường, mỗi form cần `form-key` để chỉ form vừa gửi hiển thị lỗi.
- Form nằm trong hộp thoại cần `:open` để hộp thoại mở lại khi server báo lỗi.

Nếu script của bạn tự gửi form bằng `fetch`, phản hồi 422 sẽ ở dạng JSON. Các trường Blade không có phương thức nào để hiển thị phản hồi này, nên bạn phải tự ghi thông báo vào trang, hoặc để form được gửi theo cách thông thường.

## HTML thuần

`<ispa-form>` hiển thị những lỗi mà trình duyệt phát hiện tại từng trường. Khi bạn đưa thông báo của server cho trình duyệt bằng `setCustomValidity`, thông báo đó cũng hiện ra tại cùng vị trí:

```js
function showErrors(form, errors) {
  for (const [name, messages] of Object.entries(errors)) {
    form.elements.namedItem(name)?.setCustomValidity(messages[0])
  }
  // Writes the messages under the fields, and moves the focus to the first one.
  form.reportValidity()
  // The messages stay until a field changes, but they do not stop the next save.
  for (const field of form.elements) field.setCustomValidity('')
}
```

- `<ispa-form>` bao quanh thẻ `<form>`, như trong phần [Form](/getting-started/html#form).
- Trường có thuộc tính `data-message` sẽ hiển thị nội dung của thuộc tính này thay cho thông báo của server. Với trường mà server có thể báo lỗi, bạn nên dùng thuộc tính của từng loại kiểm tra, chẳng hạn `data-value-missing`.
- Lỗi có tên không khớp với trường nào sẽ không được hiển thị, nên bạn cần tự đưa lỗi đó lên phía trên form.

Bài [CRUD đầu tiên với HTML thuần](/guides/first-crud-html#5-viet-script) có đủ mã nguồn của cả trang.
