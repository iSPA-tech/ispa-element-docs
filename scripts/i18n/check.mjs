// Checks the translated pages of one locale against their source pages and the manifest.
//
//   node scripts/i18n/check.mjs [--locale es] [--scope pilot|all] [--json]
//
// Fails on: a pilot page without a translation, a translated page whose structure, code, links or metadata differ
// from the source, and a hand edit that meets a changed source. A page outside the pilot that is not translated yet
// only counts in the coverage.
import process from 'node:process'

import { createAdapter } from './adapter.mjs'
import { checkProblems, collectStatus, coverage } from './lib.mjs'

const args = process.argv.slice(2)
const value = (name, fallback) => (args.includes(name) ? args[args.indexOf(name) + 1] : fallback)

const adapter = createAdapter()
const locale = value('--locale', adapter.config.targetLocales[0])
const status = collectStatus(adapter, locale, value('--scope', 'all'))
const problems = checkProblems(status)
const numbers = coverage(status)

if (args.includes('--json')) {
    console.log(JSON.stringify({ locale, coverage: numbers, problems, rows: status.rows }, null, 2))
} else {
    for (const row of status.rows) {
        for (const warning of row.warnings) console.log(`warning  ${row.slug}: ${warning}`)
    }
    const states = Object.entries(numbers.byState)
        .map(([state, count]) => `${state} ${count}`)
        .join(', ')
    console.log(`${locale}: ${numbers.translated} of ${numbers.pages} pages translated (${states})`)
    if (problems.length) console.log(problems.map((problem) => `error    ${problem}`).join('\n'))
    else console.log(`${locale} translations ok`)
}
process.exit(problems.length ? 1 : 0)
