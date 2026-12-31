---
title: Hiển thị lỗi từ server trong form
description: Đưa lỗi của phản hồi Laravel 422 vào đúng trường trong Vue, React và Blade, báo cho người dùng những lỗi chưa hiển thị được và bỏ qua phản hồi đến muộn.
---

Server có thể từ chối những giá trị mà mọi rule trên trình duyệt đã chấp nhận, ví dụ khi tên đã có người dùng. Với yêu cầu như vậy, Laravel trả về status 422 kèm đoạn JSON dưới đây. Server khác cũng có thể trả lời theo cách này:

```json
{ "message": "The email is taken.", "errors": { "email": ["The email is taken."] } }
```

Phần lớn trang này dành cho Vue. Phần [React](#react) và [Blade](#blade) nằm ở cuối trang.

Trong Vue, từ bản 2026.12.24, `IForm` có phương thức `setFieldErrors(errors, values)` để hiển thị các lỗi này tại đúng trường. Phương thức nhận nguyên object `errors`.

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

Tên lồng nhau được viết bằng dấu chấm như trong Laravel: `address.city`, hoặc `rows.0.price` đối với một dòng trong danh sách.

## Truyền đúng object của `finish`

Tham số thứ hai là chính object mà `finish` đưa ra, không phải bản sao như `{ ...values }`. Nhờ object này, form biết phản hồi thuộc về lần gửi nào. Nếu người dùng đã sửa trường hoặc gửi lại form trong lúc chờ, lỗi của giá trị cũ sẽ không hiển thị tại giá trị mới.

Object do `validate()` trả về không được chấp nhận. Nếu nút lưu nằm ngoài form, hãy gửi chính phần tử form và lưu dữ liệu trong `finish`:

```ts
form.value?.$el.requestSubmit()
```

## Hiển thị phần được trả về

Phương thức trả về những lỗi chưa hiển thị. Bạn cần hiển thị cả hai phần, nếu không người dùng sẽ thấy form không phản hồi:

| Phần | Ý nghĩa |
| --- | --- |
| `unknown` | Form không có trường nào mang tên này. |
| `stale` | Lỗi đến muộn: trường đã được sửa hoặc đã bị gỡ, hoặc form đã được gửi lại hay reset. |

## Khi nào lỗi được gỡ bỏ

Lỗi được gỡ khi giá trị của trường thay đổi, khi dòng chứa trường bị xóa, hoặc khi lần gửi tiếp theo vượt qua các rule. Lỗi từ server không chặn lần gửi tiếp theo, vì vậy người dùng vẫn có thể gửi lại cùng một giá trị.

Trong danh sách, mỗi dòng cần có `:key` riêng, ví dụ id của bản ghi, thay vì dùng số thứ tự. Khi đó lỗi luôn đi theo đúng dòng.

## Hộp thoại giữ lại form

Form trong hộp thoại chỉnh sửa thường lần lượt hiển thị nhiều bản ghi trên cùng một model. Hãy gọi `resetFields()` trước khi ghi bản ghi tiếp theo, để phản hồi muộn của bản ghi trước không hiển thị ở bản ghi sau:

```ts
function edit(member: Member) {
  form.value?.resetFields()
  Object.assign(model, member)
  open.value = true
}
```

Form cũng nhận biết một bản ghi khác qua `id`, nếu model có trường này. Quy tắc đầy đủ nằm trong tài liệu tham chiếu của [form](/components/form).

## React

React không có component form. Hãy giữ các thông báo trong state và truyền từng thông báo vào `error` của `IFormItem` tương ứng:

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

Trang [CRUD đầu tiên với React](/guides/first-crud-react) có một hộp thoại hoàn chỉnh, có cả phần chuyển focus đến trường đầu tiên bị lỗi. Bạn cũng có thể dùng một thư viện form: chỉ cần truyền thông báo của thư viện vào `error`.

## Blade

Bạn không cần nối gì thêm. Khi yêu cầu bị từ chối, Laravel đưa người dùng trở lại trang trước, `x-ispa::form-item` hiện thông báo ứng với `name` của nó, và trường giữ nguyên nội dung đã nhập. Controller chỉ cần kiểm tra dữ liệu bằng `$request->validate()` hoặc một form request.

Có hai trường hợp cần thêm một thuộc tính, được giải thích trong phần [Form và hộp thoại khi đang lưu](/getting-started/blade#form-va-hop-thoai-khi-dang-luu):

- Khi một trang có nhiều form trùng tên trường, mỗi form cần `form-key`, để chỉ form đã gửi hiện lỗi.
- Form nằm trong hộp thoại cần `:open`, để hộp thoại mở lại sau khi yêu cầu bị từ chối.

Khi script của bạn tự gửi form bằng `fetch`, phản hồi 422 có dạng JSON. Các trường Blade không có phương thức để hiện phản hồi này: hãy tự ghi thông báo vào trang, hoặc để form được gửi theo cách thông thường.
