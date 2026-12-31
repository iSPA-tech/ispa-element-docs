// `@ispa-tech/element-css` writes `@layer base { … }`, the cascade layer of CSS. Tailwind CSS 3 reads that name as its own
// layer and stops the build ("no matching `@tailwind base` directive"). Another name keeps the meaning: rules in any
// layer lose to the rules outside one. Remove this file when the site uses Tailwind CSS 4.
module.exports = () => ({
    postcssPlugin: 'element-css-layer',
    Once(root) {
        if (!/@ispa-tech[\\/]element-css[\\/]/.test(root.source?.input.file ?? '')) return
        root.walkAtRules('layer', (rule) => {
            if (rule.params === 'base') rule.params = 'ispa-base'
        })
    },
})
module.exports.postcss = true
