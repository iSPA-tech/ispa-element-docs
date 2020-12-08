# Button
Commonly used button.

## Basic Usage

Because VuePress applications are server-rendered in Node.js when generating static builds, any Vue usage must conform to the [universal code requirements](https://ssr.vuejs.org/en/universal.html). In short, make sure to only access Browser / DOM APIs in `beforeMount` or `mounted` hooks.

If you are using or demoing components that are not SSR friendly (for example containing custom directives), you can wrap them inside the built-in `<ClientOnly>` component:

## Disabled Button
<OtherComponent/>

## Attributes
| Attribute        | Description           | Type  | Accepted values | Default |
|:-------------|:-------------|:-----|:-----|:-----|
| type      | button type | string | `primary` / `secondary` / `success` / `warning` / `danger` / `info` / `default` | `default` |
| size      | button size | string | `lg` / `md` / `sm` | — |
| icon      | Icon class name | string | — | — |
| loading-icon      | Icon Loading class name | string | — | `fa fa-spin fa-spinner` |
| block      | Full width button | boolean | — | false |
| loading      | Display loading icon & disabled button | boolean | — | false |
| disabled      | Disabled the button | boolean | — | false |
| outline      | Determine whether it's a outline button | boolean | — | false |
