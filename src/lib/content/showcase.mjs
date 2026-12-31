// The three applications of the showcase: what is the same in every language. The texts are in src/content/<locale>/showcase.
/* global process */
import * as fs from 'fs'
import * as path from 'path'

import { loadContracts } from './contracts.mjs'

const repository = 'https://github.com/iSPA-tech/ispa-element'
const starters = 'https://github.com/iSPA-tech/element-starters/tree/main'

const applications = {
    library: {
        name: 'Library Management',
        madeWith: 'Vue 3, TypeScript, Tailwind CSS',
        online: '/showcase/library/',
        folder: 'library-management',
        starter: { label: 'Vue', href: `${starters}/vue` },
        guide: '/guides/first-crud-vue',
    },
    projects: {
        name: 'Project Tasks',
        madeWith: 'React 19, TypeScript, Tailwind CSS',
        online: '/showcase/projects/',
        folder: 'project-tasks',
        starter: { label: 'React', href: `${starters}/react` },
        guide: '/guides/first-crud-react',
    },
    // Laravel draws this one, so it needs a server. It is not online, and no page may look as if it were.
    courses: {
        name: 'Course Registration',
        madeWith: 'Laravel 13, Blade, Alpine.js, SQLite',
        online: null,
        folder: 'course-registration',
        starter: { label: 'Laravel Blade', href: `${starters}/laravel-blade` },
        guide: '/guides/first-crud-blade',
    },
}

export const applicationIds = Object.keys(applications)

/** One application, with the version and the components that scripts/sync-showcase.mjs read from its source. */
export function getApplication(id) {
    const { folder, ...application } = applications[id]
    // Read, not imported: scripts/build-ai.mjs runs in Node.js without a bundler.
    const { element, components } = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'src/generated/showcase.json'), 'utf8'))[id]
    const titles = new Map(loadContracts().map((contract) => [contract.id, contract.title]))

    return {
        ...application,
        id,
        element,
        source: `${repository}/tree/main/examples/${folder}`,
        // A part such as a panel of a collapse is on the page of the whole component.
        components: components.filter((name) => titles.has(name)).map((name) => ({ id: name, title: titles.get(name) })),
    }
}
