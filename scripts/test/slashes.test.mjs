// The final slash of an address (src/proxy.ts).
import assert from 'node:assert/strict'
import { test } from 'node:test'

import { tidyPath } from '../../src/lib/slashes.mjs'

test('only the start of an application has a final slash', () => {
  const cases = {
    '/': '/', '/en': '/en', '/en/': '/en', '/en/components/table/': '/en/components/table',
    '/showcase/library': '/showcase/library/', '/showcase/library/': '/showcase/library/',
    '/showcase/projects': '/showcase/projects/', '/showcase/projects/tasks/': '/showcase/projects/tasks',
    '/en/showcase/projects/': '/en/showcase/projects', '/showcase/courses/': '/showcase/courses',
  }
  for (const [from, to] of Object.entries(cases)) assert.equal(tidyPath(from), to, from)
})

test('an address never leads to another host', () => {
  for (const path of ['//example.com', '//example.com/', '/\\example.com/', '///example.com//', '/\\/example.com']) assert.equal(tidyPath(path), '/example.com', path)
})
