---
title: Ngày và giờ
description: Date picker trả về giá trị gì trong Vue, React và Blade, cách gửi lên server mà không bị lệch ngày, và cách xử lý nội dung không phải là ngày.
---

Phần lớn lỗi về ngày tháng đến từ một sự nhầm lẫn: một **ngày**, chẳng hạn ngày sinh, bị xử lý như một **thời điểm**, chẳng hạn lúc thanh toán. Một ngày không có múi giờ. Trang này hướng dẫn cách giữ nguyên ngày đó từ trường nhập đến cơ sở dữ liệu.

## Giá trị mà picker trả về

| Framework | Giá trị | Cách lấy chuỗi `2027-03-01` |
| --- | --- | --- |
| Vue | Một giá trị `dayjs`, hoặc một chuỗi nếu bạn đặt `value-format` | `value-format="YYYY-MM-DD"` |
| React | Một `Date` theo múi giờ của trình duyệt, hoặc `null` | Một hàm nhỏ, xem phần [React](#react) |
| Blade | Một chuỗi trong dữ liệu của form | Đây là mặc định |

`format` là một thiết lập riêng, quyết định nội dung người dùng nhìn thấy và gõ vào. Trang có thể hiện `01/03/2027` và gửi `2027-03-01`.

## Vue

```vue
<script setup lang="ts">
import { IDatePicker, IFormItem } from '@ispa-tech/element-vue'
import { ref } from 'vue'

const delivery = ref<string | null>('2027-03-01')
</script>

<template>
  <IFormItem label="Delivery day" extra="Day/month/year">
    <IDatePicker v-model="delivery" value-format="YYYY-MM-DD" format="DD/MM/YYYY" />
  </IFormItem>
</template>
```

`delivery` luôn là một chuỗi. Bạn có thể so sánh hai chuỗi như vậy bằng `<` và đưa nguyên vào JSON.

## React

```tsx
import { IDatePicker, IFormItem } from '@ispa-tech/element-react'
import { useState } from 'react'

/** 2027-03-01, in the time zone of the browser. */
function toDay(date: Date) {
  const two = (value: number) => String(value).padStart(2, '0')
  return `${date.getFullYear()}-${two(date.getMonth() + 1)}-${two(date.getDate())}`
}

/** The other way. `new Date('2027-03-01')` is midnight in London, which is still 28 February in New York. */
function fromDay(day: string) {
  const [year, month, date] = day.split('-').map(Number)
  return new Date(year, month - 1, date)
}

export function DeliveryDay() {
  const [delivery, setDelivery] = useState('2027-03-01')

  return (
    <IFormItem label="Delivery day" htmlFor="delivery" extra="Day/month/year">
      <IDatePicker
        id="delivery"
        format="DD/MM/YYYY"
        value={delivery ? fromDay(delivery) : null}
        onChange={(date) => setDelivery(date ? toDay(date) : '')}
      />
    </IFormItem>
  )
}
```

Không dùng `date.toISOString().slice(0, 10)` cho một ngày. Kết quả tính theo UTC, nên ở các múi giờ phía đông London, trong đó có Việt Nam, ngày được gửi đi là ngày hôm trước.

## Blade

```blade
<x-ispa::form-item name="delivery" label="Delivery day" html-for="delivery" extra="Day/month/year">
    <x-ispa::date-picker id="delivery" name="delivery" format="DD/MM/YYYY" value-format="YYYY-MM-DD" :model-value="$order->delivery" min="2027-01-01" />
</x-ispa::form-item>
```

Form gửi `2027-03-01`. Khi Alpine chưa khởi động, trường gửi chính nội dung mà nó đang hiện; hãy bỏ `format` nếu không muốn server phải hiểu cả hai dạng.

Đặt kiểu `date` cho cột, và cast `'delivery' => 'date'` cho model. Trong các quy tắc, dùng `['required', 'date_format:Y-m-d']`.

## Ngày kèm giờ

Một cuộc họp hay một lần thanh toán là một thời điểm. Hãy đặt `show-time` (`showTime` trong React). Khi đó giá trị là giờ trên đồng hồ của người dùng, không kèm múi giờ. Trước khi gửi, hãy đổi sang UTC: dùng `toISOString()` trên `Date` của React, hoặc `.toDate().toISOString()` trên giá trị `dayjs` trong Vue. Form Blade gửi giờ trên đồng hồ đó dưới dạng chuỗi, nên server cần biết giờ này thuộc múi giờ nào. Khi hiện lại, hãy đổi thời điểm về múi giờ của người đọc.

## Nội dung không phải là ngày

Người dùng có thể gõ thay vì chọn. Với nội dung như `31/02/2027`, picker không tự đoán. Nội dung vẫn nằm trong trường kèm lý do, form không được gửi, và giá trị của bạn giữ nguyên như trước. Mọi package web hoạt động như vậy từ bản 2026.12.25.

Nếu không có form, không có gì ngăn code của bạn lưu. Hãy lắng nghe lý do và chỉ lưu khi lý do rỗng:

| Vue | React | Blade |
| --- | --- | --- |
| `@text-error` | `onTextError` | `x-on:text-error` |

Picker chỉ đọc được đúng định dạng mà nó hiện. Hãy ghi định dạng cạnh trường, như `extra` trong ví dụ ở trên.

## Những ngày không được chọn

`disabled-date` (Vue) và `disabledDate` (React) nhận một hàm cho biết một ngày có bị khóa hay không. Blade nhận `min`, `max` và một danh sách trong `:disabled-dates`. Người dùng không thể chọn hay gõ một ngày đã bị khóa.

Phần kiểm tra này chỉ chạy trong trình duyệt. Hãy kiểm tra cùng quy tắc đó trên server, và lưu ý rằng một bản ghi đã lưu có thể chứa một ngày mà hôm nay đã bị khóa.

Các trang [date picker](/components/date-picker), [range picker](/components/range-picker) và [time picker](/components/time-picker) có đầy đủ tùy chọn và ví dụ chạy trực tiếp.
