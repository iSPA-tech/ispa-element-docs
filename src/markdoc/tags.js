import { Tag } from '@markdoc/markdoc'

import { Callout } from '@/components/Callout'
import { QuickLink, QuickLinks, MethodColor } from '@/components/QuickLinks'
import { CodeTabs, CodeTabItem } from '@/components/CodeTabs'
import { ExampleFrame } from '@/components/ExampleFrame'
import { StatusBadge } from '@/components/StatusBadge'
import examples from '@/generated/examples.json'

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
    // {% example id="button" name="basic" /%}: a live preview (iframe to the example harness) and the sources.
    example: {
        selfClosing: true,
        attributes: {
            id: { type: String, required: true },
            name: { type: String, required: true },
        },
        transform(node, config) {
            const { id, name } = node.transformAttributes(config)
            const entry = examples[id] ?? {}

            return new Tag(this.render, {
                id,
                name,
                vue: entry.vue?.[name],
                blade: entry.blade?.[name],
            })
        },
        render: ExampleFrame,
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
