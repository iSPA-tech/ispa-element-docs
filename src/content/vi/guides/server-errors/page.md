---
title: Hiển thị lỗi từ server trong form Vue
description: Đưa lỗi của phản hồi Laravel 422 vào đúng trường của IForm, báo cho người dùng những lỗi chưa hiển thị được và bỏ qua phản hồi đến muộn.
---

Server có thể từ chối những giá trị mà mọi rule trên trình duyệt đã chấp nhận, ví dụ khi tên đã có người dùng. Từ bản 2026.12.24, `IForm` có phương thức `setFieldErrors(errors, values)` để hiển thị các lỗi này tại đúng trường. Phương thức nhận nguyên object `errors` trong phản hồi 422 của Laravel.

Trang này áp dụng cho Vue. React chưa có component form, vì vậy bạn truyền thông báo vào `IFormItem` qua prop `error`. Trong Blade, `x-ispa::form-item` tự đọc error bag.

Trong Blade, khi một trang có nhiều form trùng tên trường, hãy dùng `form-key` để chỉ form đã gửi hiện lỗi, xem [Blade](/getting-started/blade#form-va-hop-thoai-khi-dang-luu).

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
