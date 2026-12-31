---
title: Hiển thị lỗi từ server trong form
description: Cách đưa lỗi trong phản hồi 422 của Laravel về đúng trường trong Vue, React, Blade và HTML thuần, báo cho người dùng những lỗi chưa hiển thị được và bỏ qua phản hồi đến muộn.
---

Có những giá trị đã qua hết các rule trên trình duyệt mà server vẫn không chấp nhận, ví dụ một cái tên đã có người dùng. Khi đó Laravel trả về status 422 kèm đoạn JSON dưới đây, và server khác cũng có thể trả về theo cách này:

```json
{ "message": "The email is taken.", "errors": { "email": ["The email is taken."] } }
```

Phần đầu trang dành cho Vue, sau đó là [React](#react), [Blade](#blade) và [HTML thuần](#html-thuan).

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
      notice.value = [...other, late ? 'The form changed while it was saved. Save again.' : ''].join(' ').trim()
    } else if (!response.ok) {
      notice.value = 'Saving failed. Try again.'
    }
  } catch {
    notice.value = 'The server could not be reached. Try again.'
  } finally {
    saving.value = false
  }
}
</script>

<template>
  <IForm ref="form" :model="model" layout="vertical" @finish="save">
    <IAlert v-if="notice" variant="danger" :message="notice" />
    <IFormItem label="Name" name="name"><IInput v-model="model.name" /></IFormItem>
    <IFormItem label="Email" name="email"><IInput v-model="model.email" /></IFormItem>
    <IButton native-type="submit" variant="primary" :loading="saving">Save</IButton>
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

`setErrors` của hook [useIspaForm](/guides/react-form) nhận nguyên object `errors`. Hook này có trong package từ bản 2026.12.28:

```tsx
import { IAlert, IButton, IFormItem, IInput, useIspaForm } from '@ispa-tech/element-react'
import { useState } from 'react'

export function MemberForm({ onSaved }: { onSaved: () => void }) {
  const [notice, setNotice] = useState('')
  const form = useIspaForm({
    initial: { email: '' },
    fields: { email: { label: 'Email' } },
    async onSubmit(values, { setErrors }) {
      setNotice('')
      try {
        const response = await fetch('/api/members', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(values),
        })
        if (response.ok) return onSaved()
        if (response.status !== 422) return setNotice('Saving failed. Try again.')
        const { unknown, stale } = setErrors((await response.json()).errors)
        const late = Object.keys(stale).length ? ['The form changed while it was saved. Save again.'] : []
        setNotice([...Object.values(unknown).flat(), ...late].join(' '))
      } catch {
        setNotice('The server could not be reached. Try again.')
      }
    },
  })

  return (
    <form {...form.props}>
      {notice && <IAlert variant="danger">{notice}</IAlert>}
      <IFormItem {...form.item('email')}><IInput {...form.control('email')} /></IFormItem>
      <IButton type="submit" variant="primary" loading={form.pending}>Save</IButton>
    </form>
  )
}
```

`unknown` và `stale` có nghĩa giống như bên Vue. Focus chuyển tới trường đầu tiên bị lỗi, và thông báo biến mất khi trường đó thay đổi.

**Nếu bạn dùng thư viện form hoặc tự quản lý state,** hãy truyền thông báo vào `error` của `IFormItem`. Khi đó, mã của bạn phải tự gỡ thông báo và hiển thị những lỗi không thuộc trường nào.

## Blade

Với Blade, bạn không cần nối thêm gì. Khi dữ liệu không hợp lệ, Laravel đưa người dùng trở lại trang trước, `x-ispa::form-item` hiển thị thông báo ứng với `name` của nó, và trường giữ nguyên nội dung đã nhập. Controller chỉ cần kiểm tra dữ liệu bằng `$request->validate()` hoặc một form request.

