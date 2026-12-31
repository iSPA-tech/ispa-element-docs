---
title: Primeros pasos con React Native
description: Instala los componentes de React Native en una aplicación de Expo o de React Native sin Expo, y configura su tema, sus textos y sus mensajes.
---

El paquete de React Native tiene {% component-count platform="react-native" /%} componentes para Android e iOS. Son vistas nativas, con estilos definidos mediante `StyleSheet`, y no usan ningún WebView. No necesitan Tailwind, ni Reanimated, ni ninguna biblioteca de gestos, y funcionan en Expo Go. Los tipos de TypeScript forman parte del paquete.

| Requisito | Versión |
| --- | --- |
| `react` | 19 |
| `react-native` | 0.81 o posterior |
| `react-native-svg` | 15 o posterior |
| `react-native-safe-area-context` | 5 o posterior |

## Instalación

En una aplicación con Expo:

```bash
npx expo install react-native-svg react-native-safe-area-context
npm install --save-exact @ispa-tech/element-react-native
```

En una aplicación sin Expo, instala los tres paquetes con `npm install` y después ejecuta `pod install` en la carpeta `ios`.

## Usa un componente

No hay nada que registrar ni ninguna hoja de estilos que cargar:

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

- **Valores.** `onChange` entrega directamente el valor nuevo, también en los campos de texto. Sin `value`, el componente guarda el valor por sí mismo y empieza con `defaultValue`.
- **Las pulsaciones** se reciben con `onPress`, y hay `style` donde el paquete de React tiene `className`.
- **Formularios.** `IFormItem` muestra la etiqueta, el texto de ayuda y el `error` que le indiques. No comprueba nada, así que cualquier biblioteca de formularios funciona con él.
- **Nombres para un lector de pantalla.** Un campo toma la etiqueta del elemento de formulario que lo rodea. Sin un elemento de formulario, dale una `label`. Un botón que solo tenga un icono necesita una `accessibilityLabel`.

## Envuelve la aplicación con el provider

Los componentes funcionan sin un provider. Añade uno si quieres usar tu propio color, un idioma o los toasts:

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

`IToaster` dibuja los mensajes de `toast`. Sus `insets` dejan libre una barra de pestañas, en este caso una de 60. Mantén el objeto `theme` fuera del componente o dentro de un `useMemo`, porque todos los componentes se vuelven a dibujar cuando reciben uno nuevo.

## Diálogos, paneles y mensajes

Un modal y un drawer están abiertos mientras `open` es true. No se cierran solos: cambia `open` en `onClose`. `onClose` también se ejecuta cuando la persona pulsa el botón de retroceso de Android o la zona oscura.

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

El botón OK permanece ocupado hasta que termina la promesa de `onOk`, y mientras tanto la persona no puede cerrar el diálogo. Cuando la promesa se rechaza, el diálogo sigue abierto: muestra el error y pon un límite de tiempo a la petición. `toast` se puede llamar desde cualquier lugar, también fuera de un componente, y necesita un `IToaster` en la aplicación.

## Modo oscuro y tus colores

Los componentes siguen la configuración clara u oscura del teléfono. Una aplicación de Expo solo lo hace con `"userInterfaceStyle": "automatic"` en `app.json`. Cuando la aplicación tenga su propio selector, pasa `colorScheme="light"` o `colorScheme="dark"` a `IspaProvider`.

A partir de `primary`, el paquete genera el texto que va sobre el color, el texto de ese color y su relleno suave, cada uno con suficiente contraste en los dos temas. Estas son las opciones de `theme`:

| Opción | Qué establece |
| --- | --- |
| `primary` | El color primario, como valor hexadecimal |
| `light`, `dark` | Colores concretos propios para cada tema, como `{ surface: '#fffdf7' }` |
| `fontFamily` | La fuente de los componentes. La predeterminada es la fuente del sistema. |
| `radius`, `cardRadius` | Las esquinas de los botones y campos, y las de las tarjetas y diálogos. Los valores predeterminados son 8 y 12. |
| `expressive` | `true` da movimientos más largos y una selección con efecto de rebote |

Tus propias pantallas pueden leer los mismos colores con `useIspaConfig().theme.colors`.

## Textos e idioma

Los componentes tienen textos en inglés y en vietnamita. Están en vietnamita cuando `locale` lo es, por ejemplo `vi-VN`, y en inglés en los demás casos. El idioma del teléfono no cambia los textos, porque es posible que tu aplicación no tenga ese idioma. Los números y las fechas también siguen a `locale`, o al teléfono cuando lo omites.

Para otro idioma, u otras palabras, proporciona `t`. Las claves están en la tabla de la sección Textos de la página de cada componente:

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

## En un teléfono

- **Pantalla táctil.** Los tamaños `xs`, `sm`, `base`, `md` y `lg` miden 28, 36, 48, 52 y 56 de alto. Un control más pequeño sigue respondiendo al toque en un área de 48 por 48, salvo un botón pequeño que esté dentro de otro control.
- **Texto grande.** Las alturas son valores mínimos, así que un control crece con el tamaño del texto del teléfono y no recorta su texto.
- **Paneles inferiores.** Los selects, las fechas y las horas abren un panel desde la parte inferior. Un tooltip se abre con una pulsación larga.
- **Tablas.** `ITable` muestra sus filas como tarjetas cuando mide menos de 600 de ancho. Pasa `layout="table"` para conservar las columnas y desplazarte en horizontal.

## Tablas y árboles largos

`ITable` e `ITree` miden tanto como sus filas y se sitúan dentro de la página con desplazamiento que los rodea. Para datos extensos, activa `scrolls`. En ese caso, las filas se desplazan por sí solas y únicamente se dibujan las que están cerca de las visibles:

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

El elemento padre necesita una altura propia, como una pantalla con `flex: 1`, y no debe ser un `ScrollView` que se desplace en vertical.

## Pantallas rápidas

Un control que recibe valores simples no se vuelve a dibujar mientras reciba los mismos. Tres hábitos permiten mantenerlo así:

- Mantén las `columns` de una tabla, las `options` de un select y el `renderTitle` de un árbol fuera del componente, o dentro de un `useMemo`.
- Guarda los manejadores en un `useCallback`, o deja que lo haga React Compiler.
- Entrega un registro o un nodo modificado como un objeto nuevo. Un cambio dentro del anterior no se refleja.

## Pruebas con Jest

Jest no transforma los paquetes de `node_modules`, y este paquete está formado por módulos ES. Indícalo en la configuración de Jest, junto a React Native:

```js
transformIgnorePatterns: ['node_modules/(?!((jest-)?react-native|@react-native|@ispa-tech)/)'],
```

## Diferencias con el paquete de React

- React Native no tiene portapapeles. `ICopyButton` recibe un `onCopy` que escribe el texto, por ejemplo con `expo-clipboard`.
- `IPopover`, `ITooltip` e `IPopconfirm` reciben un solo elemento como hijo.
- `ITable` no tiene filas expandibles, solo su primera columna puede quedarse fija y las tarjetas no permiten ordenar.
- `ISelect` no tiene tags libres. Las fechas y las horas se eligen, no se escriben.
- Existe `toast` con `IToaster`, que el paquete de React no tiene.

El repositorio incluye [una aplicación de Expo](https://github.com/iSPA-tech/ispa-element/tree/main/packages/react-native/example) que muestra todos los componentes.
