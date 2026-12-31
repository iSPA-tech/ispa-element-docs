---
title: Bắt đầu với React Native
description: Cài component vào ứng dụng Expo hoặc React Native thuần, rồi thiết lập theme, ngôn ngữ và thông báo.
---

Package React Native có {% component-count platform="react-native" /%} component cho Android và iOS. Các component là view native, viết kiểu dáng bằng `StyleSheet` và không dùng WebView. Chúng chạy được trong Expo Go, không cần Tailwind, Reanimated hay thư viện cử chỉ. Package đã có sẵn khai báo kiểu TypeScript.

| Yêu cầu | Phiên bản |
| --- | --- |
| `react` | 19 |
| `react-native` | 0.81 trở lên |
| `react-native-svg` | 15 trở lên |
| `react-native-safe-area-context` | 5 trở lên |

## Cài đặt

Trong ứng dụng dùng Expo:

```bash
npx expo install react-native-svg react-native-safe-area-context
npm install --save-exact @ispa-tech/element-react-native
```

Nếu ứng dụng không dùng Expo, bạn cài cả ba package bằng `npm install`, rồi chạy `pod install` trong thư mục `ios`.

## Dùng component

Bạn không phải đăng ký component hay nạp file CSS nào, chỉ cần import rồi dùng:

```tsx
import { useState } from 'react'
import { View } from 'react-native'
import { IButton, IFormItem, IInput, IModal, ISwitch } from '@ispa-tech/element-react-native'

export function Profile() {
  const [name, setName] = useState('')
  const [news, setNews] = useState(true)
  const [open, setOpen] = useState(false)

  return (
    <View style={{ gap: 20 }}>
      <IFormItem label="Name" required error={name ? '' : 'Enter a name'}>
        <IInput value={name} onChange={setName} autoComplete="name" />
      </IFormItem>
      <ISwitch value={news} onChange={setNews} title="Send me the news" />
      <IButton variant="primary" disabled={!name} onPress={() => setOpen(true)}>
        Save
      </IButton>
      <IModal open={open} title="Save the profile?" onClose={() => setOpen(false)} onOk={() => setOpen(false)}>
        {name} {news ? 'gets' : 'does not get'} the news.
      </IModal>
    </View>
  )
}
```

- **Giá trị.** `onChange` nhận thẳng giá trị mới, kể cả ở các ô nhập chữ. Nếu bạn không truyền `value`, component tự giữ giá trị và bắt đầu từ `defaultValue`.
- **Sự kiện bấm** là `onPress`. Ở những chỗ package React dùng `className` thì package này dùng `style`.
- **Form.** `IFormItem` hiện nhãn, dòng hướng dẫn và nội dung `error` mà bạn truyền vào. Component này không tự kiểm tra dữ liệu, nên dùng được với mọi thư viện form.
- **Tên cho trình đọc màn hình.** Ô nhập lấy nhãn của form item bao ngoài. Nếu không có form item, bạn phải truyền `label`. Với button chỉ có icon, bạn cần truyền `accessibilityLabel`.

## Đặt provider quanh ứng dụng

Component vẫn chạy được khi không có provider. Bạn chỉ cần thêm provider khi muốn đặt màu riêng, chọn ngôn ngữ hoặc dùng toast:

```tsx
import { IspaProvider, IToaster } from '@ispa-tech/element-react-native'
import { SafeAreaProvider } from 'react-native-safe-area-context'
import { Profile } from './profile'

const theme = { primary: '#7c3aed' }

export function App() {
  return (
    <SafeAreaProvider>
      <IspaProvider theme={theme} locale="en-US">
        <Profile />
        <IToaster insets={{ bottom: 60 }} />
      </IspaProvider>
    </SafeAreaProvider>
  )
}
```

