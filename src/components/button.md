# Button
Commonly used button.

### Global Component
```js
//  app.js
import Button from 'ispa-element/button';

app.component('i-button', Button);
```

### Just use at component

```js
//  component.vue
import Button from 'ispa-element/button';

export default {
  components: {'i-button': Button},
}
```

## Basic Usage
<ButtonBasic/>

```html
<i-button>Default</i-button>
<i-button type="secondary">Secondary</i-button>
<i-button type="primary">Primary</i-button>
<i-button type="success">Success</i-button>
<i-button type="info">Info</i-button>
<i-button type="warning">Warning</i-button>
<i-button type="danger">Danger</i-button>
```

## Disabled Button
The `disabled` attribute determines if the button is disabled.

<ButtonDisabled/>

```html
<i-button disabled>Default</i-button>
<i-button disabled type="secondary">Secondary</i-button>
<i-button disabled type="primary">Primary</i-button>
<i-button disabled type="success">Success</i-button>
<i-button disabled type="info">Info</i-button>
<i-button disabled type="warning">Warning</i-button>
<i-button disabled type="danger">Danger</i-button>
```

## Sizes
Besides default size, Button component provides three additional sizes for you to choose among different scenarios.

<ButtonSizes/>

```html
<i-button type="info" size="xl">Info</i-button>
<i-button type="info" size="lg">Info</i-button>
<i-button type="info">Info</i-button>
<i-button type="info" size="sm">Info</i-button>
<i-button type="info" size="xs">Info</i-button>
```

## Loading Button
Click the button to load data, then the button displays a loading state.

<ButtonLoading/>

```html
<i-button loading type="info">Info</i-button>
```

## Attributes

| Attribute        | Description           | Type  | Accepted values | Default |
|:-------------|:-------------|:-----|:-----|:-----|
| type      | button type | string | `primary` / `secondary` / `success` / `warning` / `danger` / `info` / `default` | `default` |
| size      | button size | string | `xl` / `lg` / `md` / `sm` / `xs` | `md` |
| icon      | Icon class name | string | — | — |
| icon-loading      | Icon Loading class name | string | — | `fa fa-spin fa-spinner` |
| block      | Full width button | boolean | — | false |
| loading      | Display loading icon & disabled button | boolean | — | false |
| disabled      | Disabled the button | boolean | — | false |
| plain      | Determine whether it's a simple plain button | boolean | — | false |
| flat      | Determine whether it's a flat button | boolean | — | false |
| round      | Determine whether it's a round button | boolean | — | false |
