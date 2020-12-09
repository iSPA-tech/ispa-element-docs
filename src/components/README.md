# Getting Started

::: warning
This library only use for VueJS version 3.x and Tailwind Css.

All icons use from Font Awesome Pro 5.
:::

Firstly, install your supported package

```sh
npm install vue@next
```
If you're not sure how to install or what is Vue, please [visit here](https://v3.vuejs.org/guide/installation.html#npm).

## Quick Start
To use it, open up your terminal in the desired directory and run the following command:

```sh
npm install ispa-element
```

## Module Loader
This is the recommended way if your application uses vue-cli or has a webpack based build with vue-loader configured. Import the components as .vue files for seamless integration within your project where path of each component is available at the "import" section of a component documentation.
```js
//  import ComponentName from 'ispa-element/componentname';
impot Button from 'ispa-element/button';
```
In the next step, register the component with the tag name you'd like to use.

```js
import {createApp} from 'vue';
const app = createApp(App);

app.component('i-button', Button);

app.mount('#app');
```
::: tip Note
You can use any tag name, but notes these tag name maybe conflict with others tag name, so make sure it's unique tag name to use.
:::



# Special Thanks
Thanks for amazing library [PrimeVue](https://primefaces.org/primevue/showcase/#/) & [Element UI](https://element.eleme.io/#/en-US), our first version has been inspired from these library.

## Milestone

- [x] Button Component
- [ ] Card Component
- [ ] Loading Component/Directives
- [ ] Dropdown Component
- [ ] Alert Component
- [ ] Badge Component
- [ ] Nav/Tabs Component
- [ ] Progress bar Component

## Versioning

Maintained under the [Semantic Versioning guidelines](https://semver.org/).

## License

[MIT](https://opensource.org/licenses/MIT) © [Malayvuong](https://malayvuong.com/)

## Invite me a cup of coffee
If you like this project and want to contribute us, then you can send us a cup of coffee by this ways below:

| PAYPAL.ME            | MOMO App (Vietnam) |
|:--------------------:|:------------------:|
| <img src="https://ispa.io/docs/assets/qr-code-paypal.png" style="max-width: 200px;" alt="support us"> | <img src="https://ispa.io/docs/assets/qr-code-momo.jpg" style="max-width: 200px;" alt="support us"> |

[⬆ back to top](#)
