/* global process */
// Loads the iSPA Element behavior contracts (components/*.md with YAML front-matter) at build time.
//
// Source switch (env ELEMENT_CONTRACTS_SOURCE):
//   sibling  read packages/contracts/components of the library (../ispa-element, or ELEMENT_LIBRARY_PATH)  (default while the monorepo sits next to this one)
//   snapshot read src/generated/contracts, the committed copy made by `npm run sync:contracts`
//            (used automatically when the sibling checkout is missing, for example on Vercel)
//   npm      read node_modules/@ispa-tech/element-contracts/components  (the published package ships components/)
// ELEMENT_CONTRACTS_DIR overrides both with an explicit directory.
import * as fs from 'fs'
import * as path from 'path'
import yaml from 'js-yaml'

import { correct } from './corrections.mjs'
import { libraryPath } from './library.mjs'

const root = process.cwd()

export function contractsDir() {
  if (process.env.ELEMENT_CONTRACTS_DIR) return path.resolve(process.env.ELEMENT_CONTRACTS_DIR)

  const sibling = path.join(libraryPath([]), 'packages/contracts/components')
  const npm = path.resolve(root, 'node_modules/@ispa-tech/element-contracts/components')
  const snapshot = path.resolve(root, 'src/generated/contracts')
  const source = process.env.ELEMENT_CONTRACTS_SOURCE ?? (fs.existsSync(sibling) ? 'sibling' : 'snapshot')

  if (source === 'npm') return npm
  if (source === 'sibling') return sibling
  if (source === 'snapshot') return snapshot
  throw new Error(`ELEMENT_CONTRACTS_SOURCE must be "sibling", "snapshot" or "npm", got "${source}"`)
}

let cache = null

/** `data` is the front matter as released. `summary`, `body` and `defaults` are what the site shows: see corrections.mjs.
 *  @returns {Array<{ id: string, title: string, data: any, summary: string, body: string, defaults: Record<string, string>, note: string | null }>} sorted by id */
export function loadContracts() {
  if (cache) return cache

  const dir = contractsDir()
  if (!fs.existsSync(dir)) {
    throw new Error(
      `Contracts directory not found: ${dir}. Set ELEMENT_CONTRACTS_SOURCE=snapshot (run npm run sync:contracts), npm, or ELEMENT_CONTRACTS_DIR.`,
    )
  }

  cache = fs
    .readdirSync(dir)
    .filter((file) => file.endsWith('.md'))
    .sort()
    .map((file) => {
      const raw = fs.readFileSync(path.join(dir, file), 'utf8')
      const match = raw.match(/^---\s*\n([\s\S]*?)\n---\s*\n?([\s\S]*)$/)
      if (!match) throw new Error(`Contract ${file} has no YAML front-matter`)
      const data = yaml.load(match[1])
      const body = match[2].trim()
      const heading = body.match(/^#\s+(.+)$/m)?.[1]?.trim()
      return { id: data.id, title: heading ?? titleCase(data.id), data, ...correct({ id: data.id, data, body }, raw) }
    })

  return cache
}

export function titleCase(id) {
  return id
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ')
}
