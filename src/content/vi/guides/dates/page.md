---
title: Ngày và giờ
description: Date picker trả về giá trị gì trong Vue, React và Blade, cách gửi giá trị đó lên server mà không bị lệch ngày, và cách xử lý nội dung không phải là ngày.
---

Phần lớn lỗi về ngày tháng bắt nguồn từ một nhầm lẫn: một **ngày**, chẳng hạn ngày sinh, lại bị xử lý như một **thời điểm**, chẳng hạn lúc thanh toán. Ngày thì không có múi giờ. Trang này hướng dẫn cách giữ nguyên ngày từ ô nhập cho đến cơ sở dữ liệu.

## Giá trị mà picker trả về

| Framework | Giá trị | Cách lấy chuỗi `2027-03-01` |
| --- | --- | --- |
| Vue | Một giá trị `dayjs`, hoặc một chuỗi nếu bạn đặt `value-format` | `value-format="YYYY-MM-DD"` |
| React | Một `Date` theo múi giờ của trình duyệt, hoặc `null` | Dùng một hàm nhỏ, xem phần [React](#react) |
| Blade | Một chuỗi trong dữ liệu của form | Mặc định đã là chuỗi này |

`format` là một thiết lập khác, quyết định nội dung mà người dùng nhìn thấy và gõ vào. Vì vậy, trang có thể hiển thị `01/03/2027` nhưng gửi đi `2027-03-01`.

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

`delivery` lúc nào cũng là một chuỗi, nên bạn có thể so sánh hai giá trị như vậy bằng `<` và đưa thẳng vào JSON.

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

Với một ngày, bạn không nên dùng `date.toISOString().slice(0, 10)`. Hàm này tính theo UTC, nên ở các múi giờ phía đông London, trong đó có Việt Nam, ngày được gửi đi là ngày hôm trước.

## Blade

```blade
<x-ispa::form-item name="delivery" label="Delivery day" html-for="delivery" extra="Day/month/year">
    <x-ispa::date-picker id="delivery" name="delivery" format="DD/MM/YYYY" value-format="YYYY-MM-DD" :model-value="$order->delivery" min="2027-01-01" />
</x-ispa::form-item>
```

Form gửi đi `2027-03-01`. Tuy nhiên, khi Alpine chưa khởi động, ô nhập gửi đúng nội dung mà nó đang hiển thị. Nếu bỏ `format`, server chỉ nhận một định dạng trong cả hai trường hợp.

Trong cơ sở dữ liệu, đặt kiểu `date` cho cột, còn trong model thì đặt cast `'delivery' => 'date'`. Phần quy tắc kiểm tra dùng `['required', 'date_format:Y-m-d']`.

## Ngày kèm giờ

Một cuộc họp hay một lần thanh toán là một thời điểm, nên bạn cần đặt `show-time` (`showTime` trong React). Giá trị nhận được là giờ trên đồng hồ của người dùng, không kèm múi giờ. Trước khi gửi, hãy đổi giá trị đó sang UTC bằng `toISOString()` trên `Date` của React, hoặc `.toDate().toISOString()` trên giá trị `dayjs` trong Vue. Riêng form Blade gửi giờ trên đồng hồ dưới dạng chuỗi, nên server phải biết giờ đó thuộc múi giờ nào. Đến khi hiển thị lại, bạn đổi thời điểm về múi giờ của người đọc.

## Nội dung không phải là ngày

Người dùng có thể gõ ngày thay vì chọn. Khi gặp nội dung như `31/02/2027`, picker không tự đoán ý người dùng mà giữ nguyên nội dung đó trong ô nhập và hiển thị lý do. Form không được gửi, còn giá trị của bạn vẫn như trước. Mọi package web hoạt động như vậy từ bản 2026.12.25.

Nếu ô ngày không nằm trong form, không có gì ngăn mã của bạn lưu dữ liệu. Khi đó, hãy lắng nghe event báo lý do và chỉ lưu khi lý do rỗng:

| Vue | React | Blade |
| --- | --- | --- |
| `@text-error` | `onTextError` | `x-on:text-error` |

Bạn nên ghi định dạng cần gõ cạnh ô nhập, như `extra` trong ví dụ ở trên.

## Các định dạng khác khi gõ

Mặc định, picker chỉ đọc được đúng `format` mà nó hiển thị. Một ô hiện `31 Dec 2026` thì dễ đọc nhưng gõ lại lâu. Từ bản 2026.12.28, `inputFormats` khai báo thêm những cách viết khác mà ô nhập chấp nhận, trong Vue, React và Blade:

| Vue | React | Blade |
| --- | --- | --- |
| `:input-formats="['D/M/YYYY', 'YYYYMMDD']"` | `inputFormats={['D/M/YYYY', 'YYYYMMDD']}` | `:input-formats="['D/M/YYYY', 'YYYYMMDD']"` |

Với `format="D MMM YYYY"`, người dùng gõ hoặc dán `31/12/2026` thì ô nhập hiển thị `31 Dec 2026`. Giá trị bạn lưu vẫn ở dạng như trước.

- **`format` được thử trước.** Các định dạng khác chỉ được dùng khi nội dung không khớp với nó.
- **Picker không đoán.** Thứ tự ngày và tháng lấy từ danh sách của bạn, không lấy theo ngôn ngữ của trang hay của trình duyệt. Nếu bạn khai báo cả `D/M/YYYY` lẫn `M/D/YYYY`, nội dung `01/02/2027` khớp với hai ngày khác nhau nên bị báo lỗi. Vì vậy chỉ khai báo một trong hai.
- `D` và `M` nhận một hoặc hai chữ số, còn `DD` và `MM` luôn cần đủ hai. `YY` là một năm từ 2000 đến 2099.
- Khi picker có chọn giờ, định dạng không có giờ sẽ giữ nguyên giờ của giá trị hiện tại, hoặc lấy 00:00.
- Week picker không dùng danh sách này.
- Trong Blade khi không có JavaScript, nội dung được gửi đi đúng như đã gõ, nên chỉ server đọc được.

## Khi nào nội dung gõ trở thành giá trị

Trong lúc người dùng đang gõ, chưa có gì được kiểm tra và giá trị của bạn chưa thay đổi. Nội dung chỉ được đọc khi người dùng nhấn Enter, rời khỏi ô hoặc gửi form. Nhấn Escape thì nội dung đang gõ bị bỏ và giá trị cũ hiện lại.

## Những ngày không được chọn

`disabled-date` (Vue) và `disabledDate` (React) nhận một hàm cho biết một ngày có bị khóa hay không. Còn Blade nhận `min`, `max` và một danh sách trong `:disabled-dates`. Ngày đã bị khóa thì người dùng không chọn được mà cũng không gõ được.

Tuy vậy, phần kiểm tra này chỉ chạy trong trình duyệt, nên server cũng phải kiểm tra theo cùng quy tắc. Bạn cũng cần lưu ý rằng một bản ghi đã lưu có thể chứa một ngày mà hôm nay đã bị khóa.

Đầy đủ tùy chọn và ví dụ chạy trực tiếp có ở các trang [date picker](/components/date-picker), [range picker](/components/range-picker) và [time picker](/components/time-picker).
