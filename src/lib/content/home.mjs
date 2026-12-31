// The numbers and names on the home page, all read from the data of the site.
import * as fs from 'fs'
import * as path from 'path'

import { contractsDir, loadContracts } from './contracts.mjs'
import { groupOf, groupOrder } from './groups.mjs'
import platformsOf from '../../generated/platforms.json'

const readJson = (file) => (fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : null)

/** The version of the library that the pages are built from. */
export function libraryVersion() {
    const dir = path.dirname(contractsDir())
    return (
        readJson(path.join(dir, 'contracts-version.json')) ??
        readJson(path.join(dir, 'package.json'))
    ).version
}

/** How many components a platform has. */
export const componentCount = (platform) =>
    Object.values(platformsOf).filter((names) => names.includes(platform)).length

// What a person looks for first in each group; the rest is one link away.
const wellKnown = {
    'Data entry': [
        'form',
        'input',
        'select',
        'date-picker',
        'range-picker',
        'checkbox',
        'switch',
        'upload',
        'auto-complete',
    ],
    'Data display': [
        'table',
        'tree',
        'descriptions',
        'badge',
        'tag',
        'stat-tile',
        'timeline',
        'chart',
        'tooltip',
    ],
    Feedback: ['modal', 'drawer', 'confirm', 'toast', 'alert', 'popconfirm', 'skeleton', 'result'],
    Navigation: [
        'tabs',
        'pagination',
        'menu',
        'dropdown',
        'breadcrumb',
        'steps',
        'command-palette',
    ],
    General: ['button', 'icon', 'copy-button', 'toggle-button', 'share-button'],
    Layout: ['card', 'collapse', 'action-bar', 'sticky-header', 'divider'],
}

export function componentHighlights() {
    const contracts = new Map(loadContracts().map((contract) => [contract.id, contract]))
    const groups = Object.entries(wellKnown).map(([group, ids]) => ({
        group,
        links: ids.map((id) => {
            if (!contracts.has(id) || groupOf(id) !== group)
                throw new Error(`Home page: ${id} is not a component of ${group}`)
            return { id, title: contracts.get(id).title }
        }),
    }))
    return {
        total: contracts.size,
        groups: groups.filter(({ group }) => groupOrder.includes(group)),
    }
}
