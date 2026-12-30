import { Tag } from '@markdoc/markdoc'

import { Callout } from '@/components/Callout'
import { QuickLink, QuickLinks, MethodColor } from '@/components/QuickLinks'
import { CodeTabs, CodeTabItem } from '@/components/CodeTabs'
import { ExampleFrame } from '@/components/ExampleFrame'
import { PlatformSwitch } from '@/components/PlatformSwitch'
import { StatusBadge } from '@/components/StatusBadge'
import examples from '@/generated/examples.json'
import pictures from '@/generated/pictures.json'
import platformsOf from '@/generated/platforms.json'
import { examplePlatforms } from '@/lib/content/platforms.mjs'

const withExamples = (id) => examplePlatforms.filter((platform) => examples[id]?.[platform])

const tags = {
    callout: {
        attributes: {
            title: { type: String },
            type: {
                type: String,
                default: 'note',
                matches: ['note', 'warning'],
                errorLevel: 'critical',
            },
            lang: { type: String },
        },
        render: Callout,
    },
    status: {
        selfClosing: true,
        attributes: {
            value: { type: String },
            group: { type: String },
        },
        render: StatusBadge,
    },
    // {% example id="button" name="basic" /%}: a live preview (iframe to the example harness) and the source, on the chosen platform.
    // The phone platforms show a picture instead.
    example: {
        selfClosing: true,
        attributes: {
            id: { type: String, required: true },
            name: { type: String, required: true },
        },
        transform(node, config) {
            const { id, name } = node.transformAttributes(config)
            const available = withExamples(id)
            const sources = Object.fromEntries(
                available.flatMap((platform) => {
                    const source = examples[id][platform][name]
                    return source === undefined ? [] : [[platform, source]]
                })
            )

            const pictured = Object.fromEntries(
                Object.entries(pictures).flatMap(([platform, sizes]) => (sizes[id] ? [[platform, sizes[id]]] : []))
            )

            return new Tag(this.render, { id, name, sources, pictures: pictured, available })
        },
        render: ExampleFrame,
    },
    // {% platform-switch id="button" /%}: chooses the platform that the examples of a component show.
    'platform-switch': {
        selfClosing: true,
        attributes: {
            id: { type: String, required: true },
        },
        transform(node, config) {
            return new Tag(this.render, { available: withExamples(node.transformAttributes(config).id) })
        },
        render: PlatformSwitch,
    },
    // {% component-count platform="react" /%}: how many components a platform has, as a number in the text.
    'component-count': {
        selfClosing: true,
        attributes: {
            platform: { type: String, required: true },
        },
        transform(node, config) {
            const { platform } = node.transformAttributes(config)
            return String(Object.values(platformsOf).filter((names) => names.includes(platform)).length)
        },
    },
    'quick-links': {
        render: QuickLinks,
    },
    'method-color': {
        selfClosing: true,
        render: MethodColor,
        attributes: {
            method: { type: String },
        },
    },
    'code-tabs': {
        render: CodeTabs,
        attributes: {
            title: { type: String },
        },
    },
    'code-tab-item': {
        render: CodeTabItem,
        attributes: {
            title: { type: String },
            type: {
                type: String,
                default: 'success',
                values: ['success', 'failed', 'error'],
            },
        },
    },
    'quick-link': {
        selfClosing: true,

        render: QuickLink,
        attributes: {
            title: { type: String },
            description: { type: String },
            icon: { type: String },
            href: { type: String },
        },
        transform(node, config) {
            const attributes = node.transformAttributes(config)

            return new Tag(this.render, {
                ...attributes,
                locale: config?.variables?.locale,
            })
        },
    },
}

export default tags
