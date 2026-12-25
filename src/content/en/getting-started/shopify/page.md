---
title: Getting started with Shopify
description: Put 26 blocks of iSPA Element into a Shopify app, and let merchants add them to their theme from the theme editor.
---

For Shopify, iSPA Element is a theme app extension with 26 blocks. A merchant adds them to any Online Store 2.0 theme in the theme editor, under Apps, and changes their texts and colours there. No theme file is edited, and removing the app removes the blocks.

{% callout title="It needs an app of your own" type="warning" %}
Shopify installs a theme app extension only as part of an app. The blocks are not in the Shopify App Store. A developer puts them into an app and installs that app in the store. They have been tested with the pages of a made-up store in Chromium, not in a real store yet, so try them in a development store first.
{% /callout %}

## Put the blocks in an app

You need the [Shopify CLI](https://shopify.dev/docs/api/shopify-cli) and a development store.

1. Download `element-shopify-<version>.zip` from the [releases](https://github.com/iSPA-tech/ispa-element/releases) and unpack it. It holds a folder named `element`.
2. Make an app, unless you have one, and copy the folder into its `extensions` folder:

```bash
shopify app init
```

3. Start the app, and open the theme editor of the development store. The blocks are under Add block, Apps:

```bash
shopify app dev
```

4. Give the blocks to the stores that have the app:

```bash
shopify app deploy
```

The blocks need no access scope and no server. They read what Shopify has on the page.

## The blocks

| Group | Blocks |
| --- | --- |
| Product | Product tabs, Product tags, Rating, Sale badge, Size table, Specifications, Stock |
| Selling | Announcement, Countdown, Discount code, Free shipping bar, Newsletter, Popup, Testimonials |
| Content | Buttons, Card, Divider, Figures, Gallery, Questions and answers, Read more, Steps, Timeline |
| Page | Breadcrumb, Contact form, QR code |

- A block about a product follows the product of the page. On another page, the merchant chooses the product in the settings of the block.
- A block with nothing to say writes nothing. A sale badge, for example, does not show on a product at full price.
- **Rating** shows the metafields `reviews.rating` and `reviews.rating_count`, which review apps write. It does not collect reviews.
- **Free shipping bar** counts in the currency of the store. A buyer who pays in another currency does not see it.
- **Sale badge** and **Stock** know the first 250 variants of a product.

## In the theme

- Each block has a light and a dark scheme and an accent colour. Headings and longer texts keep the font of the theme.
- The variables of a block stand on the block itself, so it does not change the colours of the theme, and the theme does not change the block.
- Shopify loads the stylesheet and the script of a block only on pages that have it.
- The texts are in English and Vietnamese, for the buyer and for the merchant. Another language is two more files in `locales`, with the same keys.

## Cart and variants

The blocks listen to the standard storefront events of Shopify:

| Event | What changes |
| --- | --- |
| `shopify:cart:lines-update`, `shopify:cart:discount-update` | The free shipping bar reads the cart again |
| `shopify:product:select` | The sale badge and the stock show the chosen variant |

With a theme that does not send `shopify:product:select`, the two blocks read the product form instead. With a theme that sends no cart event, the free shipping bar shows the new amount on the next page.