`IToaster` hiển thị các thông báo của `toast`, còn `insets` chừa chỗ cho thanh tab, trong ví dụ là 60. Mỗi khi nhận một object `theme` mới, mọi component đều phải render lại, vì vậy bạn hãy đặt object này bên ngoài component hoặc trong `useMemo`.

## Hộp thoại, sheet và thông báo

Modal và drawer mở khi `open` là `true`. Chúng không tự đóng, nên bạn phải đổi `open` trong `onClose`. Hàm `onClose` cũng được gọi khi người dùng bấm nút Back của Android hoặc chạm vào vùng tối bên ngoài.

```tsx
import { useState } from 'react'
import { IButton, IModal, toast } from '@ispa-tech/element-react-native'

export function DeleteOrder({ remove }: { remove: () => Promise<void> }) {
  const [asking, setAsking] = useState(false)

  const confirm = async () => {
    await remove()
    setAsking(false)
    toast.success('Order deleted')
  }

  return (
    <>
      <IButton danger onPress={() => setAsking(true)}>
        Delete
      </IButton>
      <IModal open={asking} title="Delete this order?" okText="Delete" onOk={confirm} onClose={() => setAsking(false)}>
        It cannot be brought back.
      </IModal>
    </>
  )
}
```

Button OK giữ trạng thái đang xử lý cho tới khi promise của `onOk` hoàn tất, và trong thời gian đó người dùng không đóng được hộp thoại. Nếu promise bị reject, hộp thoại vẫn mở, nên bạn hãy hiển thị lỗi và đặt giới hạn thời gian cho request. Bạn có thể gọi `toast` ở bất cứ đâu, kể cả bên ngoài component, miễn là ứng dụng có một `IToaster`.

## Chế độ tối và màu của bạn

Component theo chế độ sáng hoặc tối của điện thoại. Riêng ứng dụng Expo phải có `"userInterfaceStyle": "automatic"` trong `app.json` thì mới đổi theo được. Nếu ứng dụng có nút chuyển chế độ riêng, hãy truyền `colorScheme="light"` hoặc `colorScheme="dark"` cho `IspaProvider`.

Bạn chỉ cần đặt `primary`, package sẽ tính ra màu chữ trên nền màu đó, màu chữ cùng tông và màu nền nhạt, đều đủ tương phản ở cả hai chế độ. Các tùy chọn của `theme`:

| Tùy chọn | Tác dụng |
| --- | --- |
| `primary` | Màu chính, viết dạng mã hex |
| `light`, `dark` | Từng màu riêng của bạn cho mỗi chế độ, ví dụ `{ surface: '#fffdf7' }` |
| `fontFamily` | Font chữ của component. Mặc định là font của hệ thống. |
| `radius`, `cardRadius` | Độ bo góc của button và ô nhập, và của card và hộp thoại. Mặc định là 8 và 12. |
| `expressive` | Đặt `true` để có chuyển động dài hơn và hiệu ứng nảy khi chọn |

Các màn hình do bạn tự viết cũng lấy được bộ màu này qua `useIspaConfig().theme.colors`.

## Chữ hiển thị và ngôn ngữ

Các dòng chữ trong component có sẵn tiếng Anh và tiếng Việt. Khi `locale` là tiếng Việt, ví dụ `vi-VN`, component hiện chữ tiếng Việt, còn lại đều hiện tiếng Anh. Component không tự đổi chữ theo ngôn ngữ của điện thoại, vì ứng dụng của bạn có thể không hỗ trợ ngôn ngữ đó. Số và ngày cũng theo `locale`, hoặc theo điện thoại nếu bạn không truyền.

Nếu muốn dùng ngôn ngữ khác hoặc đổi từ ngữ, bạn truyền `t`. Tên các khóa nằm trong bảng Chuỗi văn bản trên từng trang component:

