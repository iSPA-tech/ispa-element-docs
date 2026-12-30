/* global process */
// Checks the Vietnamese component overrides against the contracts: same structure, nothing lost.
// Usage: node scripts/check-vi.mjs [id ...]   (no ids = every override that exists; --missing lists components without one)
// The check itself is in check-locale.mjs, which takes any locale.
import { main } from './check-locale.mjs'

main('vi', process.argv.slice(2))