Có hai trường hợp phải thêm một thuộc tính, cả hai được giải thích trong phần [Form và hộp thoại khi đang lưu](/getting-started/blade#form-va-hop-thoai-khi-dang-luu):

- Khi một trang có nhiều form trùng tên trường, mỗi form cần `form-key` để chỉ form vừa gửi hiển thị lỗi.
- Form nằm trong hộp thoại cần `:open` để hộp thoại mở lại khi server báo lỗi.

### Form Blade do script gửi

Có lúc trang phải giữ nguyên, ví dụ khi một hộp thoại đang mở trên một danh sách dài. Khi đó script của bạn gửi form bằng `fetch`, và nếu dữ liệu không hợp lệ, Laravel trả về JSON. Từ bản 2026.12.28, `$ispaErrors` của plugin Alpine đưa các lỗi này về đúng form item. Bạn phải tự gọi hàm này, còn form gửi theo cách thông thường thì không cần đến nó.

```blade
<x-ispa::form method="post" :action="route('members.store')" novalidate send-once x-data="memberForm" x-on:submit.prevent="$dispatch('ispa-send-wait', send($el))">
    <p role="alert" class="mb-4 text-danger-ink" x-show="notice" x-text="notice" x-cloak></p>
    <x-ispa::form-item name="name" label="Name" html-for="name"><x-ispa::input id="name" name="name" /></x-ispa::form-item>
    <x-ispa::form-item name="email" label="Email" html-for="email"><x-ispa::input id="email" name="email" /></x-ispa::form-item>
    <x-ispa::button native-type="submit" variant="primary">Save</x-ispa::button>
</x-ispa::form>
```

Trong file JavaScript chính, trước `Alpine.start()`:

```js
Alpine.data('memberForm', () => ({
  notice: '',
  async send(form) {
    this.notice = ''
    const sent = new FormData(form)
    try {
      const answer = await fetch(form.action, { method: 'POST', body: sent, headers: { Accept: 'application/json' } })
      if (answer.status === 422) {
        const { unknown, stale } = this.$ispaErrors((await answer.json()).errors, { sent, form })
        const late = Object.keys(stale).length ? ['The form changed while it was saved. Save again.'] : []
        this.notice = [...Object.values(unknown).flat(), ...late].join(' ')
      } else if (answer.ok) location.assign((await answer.json()).url)
      else this.notice = answer.status === 419 ? 'This page is too old. Load it again.' : 'Nothing was saved. Try again.'
    } catch {
      this.notice = 'The server could not be reached. Try again.'
    }
  },
}))
```

Controller vẫn kiểm tra dữ liệu như mọi khi, và khi thành công thì trả về JSON, ở đây là địa chỉ của trang tiếp theo: `return ['url' => route('members.index')];`.

- **Tên của lỗi chính là tên của form item,** kể cả tên có dấu chấm như `rows.0.price`. Lỗi của một phần tử trong danh sách, chẳng hạn `tags.0`, được hiển thị ở trường `tags`.
- **Focus** chuyển tới trường đầu tiên bị lỗi theo thứ tự trên trang. Nếu trường nằm trong panel hay tab đang đóng thì panel, tab đó được mở trước.
- **Thông báo được gỡ** khi trường của nó thay đổi, ở lần gọi tiếp theo, và khi form được reset. `$ispaErrors({})` gỡ tất cả.
- **`sent` là dữ liệu bạn đã gửi.** Nhờ nó, thông báo cho một trường đã bị sửa trong lúc chờ sẽ không được hiển thị mà được trả lại trong `stale`. `unknown` chứa những lỗi không có form item tương ứng.
- **Nhiều form trên một trang** không lẫn vào nhau, kể cả khi trùng tên trường. Lỗi được đưa vào `form` bạn truyền, hoặc vào form bao quanh phần tử. Mỗi trường cần có `id` riêng.
- **`ispa-send-wait` kèm promise** giúp `send-once` vẫn có tác dụng, nên form không gửi thêm lần nào cho tới khi có phản hồi.

Mỗi form chỉ nên gửi theo một cách. Thông báo do lần tải trang trước ghi ra vẫn nằm ở trường mà phản hồi mới không nhắc đến.

Ngoài Alpine, đây là một hàm thông thường: bạn `import { showFormErrors } from '@ispa-tech/element-alpine'` rồi gọi `showFormErrors(form, errors, sent)`.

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
- Từ bản 2026.12.28, trường có thuộc tính `data-message` cũng hiển thị thông báo của server. Ở các bản trước, nội dung của thuộc tính này chiếm chỗ của thông báo đó, nên với trường mà server có thể báo lỗi, bạn hãy dùng thuộc tính của từng loại kiểm tra, chẳng hạn `data-value-missing`.
- Lỗi có tên không khớp với trường nào sẽ không được hiển thị, nên bạn cần tự đưa lỗi đó lên phía trên form.

Bài [CRUD đầu tiên với HTML thuần](/guides/first-crud-html#5-viet-script) có đủ mã nguồn của cả trang.