```tsx
import { IspaProvider } from '@ispa-tech/element-react-native'
import type { ReactNode } from 'react'

const texts: Record<string, string> = {
  'ispa.modal.close': 'Fermer',
  'ispa.datepicker.today': "Aujourd'hui",
}
const t = (key: string, fallback: string) => texts[key] ?? fallback

export function Texts({ children }: { children: ReactNode }) {
  return (
    <IspaProvider locale="fr-FR" t={t}>
      {children}
    </IspaProvider>
  )
}
```

## Trên điện thoại

- **Vùng chạm.** Các cỡ `xs`, `sm`, `base`, `md` và `lg` cao 28, 36, 48, 52 và 56. Component nhỏ hơn vẫn nhận chạm trong vùng 48 x 48, trừ button nhỏ nằm bên trong một component khác.
- **Chữ lớn.** Chiều cao chỉ là mức tối thiểu, nên khi người dùng tăng cỡ chữ của điện thoại, component cao lên theo và không cắt chữ.
- **Sheet.** Select và các component chọn ngày, giờ mở một sheet từ cạnh dưới màn hình. Tooltip hiện khi người dùng nhấn giữ.
- **Table.** Khi chiều rộng dưới 600, `ITable` hiện mỗi hàng thành một card. Nếu muốn giữ dạng cột và cuộn ngang, hãy truyền `layout="table"`.

## Table và tree dài

Mặc định, `ITable` và `ITree` cao bằng tổng các hàng và cuộn cùng trang chứa chúng. Với dữ liệu dài, bạn hãy đặt `scrolls` để phần hàng tự cuộn. Khi đó, component chỉ render những hàng nằm gần vùng đang thấy:

```tsx
import { ITable } from '@ispa-tech/element-react-native'
import { View } from 'react-native'

interface Order {
  id: number
  customer: string
}

const columns = [
  { title: 'Order', dataIndex: 'id' },
  { title: 'Customer', dataIndex: 'customer' },
]

export function Orders({ orders }: { orders: Order[] }) {
  return (
    <View style={{ flex: 1 }}>
      <ITable scrolls pagination={false} rowKey="id" dataSource={orders} columns={columns} />
    </View>
  )
}
```

Phần tử bao ngoài phải có chiều cao riêng, chẳng hạn một màn hình có `flex: 1`, và không được là một `ScrollView` cuộn dọc.

## Giữ màn hình chạy nhanh

Những component chỉ nhận giá trị đơn giản sẽ không render lại khi các giá trị đó không đổi. Để giữ được như vậy, bạn nên:

- Đặt `columns` của table, `options` của select và `renderTitle` của tree bên ngoài component, hoặc trong `useMemo`.
- Đặt hàm xử lý trong `useCallback`, hoặc để React Compiler lo phần này.
- Truyền một object mới khi một bản ghi hoặc một mục thay đổi. Nếu chỉ sửa bên trong object cũ, màn hình sẽ không đổi.

## Test bằng Jest

Jest không biên dịch các package trong `node_modules`, trong khi package này viết bằng ES module. Vì vậy, bạn cần thêm nó vào cấu hình Jest, bên cạnh React Native:

```js
transformIgnorePatterns: ['node_modules/(?!((jest-)?react-native|@react-native|@ispa-tech)/)'],
```

## Khác với package React

- React Native không có clipboard, nên `ICopyButton` nhận hàm `onCopy` để ghi nội dung, ví dụ bằng `expo-clipboard`.
- `IPopover`, `ITooltip` và `IPopconfirm` nhận đúng một phần tử con.
- `ITable` không có hàng mở rộng, chỉ giữ cố định được cột đầu tiên, và dạng card không sắp xếp được.
- `ISelect` không cho nhập tag tự do. Ngày và giờ chỉ chọn được, không gõ tay được.
- Package này có `toast` với `IToaster`, còn package React thì chưa có.

Để xem đủ mọi component, bạn có thể mở [ứng dụng Expo mẫu](https://github.com/iSPA-tech/ispa-element/tree/main/packages/react-native/example) trong repository.
