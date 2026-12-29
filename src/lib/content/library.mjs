/* global process */
// Where the sync scripts and the sibling source find the library: `--library=<path>`, else ELEMENT_LIBRARY_PATH,
// else the checkout next to this one. A candidate worktree is read the same way as the released library.
import * as path from 'path'

export function libraryPath(args = process.argv.slice(2)) {
  const option = args.find((arg) => arg.startsWith('--library='))?.slice('--library='.length)
  return path.resolve(option || process.env.ELEMENT_LIBRARY_PATH || '../ispa-element')
}
