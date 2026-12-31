import { Tag } from '@markdoc/markdoc'

import { Callout } from '@/components/Callout'
import { QuickLink, QuickLinks, MethodColor } from '@/components/QuickLinks'
import { CodeTabs, CodeTabItem } from '@/components/CodeTabs'
import { ComponentFilter, ComponentList } from '@/components/ComponentList'
import { ExampleFrame } from '@/components/ExampleFrame'
import { Pattern } from '@/components/patterns/Pattern'
import { PatternFilter } from '@/components/patterns/PatternFilter'
import { Playground } from '@/components/playground/Playground'
import { PlatformSwitch } from '@/components/PlatformSwitch'
import { ComponentApi, ComponentNotes, ComponentUse } from '@/components/reference/Reference'
import { Application } from '@/components/showcase/Application'
import { Screenshot } from '@/components/showcase/Screenshot'
import { Walkthrough } from '@/components/showcase/Walkthrough'
import { StatusBadge } from '@/components/StatusBadge'
import examples from '@/generated/examples.json'
import pictures from '@/generated/pictures.json'
import platformsOf from '@/generated/platforms.json'
import { loadPatterns } from '@/lib/content/patterns.mjs'
import { examplePlatforms, nativePlatforms } from '@/lib/content/platforms.mjs'
import { componentReference } from '@/lib/content/reference.mjs'
import { applicationIds } from '@/lib/content/showcase.mjs'

const withExamples = (id) => examplePlatforms.filter((platform) => examples[id]?.[platform])
/** The platforms with names to show: those of the registry, and the phone packages, which keep the table of the contract. */
const withNames = (id) => {
    const reference = componentReference(id)
    return examplePlatforms.filter((platform) => reference[platform] ?? (nativePlatforms.includes(platform) && platformsOf[id]?.includes(platform)))
}
/** One part of what the registry says of a component, by platform. */
const pick = (id, choose) => Object.fromEntries(Object.entries(componentReference(id)).map(([platform, entry]) => [platform, choose(entry)]))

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
    // {% component-use id="button" /%}: the import line, or the tag, on the chosen platform.
    'component-use': {
        selfClosing: true,
        attributes: { id: { type: String, required: true } },
        transform(node, config) {
            const { id } = node.transformAttributes(config)
            return new Tag(this.render, { id, entries: pick(id, (entry) => ({ import: entry.import, use: entry.use })), available: withNames(id) })
        },
        render: ComponentUse,
    },
    // {% component-notes id="button" /%}: the choice of the platform above the tables, and what is different on it.
    'component-notes': {
        selfClosing: true,
        attributes: { id: { type: String, required: true } },
        transform(node, config) {
            const { id } = node.transformAttributes(config)
            return new Tag(this.render, { entries: pick(id, ({ doc, differences }) => ({ doc, differences })), available: withNames(id) })
        },
        render: ComponentNotes,
    },
    // {% component-api id="button" part="props" %} table of the contract {% /component-api %}: the names on the chosen platform.
    'component-api': {
        attributes: {
            id: { type: String, required: true },
            part: { type: String, required: true, matches: ['props', 'slots', 'events', 'methods'] },
        },
        transform(node, config) {
            const { id, part } = node.transformAttributes(config)
            const types = part === 'props' ? pick(id, (entry) => entry.types.map(({ name, text }) => ({ name, text }))) : {}
            return new Tag(this.render, { part, entries: pick(id, (entry) => entry[part]), types, available: withNames(id) }, node.transformChildren(config))
        },
        render: ComponentApi,
    },
    // {% playground /%}: the controls, the preview and the code of src/generated/playground.
    playground: {
        selfClosing: true,
        render: Playground,
    },
    // {% pattern-filter /%}: the framework whose patterns the gallery shows.
    'pattern-filter': {
        selfClosing: true,
        render: PatternFilter,
    },
    // {% pattern id="login" %} title, summary, notes {% /pattern %}, written by src/lib/content/patterns.mjs. The notes start at the first h4.
    pattern: {
        attributes: {
            id: { type: String, required: true },
        },
        transform(node, config) {
            const { id } = node.transformAttributes(config)
            const { version, patterns } = loadPatterns()
            const { title, frameworks, without } = patterns.find((pattern) => pattern.id === id)
            const first = node.children.findIndex((child) => child.type === 'heading' && child.attributes.level === 4)
            const [head, notes] = [node.children.slice(0, first), node.children.slice(first)].map((children) =>
                children.flatMap((child) => child.transform(config))
            )

            return new Tag(this.render, { id, title, version, frameworks, without, notes }, head)
        },
        render: Pattern,
    },
    // {% component-filter /%}: the platform whose components the index shows.
    'component-filter': {
        selfClosing: true,
        transform() {
            const counts = Object.fromEntries(examplePlatforms.map((platform) => [platform, Object.values(platformsOf).filter((names) => names.includes(platform)).length]))
            return new Tag(this.render, { counts })
        },
        render: ComponentFilter,
    },
    // {% component-list ids="button icon" %} the list of a group, one item for each id {% /component-list %}
    'component-list': {
        attributes: { ids: { type: String, required: true } },
        transform(node, config) {
            const on = node.transformAttributes(config).ids.split(' ').map((id) => platformsOf[id] ?? ['vue'])
            const rows = node.children.find((child) => child.type === 'list').children.map((item) => item.transform(config))
            if (rows.length !== on.length) throw new Error('component-list: as many ids as items')
            return new Tag(this.render, { rows, on })
        },
        render: ComponentList,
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
    // {% application id="library" alt="..." /%}: the picture, the facts and the links of an application of the showcase. `brief` in the list of all.
    application: {
        selfClosing: true,
        attributes: {
            id: { type: String, required: true, matches: applicationIds },
            alt: { type: String, required: true },
            brief: { type: Boolean },
        },
        transform(node, config) {
            return new Tag(this.render, { ...node.transformAttributes(config), locale: config?.variables?.locale })
        },
        render: Application,
    },
    // {% screenshot name="courses-list" alt="..." caption="..." /%}: a picture of src/images/showcase.
    screenshot: {
        selfClosing: true,
        attributes: {
            name: { type: String, required: true },
            alt: { type: String, required: true },
            caption: { type: String },
        },
        render: Screenshot,
    },
    // {% walkthrough name="courses" label="..." caption="..." /%}: a film of public/media.
    walkthrough: {
        selfClosing: true,
        attributes: {
            name: { type: String, required: true },
            label: { type: String, required: true },
            caption: { type: String },
        },
        render: Walkthrough,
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
