---
title: Getting started with React Native
description: Install the React Native components in an Expo app or a plain React Native app, and set their theme, texts and messages.
---

The React Native package has {% component-count platform="react-native" /%} components for Android and iOS. They are native views, styled with `StyleSheet`, and use no WebView. They need no Tailwind, no Reanimated and no gesture library, and they run in Expo Go. TypeScript types are part of the package.

| Needs | Version |
| --- | --- |
| `react` | 19 |
| `react-native` | 0.81 or later |
| `react-native-svg` | 15 or later |
| `react-native-safe-area-context` | 5 or later |

## Install

In an app with Expo:

```bash
npx expo install react-native-svg react-native-safe-area-context
npm install --save-exact @ispa-tech/element-react-native
```

In an app without Expo, install the three packages with `npm install`, then run `pod install` in the `ios` folder.

## Use a component

There is nothing to register and no stylesheet to load:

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

- **Values.** `onChange` gives the new value itself, also in the text fields. Without `value` a component keeps the value itself and starts with `defaultValue`.
- **Presses** are `onPress`, and there is `style` where the React package has `className`.
- **Forms.** `IFormItem` shows the label, the help and the `error` you give it. It checks nothing, so any form library works with it.
- **Names for a screen reader.** A field takes the label of the form item around it. Without a form item, give it a `label`. A button with only an icon needs an `accessibilityLabel`.

## Put the provider around the app

The components work without a provider. Add one for your own colour, for a language, or for toasts:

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

`IToaster` draws the messages of `toast`. Its `insets` keep a tab bar free, here one of 60. Keep the `theme` object outside the component or in a `useMemo`, because every component is drawn again when it gets a new one.

## Dialogs, sheets and messages

A modal and a drawer are open while `open` is true. They do not close by themselves: change `open` in `onClose`. `onClose` also runs when a person presses the back button of Android or the dark area.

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

The OK button is busy until the promise of `onOk` is done, and the dialog cannot be closed by a person meanwhile. When the promise rejects, the dialog stays open: show the error, and give the request a time limit. `toast` can be called from anywhere, also outside a component, and needs one `IToaster` in the app.

## Dark mode and your colours

The components follow the light or dark setting of the phone. An Expo app does this only with `"userInterfaceStyle": "automatic"` in `app.json`. When the app has a switch of its own, pass `colorScheme="light"` or `colorScheme="dark"` to `IspaProvider`.

From `primary` the package makes the text on the colour, the text in the colour and its soft fill, each with enough contrast in both themes. These are the options of `theme`:

| Option | What it sets |
| --- | --- |
| `primary` | The primary colour, as a hex value |
| `light`, `dark` | Single colours of your own for each theme, such as `{ surface: '#fffdf7' }` |
| `fontFamily` | The font of the components. The default is the font of the system. |
| `radius`, `cardRadius` | The corners of buttons and fields, and those of cards and dialogs. The defaults are 8 and 12. |
| `expressive` | `true` gives longer movements and a selection that springs |

Your own screens can read the same colours with `useIspaConfig().theme.colors`.

## Texts and language

The components have English and Vietnamese texts. They are in Vietnamese when `locale` is, for example `vi-VN`, and in English otherwise. The language of the phone does not change the texts, because your app may not have that language. Numbers and dates follow `locale` too, or the phone when you leave it out.

For another language, or other words, give `t`. The keys are in the Strings table of each component page:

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

## On a phone

- **Touch.** The sizes `xs`, `sm`, `base`, `md` and `lg` are 28, 36, 48, 52 and 56 high. A smaller control still takes a tap in an area of 48 by 48, except a small button inside another control.
- **Large text.** Heights are minimums, so a control grows with the text size of the phone and does not cut its text.
- **Sheets.** Selects, dates and times open a sheet from the bottom. A tooltip opens on a long press.
- **Tables.** `ITable` shows its rows as cards when it is less than 600 wide. Pass `layout="table"` to keep the columns and scroll sideways.

## Long tables and trees

`ITable` and `ITree` are as high as their rows and stand in the scrolling page around them. For long data, set `scrolls`. The rows then scroll by themselves, and only those near the ones in sight are drawn:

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

The parent needs a height of its own, such as a screen with `flex: 1`, and must not be a `ScrollView` that goes up and down.

## Fast screens

A control that takes plain values is not drawn again while it gets the same ones. Three habits keep it that way:

- Keep the `columns` of a table, the `options` of a select and the `renderTitle` of a tree outside the component, or in a `useMemo`.
- Keep a handler in a `useCallback`, or let the React Compiler do that.
- Give a changed record or node as a new object. A change inside the old one does not show.

## Tests with Jest

Jest does not transform the packages in `node_modules`, and this package is made of ES modules. Name it in the Jest configuration, beside React Native:

```js
transformIgnorePatterns: ['node_modules/(?!((jest-)?react-native|@react-native|@ispa-tech)/)'],
```

## Differences from the React package

- React Native has no clipboard. `ICopyButton` takes an `onCopy` that writes the text, for example with `expo-clipboard`.
- `IPopover`, `ITooltip` and `IPopconfirm` take one element as their child.
- `ITable` has no rows that open, only its first column can stay in place, and the cards have no sorting.
- `ISelect` has no free tags. Dates and times are chosen, not typed.
- There is `toast` with `IToaster`, which the React package does not have.

The repository has [an Expo app](https://github.com/iSPA-tech/ispa-element/tree/main/packages/react-native/example) that shows every component.
