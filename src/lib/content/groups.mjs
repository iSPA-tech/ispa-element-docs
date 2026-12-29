// Groups of the component pages. The source is the registry's groups.json, read from the same place as the
// contracts. The list below is only the fallback for a version without that file (2026.12.21); while both exist,
// scripts/check-groups.mjs fails when they differ. A component that is in no group lands in "Other", so it never
// disappears from the site.
import * as fs from 'fs'
import * as path from 'path'

import { contractsDir } from './contracts.mjs'

const lists = {
  General: ['add-to-calendar', 'app-download', 'button', 'copy-button', 'float-button', 'icon', 'share-button', 'text-effect', 'toggle-button'],
  Layout: ['action-bar', 'backdrop', 'box', 'card', 'collapse', 'collapse-panel', 'divider', 'sticky-header'],
  Navigation: ['announcement-pill', 'back-to-top', 'breadcrumb', 'command-palette', 'dropdown', 'language-switch', 'menu', 'menu-divider', 'menu-item', 'pagination', 'steps', 'tab-panel', 'tabs', 'toc'],
  'Data entry': [
    'auto-complete', 'cascader', 'checkbox', 'checkbox-group', 'chip-group', 'color-input', 'date-picker', 'editable-text', 'form', 'form-item', 'input',
    'input-number', 'otp-input', 'password-strength', 'pricing-toggle', 'radio', 'radio-button', 'radio-group', 'range-picker', 'rate', 'segmented',
    'select', 'select-opt-group', 'select-option', 'slider', 'sortable-list', 'switch', 'textarea', 'theme-switch', 'time-picker',
    'time-range-picker', 'upload',
  ],
  'Data display': [
    'avatar', 'avatar-group', 'badge', 'badge-count', 'calendar', 'chart', 'code-block', 'compare-slider', 'count', 'countdown', 'descriptions', 'descriptions-item', 'embed', 'empty', 'image',
    'lightbox', 'list', 'list-item', 'list-item-meta', 'popover', 'qr-code', 'read-more', 'stat-strip', 'stat-tile', 'statistic', 'table', 'tag', 'ticker',
    'timeline', 'timeline-item', 'tooltip', 'tree',
  ],
  Feedback: [
    'alert', 'attention-strip', 'confirm', 'drawer', 'modal', 'notification', 'popconfirm', 'progress', 'result',
    'network-status', 'reading-progress', 'save-status', 'skeleton', 'spin', 'toast', 'usage-meter',
  ],
  Marketing: ['banner', 'carousel', 'carousel-item', 'logo-marquee', 'plan-compare', 'rating-summary', 'testimonial'],
}

export const fallbackGroups = {
  order: ['General', 'Layout', 'Navigation', 'Data entry', 'Data display', 'Feedback', 'Marketing'],
  groups: lists,
}

export function loadGroups(file = path.join(path.dirname(contractsDir()), 'registry', 'groups.json')) {
  const source = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : fallbackGroups
  const byId = new Map(source.order.flatMap((group) => source.groups[group].map((id) => [id, group])))
  return { order: [...source.order, 'Other'], of: (id) => byId.get(id) ?? 'Other' }
}

/** Where two group lists differ; the order of the ids inside a group does not matter. */
export function compareGroups(source, other) {
  if (source.order.join() !== other.order.join()) return [`order: ${source.order.join(', ')} / ${other.order.join(', ')}`]
  return source.order.flatMap((group) => {
    const [a, b] = [source.groups[group] ?? [], other.groups[group] ?? []]
    const differs = [...a.filter((id) => !b.includes(id)).map((id) => `+${id}`), ...b.filter((id) => !a.includes(id)).map((id) => `-${id}`)]
    return differs.length ? [`${group}: ${differs.join(' ')}`] : []
  })
}

const current = loadGroups()
export const groupOrder = current.order
export const groupOf = current.of
