import { nodes as defaultNodes, Tag } from '@markdoc/markdoc'
import { slugifyWithCounter } from '@sindresorhus/slugify'
import yaml from 'js-yaml'

import { DocsLayout } from '@/components/DocsLayout'
import { Fence } from '@/components/Fence'
import { localizeContentHref } from '@/lib/site-locale'

const documentSlugifyMap = new Map()

const nodes = {
    document: {
        ...defaultNodes.document,
        render: DocsLayout,
        transform(node, config) {
            documentSlugifyMap.set(config, slugifyWithCounter())
            // Set only when the body is in another language than the page around it.
            const { locale, contentLang } = config.variables ?? {}

            return new Tag(
                this.render,
                {
                    frontmatter: yaml.load(node.attributes.frontmatter),
                    nodes: node.children,
                    ...(locale && { locale }),
                    ...(contentLang && { contentLang }),
                },
                node.transformChildren(config)
            )
        },
    },
    heading: {
        ...defaultNodes.heading,
        transform(node, config) {
            const slugify = documentSlugifyMap.get(config)
            const attributes = node.transformAttributes(config)
            const children = node.transformChildren(config)
            const text = children.filter((child) => typeof child === 'string').join(' ')
            const id = attributes.id ?? slugify(text)

            return new Tag(`h${node.attributes.level}`, { ...attributes, id }, children)
        },
    },
    link: {
        ...defaultNodes.link,
        transform(node, config) {
            const attributes = node.transformAttributes(config)
            const locale = config?.variables?.locale

            return new Tag(
                'a',
                {
                    ...attributes,
                    href: localizeContentHref(attributes.href, locale),
                },
                node.transformChildren(config)
            )
        },
    },
    // A wide table scrolls inside its own box, so a phone-width page never scrolls sideways.
    table: {
        ...defaultNodes.table,
        transform(node, config) {
            const attributes = node.transformAttributes(config)

            return new Tag(
                'div',
                { class: 'overflow-x-auto', tabindex: '0' },
                [new Tag('table', attributes, node.transformChildren(config))]
            )
        },
    },
    th: {
        ...defaultNodes.th,
        attributes: {
            ...defaultNodes.th.attributes,
            scope: {
                type: String,
                default: 'col',
            },
        },
    },
    fence: {
        render: Fence,
        attributes: {
            language: {
                type: String,
            },
        },
    },
}

export default nodes
