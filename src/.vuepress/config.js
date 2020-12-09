const { description } = require('../../package')


module.exports = {
  base: '/docs/ispa-element/',
  /**
   * Ref：https://v1.vuepress.vuejs.org/config/#title
   */
  title: 'iSPA Element UI',
  /**
   * Ref：https://v1.vuepress.vuejs.org/config/#description
   */
  description: description,

  /**
   * Extra tags to be injected to the page HTML `<head>`
   *
   * ref：https://v1.vuepress.vuejs.org/config/#head
   */
  head: [
    ['link', { rel: 'icon', href: 'https://ispa.io/img/logo-square.png' }],
    ['meta', { name: 'theme-color', content: '#3eaf7c' }],
    ['meta', { name: 'apple-mobile-web-app-capable', content: 'yes' }],
    ['meta', { name: 'apple-mobile-web-app-status-bar-style', content: 'black' }],
    ['script', {src: 'https://ispa.io/docs/assets/fas.min.js'}],
    ['script', {src: 'https://ispa.io/docs/assets/light.min.js'}],
    ['script', {src: 'https://ispa.io/docs/assets/solid.min.js'}],
  ],

  /**
   * Theme configuration, here is the default theme configuration for VuePress.
   *
   * ref：https://v1.vuepress.vuejs.org/theme/default-theme-config.html
   */
  themeConfig: {
    repo: 'https://github.com/malayvuong/ispa-element',
    editLinks: false,
    docsDir: '',
    editLinkText: '',
    lastUpdated: 'Last Update',
    nav: [
      {text: 'Components', link: '/components/',},
      // {text: 'Config', link: '/config/'},
    ],
    sidebar: {
      '/components/': [
        {
          title: 'Introdution',
          collapsable: false,
          children: [
            '',
          ]
        },
        {
          title: 'Components',
          collapsable: false,
          children: [
            'button',
          ]
        }
      ],
    }
  },

  /**
   * Apply plugins，ref：https://v1.vuepress.vuejs.org/zh/plugin/
   */
  plugins: [
    '@vuepress/back-to-top',
    '@vuepress/nprogress',
  ],
  postcss: {
    plugins: [
      require("autoprefixer"),
      require("tailwindcss")("./tailwind.config.js")
    ]
  },
};
