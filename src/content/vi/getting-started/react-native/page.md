---
title: Bắt đầu với React Native
description: Cài component vào ứng dụng Expo hoặc React Native thuần, rồi đặt theme, chữ hiển thị và thông báo.
---

Package React Native có {% component-count platform="react-native" /%} component cho Android và iOS. Đây là các view native, kiểu dáng viết bằng `StyleSheet`, và không dùng WebView. Component không cần Tailwind, Reanimated hay thư viện cử chỉ, và chạy được trong Expo Go. Package có sẵn kiểu TypeScript.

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

Trong ứng dụng không dùng Expo, cài cả ba package bằng `npm install`, rồi chạy `pod install` trong thư mục `ios`.

## Dùng component

Bạn không phải đăng ký gì và không phải nạp file CSS nào:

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

- **Giá trị.** `onChange` nhận thẳng giá trị mới, kể cả ở các ô nhập chữ. Khi không có `value`, component tự giữ giá trị và bắt đầu từ `defaultValue`.
- **Sự kiện bấm** là `onPress`. Chỗ package React dùng `className` thì ở đây dùng `style`.
- **Form.** `IFormItem` hiện nhãn, dòng hướng dẫn và nội dung `error` mà bạn truyền vào. Component này không tự kiểm tra dữ liệu, nên dùng được với mọi thư viện form.
- **Tên cho trình đọc màn hình.** Ô nhập lấy nhãn của form item bao ngoài. Khi không có form item, hãy truyền `label`. Button chỉ có icon cần `accessibilityLabel`.

## Đặt provider quanh ứng dụng

Component chạy được khi không có provider. Bạn cần provider khi muốn đặt màu riêng, chọn ngôn ngữ hoặc dùng toast:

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

`IToaster` hiện các thông báo của `toast`. `insets` chừa chỗ cho thanh tab, trong ví dụ là 60. Hãy đặt object `theme` bên ngoài component hoặc trong `useMemo`, vì mỗi lần nhận một object mới, mọi component đều được vẽ lại.

## Hộp thoại, sheet và thông báo

Modal và drawer mở khi `open` là `true`. Chúng không tự đóng: bạn đổi `open` trong `onClose`. `onClose` cũng được gọi khi người dùng bấm nút Back của Android hoặc chạm vào vùng tối bên ngoài.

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

Button OK ở trạng thái đang xử lý cho tới khi promise của `onOk` hoàn tất. Bạn gọi được `toast` ở bất cứ đâu, kể cả bên ngoài component, miễn là ứng dụng có một `IToaster`.

## Chế độ tối và màu của bạn

Component theo chế độ sáng hoặc tối của điện thoại. Với ứng dụng Expo, điều này cần `"userInterfaceStyle": "automatic"` trong `app.json`. Khi ứng dụng có nút chuyển chế độ riêng, hãy truyền `colorScheme="light"` hoặc `colorScheme="dark"` cho `IspaProvider`.

Từ `primary`, package tính ra màu chữ trên nền màu đó, màu chữ cùng tông và nền nhạt, đủ tương phản ở cả hai chế độ. Các tùy chọn của `theme`:

| Tùy chọn | Tác dụng |
| --- | --- |
| `primary` | Màu chính, viết dạng mã hex |
| `light`, `dark` | Từng màu riêng của bạn cho mỗi chế độ, ví dụ `{ surface: '#fffdf7' }` |
| `fontFamily` | Font chữ của component. Mặc định là font của hệ thống. |
| `radius`, `cardRadius` | Độ bo góc của button và ô nhập, và của card và hộp thoại. Mặc định là 8 và 12. |
| `expressive` | `true` cho chuyển động dài hơn và hiệu ứng nảy khi chọn |

Màn hình của bạn đọc được cùng bộ màu này qua `useIspaConfig().theme.colors`.

## Chữ hiển thị và ngôn ngữ

Component có sẵn chữ tiếng Anh và tiếng Việt. Chữ là tiếng Việt khi `locale` là tiếng Việt, ví dụ `vi-VN`, và là tiếng Anh trong các trường hợp khác. Ngôn ngữ của điện thoại không làm đổi các chữ này, vì ứng dụng của bạn có thể không có ngôn ngữ đó. Số và ngày cũng theo `locale`, hoặc theo điện thoại khi bạn không truyền.

Để dùng ngôn ngữ khác hoặc thay cách gọi, hãy truyền `t`. Tên các khóa nằm trong bảng Chuỗi văn bản trên từng trang component:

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
- **Chữ lớn.** Chiều cao là mức tối thiểu, nên component cao lên theo cỡ chữ của điện thoại và không cắt chữ.
- **Sheet.** Ô chọn, ngày và giờ mở một sheet từ cạnh dưới. Tooltip hiện khi nhấn giữ.
- **Table.** `ITable` hiện mỗi hàng thành một card khi chiều rộng dưới 600. Truyền `layout="table"` để giữ dạng cột và cuộn ngang.

## Table và tree dài

`ITable` và `ITree` cao bằng tổng các hàng và nằm trong trang cuộn bao ngoài. Với dữ liệu dài, hãy đặt `scrolls`. Khi đó phần hàng tự cuộn, và chỉ những hàng gần vùng đang thấy được vẽ:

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

Component nhận giá trị đơn giản không được vẽ lại khi các giá trị vẫn như cũ. Ba thói quen giúp giữ được điều đó:

- Đặt `columns` của table, `options` của ô chọn và `renderTitle` của tree bên ngoài component, hoặc trong `useMemo`.
- Đặt hàm xử lý trong `useCallback`, hoặc để React Compiler lo việc này.
- Khi một bản ghi hoặc một mục thay đổi, hãy truyền một object mới. Sửa bên trong object cũ thì màn hình không đổi.

## Test bằng Jest

Jest không biên dịch các package trong `node_modules`, còn package này viết bằng ES module. Hãy thêm nó vào cấu hình Jest, cạnh React Native:

```js
transformIgnorePatterns: ['node_modules/(?!((jest-)?react-native|@react-native|@ispa-tech)/)'],
```

## Khác với package React

- React Native không có clipboard. `ICopyButton` nhận hàm `onCopy` để ghi nội dung, ví dụ bằng `expo-clipboard`.
- `IPopover`, `ITooltip` và `IPopconfirm` nhận đúng một phần tử con.
- `ITable` không có hàng mở rộng, chỉ giữ cố định được cột đầu tiên, và dạng card không sắp xếp được.
- `ISelect` không cho nhập tag tự do. Ngày và giờ được chọn, không gõ tay.
- Có `toast` với `IToaster`, là phần mà package React chưa có.

Repository có [một ứng dụng Expo](https://github.com/iSPA-tech/ispa-element/tree/main/packages/react-native/example) hiện đủ mọi component.
