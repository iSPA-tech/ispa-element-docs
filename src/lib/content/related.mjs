// What leads from one page to the next: from a component to the patterns and applications that use it, and from a
// pattern to a starter, an application, a guide and other patterns.
import { loadPatterns } from './patterns.mjs'
import { applicationIds, getApplication } from './showcase.mjs'

const starters = { label: 'the starters', href: '/starters' }
const tutorials = [
  { label: 'Vue', href: '/guides/first-crud-vue' },
  { label: 'React', href: '/guides/first-crud-react' },
  { label: 'Laravel Blade', href: '/guides/first-crud-blade' },
]
// Without an anchor: the ids of the headings differ between the languages.
const bladeForms = { label: 'Forms and dialogs that save, in Blade', href: '/getting-started/blade' }
const bladeTutorial = { label: 'Your first CRUD with Laravel Blade', href: '/guides/first-crud-blade' }
const serverErrors = { label: 'Show server errors in a form', href: '/guides/server-errors' }
const reactForm = { label: 'Forms in React', href: '/guides/react-form' }
const narrowTable = { label: 'A table on a phone and in a drawer', href: '/guides/responsive-table' }
const bladeSelect = { label: 'Choose from many records in Blade', href: '/guides/blade-remote-select' }
const dates = { label: 'Dates and times', href: '/guides/dates' }

/** `apps`: where the screen can be seen in use. `code`: a working page that has it. `read`: the guide. `patterns`: what goes with it. */
const byPattern = {
  'account-settings': { read: [serverErrors], patterns: ['unsaved-changes'] },
  'activity-list': { patterns: ['dashboard-statistics', 'audit-history'] },
  'audit-history': { patterns: ['record-detail', 'activity-list'] },
  'background-progress': { patterns: ['retry-operation'] },
  'browser-back': { patterns: ['send-once', 'unsaved-changes'] },
  'bulk-selection': { patterns: ['server-pagination', 'confirm-delete'] },
  'cascading-select': { patterns: ['remote-select'] },
  'confirm-delete': { apps: ['library', 'projects'], code: [starters], patterns: ['crud-screen'] },
  'create-edit-dialog': { apps: ['library', 'projects'], code: [starters], read: tutorials, patterns: ['server-errors', 'crud-screen'] },
  'crud-screen': { apps: ['library', 'projects', 'courses'], code: [starters], read: tutorials },
  'dashboard-statistics': { apps: ['library', 'projects'], patterns: ['activity-list'] },
  'date-range-filter': { read: [dates], patterns: ['search-filters-url'] },
  'date-validation': { apps: ['projects'], read: [dates], patterns: ['range-draft'] },
  'editable-cell': { patterns: ['server-pagination', 'table-cell'] },
  'file-upload': { patterns: ['server-errors'] },
  'focus-after-reload': { apps: ['courses'], read: [bladeForms] },
  'form-array': { read: [reactForm], patterns: ['multi-step-form'] },
  'input-methods': { patterns: ['remote-select'] },
  'list-states': { apps: ['library', 'projects'], code: [starters], patterns: ['retry-operation'] },
  login: { patterns: ['server-errors'] },
  'multi-step-form': { patterns: ['unsaved-changes'] },
  'no-access-and-error': { patterns: ['list-states'] },
  'number-limits': { read: [{ label: 'Input number', href: '/components/input-number' }] },
  'permissions-matrix': { patterns: ['bulk-selection'] },
  'range-draft': { read: [dates], patterns: ['date-validation'] },
  'record-detail': { apps: ['library', 'projects', 'courses'], patterns: ['create-edit-dialog'] },
  'remote-select': { apps: ['library', 'courses'], read: [bladeSelect], patterns: ['cascading-select'] },
  'responsive-admin-page': { apps: ['library', 'projects', 'courses'], code: [starters] },
  'responsive-table': { apps: ['library', 'projects', 'courses'], code: [starters], read: [narrowTable] },
  'retry-operation': { apps: ['library', 'projects'], patterns: ['list-states'] },
  'same-field-names': { apps: ['courses'], read: [bladeTutorial] },
  'search-filters-url': { apps: ['projects', 'courses'], code: [starters], patterns: ['server-pagination'] },
  'send-once': { apps: ['courses'], read: [bladeTutorial] },
  'server-errors': { apps: ['library', 'courses'], code: [starters], read: [serverErrors, reactForm] },
  'server-pagination': { apps: ['projects', 'courses'], code: [starters], read: [bladeTutorial], patterns: ['search-filters-url', 'responsive-table'] },
  'status-badge': { apps: ['library', 'projects', 'courses'] },
  'table-cell': { read: [{ label: 'Table', href: '/components/table' }, bladeTutorial], patterns: ['editable-cell'] },
  'unsaved-changes': { apps: ['library'], patterns: ['create-edit-dialog'] },
  upgrade: { read: [{ label: 'Upgrading', href: '/guides/upgrading' }] },
}

const link = ({ label, href }) => `[${label}](${href})`
const application = (id) => {
  const { name, starter } = getApplication(id)
  return `[${name}](/showcase/${id}), ${starter.label}`
}

/** The ways on from a pattern, as a Markdown list. The texts of the patterns are in English on every site. */
export function patternRelations(id) {
  const relation = byPattern[id]
  if (!relation) throw new Error(`src/lib/content/related.mjs has no entry for the pattern ${id}`)
  const titles = new Map(loadPatterns().patterns.map((pattern) => [pattern.id, pattern.title]))
  const { apps = [], code = [], read = [], patterns = [] } = relation

  return [
    apps.length && `- In an application: ${apps.map(application).join('; ')}.`,
    code.length && `- As a page to begin with: ${code.map(link).join(', ')}.`,
    read.length && `- To read: ${read.map(link).join(', ')}.`,
    patterns.length && `- Goes with: ${patterns.map((other) => link({ label: titles.get(other), href: `/patterns#${other}` })).join('; ')}.`,
  ]
    .filter(Boolean)
    .join('\n')
}

/** The patterns with a preview that use the component, and the applications. */
export function componentRelations(id) {
  return {
    patterns: loadPatterns()
      .patterns.filter(({ frameworks }) => Object.values(frameworks).some(({ components }) => components.includes(id)))
      .map((pattern) => ({ label: pattern.title, href: `/patterns#${pattern.id}` })),
    applications: applicationIds.map(getApplication).flatMap(({ id: app, name, starter, components }) =>
      components.some((component) => component.id === id) ? [{ label: name, href: `/showcase/${app}`, framework: starter.label }] : []
    ),
  }
}
