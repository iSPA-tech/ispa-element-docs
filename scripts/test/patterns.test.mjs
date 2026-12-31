import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'

import { forReaders } from '../patterns.mjs'

test('a command of the skill becomes a link to the page that says the same', () => {
    assert.equal(forReaders('See `lookup pattern remote-select`.'), 'See [remote-select](#remote-select).')
    assert.equal(forReaders('`lookup contract form --body` has it'), '[the page of form](/components/form) has it')
    assert.equal(forReaders('`lookup show table`'), '[the page of table](/components/table)')
})

test('the committed gallery has no command of the skill', () => {
    assert.doesNotMatch(readFileSync('src/generated/patterns.json', 'utf8'), /`lookup /)
})
