/* global Buffer, process */
// The offline copy: links between files, tags it does not know, its search, its ZIP, and one whole build.
import assert from 'node:assert/strict'
import { execFileSync, spawnSync } from 'node:child_process'
import * as fs from 'node:fs'
import * as os from 'node:os'
import * as path from 'node:path'
import { test } from 'node:test'
import { inflateRawSync } from 'node:zlib'

import '../offline/search.js'
import { resolveHref } from '../offline/links.mjs'
import { renderPage, stripTags } from '../offline/render.mjs'
import { strings } from '../offline/strings.mjs'
import { zip } from '../offline/zip.mjs'
import { encode } from '../../src/lib/search-core.mjs'

const known = new Set(['', 'components', 'components/table', 'guides/theming', 'showcase/library'])
const page = { from: 'es/components/table.html', locale: 'es', known }

test('a link to a page becomes a relative link in the language of the page', () => {
  const cases = {
    '/': '../index.html',
    '/components': '../components.html',
    '/guides/theming#dark': '../guides/theming.html#dark',
    '/guides/theming/': '../guides/theming.html',
    '/en/guides/theming': '../../en/guides/theming.html',
    '/components/table#props': '#props',
    '#props': '#props',
    'https://element.ispa.tech/vi/guides/theming': '../../vi/guides/theming.html',
    'https://element.ispa.tech/en/guides/theming.md': '../../en/guides/theming.html',
  }
  for (const [href, expected] of Object.entries(cases)) assert.equal(resolveHref(href, page), expected, href)
})

test('what is not a page stays an address on the web', () => {
  const cases = {
    '/showcase/library/': 'https://element.ispa.tech/showcase/library/',
    'https://element.ispa.tech/showcase/library/': 'https://element.ispa.tech/showcase/library/',
    '/showcase/library': '../showcase/library.html',
    '/llms.txt': 'https://element.ispa.tech/llms.txt',
    'https://github.com/iSPA-tech/ispa-element': 'https://github.com/iSPA-tech/ispa-element',
    'https://element.ispa.technology/en/guides/theming': 'https://element.ispa.technology/en/guides/theming',
    '//example.com/x': '//example.com/x',
    'mailto:a@example.com': 'mailto:a@example.com',
  }
  for (const [href, expected] of Object.entries(cases)) assert.equal(resolveHref(href, page), expected, href)
})

const data = {
  platforms: { vue: { label: 'Vue' }, react: { label: 'React' } },
  examples: { table: { vue: { basic: '<i-table v-if="a < b" />' }, react: { basic: '<ITable />' } } },
  platformsOf: { table: ['vue', 'react'], modal: ['vue'] },
  patterns: { version: '1', patterns: [] },
  patternSources: {},
  uses: () => [{ label: 'Vue', import: "import { ITable } from 'x'", use: '<ITable>' }],
  reference: () => ({ vue: { props: [{ name: 'rows', type: 'Row[]' }] }, react: { props: [{ name: 'data', type: 'Row[]', default: '[]' }] } }),
}
const render = (markdown) => {
  const unknown = []
  const result = renderPage(markdown, { ...page, textLocale: 'en', data, report: (tag) => unknown.push(tag) })
  return { ...result, unknown }
}

test('an unknown tag is named, keeps its text and leaves nothing of itself', () => {
  const { html, unknown } = render('Before.\n\n{% novelty kind="x" %}\nInside with [a link](/guides/theming).\n{% /novelty %}\n\n{% gadget /%}\n\nAfter.')
  assert.deepEqual(unknown, ['novelty', 'gadget'])
  assert.match(html, /Inside with <a href="\.\.\/guides\/theming\.html">a link<\/a>/)
  assert.match(html, /After\./)
  assert.ok(!html.includes('{%'))
})

test('the filters of a list are left out and the list stays', () => {
  const { html, unknown } = render('{% component-filter /%}\n\n{% pattern-filter /%}\n\n{% component-list ids="table" %}\n\n- [Table](/components/table): rows\n\n{% /component-list %}\n\n{% component-notes id="table" /%}')
  assert.deepEqual(unknown, [])
  assert.match(html, /<li><a href="table\.html">Table<\/a>: rows<\/li>/)
})

test('a broken tag does not stop the page, and code keeps its braces', () => {
  assert.ok(!render('A {% half\n\nB').html.includes('{%'))
  assert.match(render('```html\n{% render "x" %}\n```').html, /\{% render &quot;x&quot; %\}/)
  const seen = []
  assert.equal(stripTags('a {% x y=1 /%}b {% /z %}c', (tag) => seen.push(tag)), 'a b c')
  assert.deepEqual(seen, ['x', 'z'])
})

test('the tags of a component page: import lines, tables, examples', () => {
  const { html, unknown, sections } = render(
    '{% component-use id="table" /%}\n\n## Props\n\n{% component-api id="table" part="props" %}\n\n| Prop |\n| --- |\n| `rows` |\n\n{% /component-api %}\n\n{% example id="table" name="basic" /%}\n\nThere are {% component-count platform="vue" /%}.',
  )
  assert.deepEqual(unknown, [])
  assert.match(html, /import \{ ITable \} from 'x'|import \{ ITable \} from &#39;x&#39;/)
  assert.match(html, /<h2 id="props">/)
  // The table of the text stays, and only the platform with other names is added.
  assert.match(html, /<code>rows<\/code>/)
  assert.equal(html.match(/class="reference"[\s\S]*?<\/div><\/details>/)[0].match(/data-platform/g).length, 1)
  assert.match(html, /&lt;i-table v-if=&quot;a &lt; b&quot; \/&gt;/)
  assert.match(html, /There are 2\./)
  assert.ok(!sections.some(({ text }) => text.includes('v-if')), 'example code is not in the search')
})

const { createSearch, words } = globalThis.ispaSearch
const search = createSearch([
  ['es/a.html', 'Editable table', [[null, null, 'Una tabla que se edita.'], ['table', 'Table', 'table table table']]],
  ['es/p.html', 'Pagination', [[null, null, 'La paginación divide una lista. The table below.']]],
  ['es/t.html', 'Table', [[null, null, 'Filas.'], ['props', 'Props', 'rows'], ['slots', 'Slots', 'x'], ['events', 'Events', 'y']]],
  ['vi/b.html', 'Bằng nhau', [[null, null, 'Hai giá trị bằng nhau.']]],
  ['vi/t.html', 'Danh sách', [[null, null, 'Một bảng dữ liệu, Đăng ký.']]],
])

test('the page with the exact title comes first', () => {
  assert.equal(search('table')[0].file, 'es/t.html')
  assert.equal(search('TABLE ')[0].file, 'es/t.html')
  assert.equal(search('table').filter(({ file }) => file === 'es/t.html').length, 1)
  // A section counts when the words are its own, together with those of the title.
  assert.equal(search('table slots')[0].anchor, 'slots')
})

test('words are found with and without accents, and the written one is first', () => {
  for (const query of ['paginación', 'paginacion', 'PAGINACIO\u0301N']) assert.equal(search(query)[0]?.file, 'es/p.html', query)
  assert.equal(search('bảng')[0].file, 'vi/t.html')
  assert.equal(search('dang ky')[0].file, 'vi/t.html')
  assert.deepEqual(search('nothing-like-this'), [])
  assert.deepEqual(search(' .,'), [])
})

test('words are cut as the search of the site cuts them', () => {
  for (const text of ['Paginación, 2026.12.27', 'Đăng ký khóa học', '`v-model` IModal']) assert.deepEqual(words(text), encode(text))
})

test('every language has the same words of its own', () => {
  const shape = (value) => (typeof value === 'object' ? Object.fromEntries(Object.entries(value).map(([key, item]) => [key, shape(item)])) : typeof value)
  for (const locale of ['vi', 'es']) assert.deepEqual(shape(strings[locale]), shape(strings.en))
})

test('the ZIP has the files, and the same bytes each time', () => {
  const files = [['a/index.html', Buffer.from('<p>đ</p>')], ['a/b.txt', Buffer.from('x'.repeat(5000))]]
  const archive = zip(files, '2026-12-31')
  assert.ok(archive.equals(zip(files, '2026-12-31')))
  const start = 30 + archive.readUInt16LE(26)
  assert.equal(inflateRawSync(archive.subarray(start, start + archive.readUInt32LE(18))).toString(), '<p>đ</p>')
  assert.equal(archive.readUInt16LE(archive.length - 12), 2)
})

test('a whole build: every link has its file and anchor, and nothing is loaded from elsewhere', () => {
  const folder = fs.mkdtempSync(path.join(os.tmpdir(), 'offline-test-'))
  try {
    const run = () => {
      const { status, stdout, stderr } = spawnSync(process.execPath, ['scripts/build-offline.mjs', '--out', folder, '--date', '2026-12-31'], { encoding: 'utf8' })
      assert.equal(status, 0, stderr)
      // The script takes these out of the pages, so only its warnings name them.
      assert.doesNotMatch(stderr, /Unknown tags|Left out of the list|heading that does not exist/)
      return stdout
    }
    run()
    const files = fs.readdirSync(folder, { recursive: true }).filter((file) => fs.statSync(path.join(folder, file)).isFile())
    const text = new Map(files.map((file) => [file, fs.readFileSync(path.join(folder, file), 'utf8')]))
    const ids = new Map([...text].filter(([file]) => file.endsWith('.html')).map(([file, html]) => [file, new Set([...html.matchAll(/ id="([^"]+)"/g)].map((match) => match[1]))]))
    const problems = []
    for (const [file, html] of text) {
      if (!/\.(html|md|css|js|json|txt)$/.test(file)) problems.push(`${file}: unexpected kind`)
      if (file.endsWith('.md')) {
        for (const [, href] of html.replace(/^(`{3,})[\s\S]*?^\1$/gm, '').matchAll(/\]\(([^)\s#]+)[^)\s]*\)/g)) {
          if (!/^[a-z]+:/.test(href) && !text.has(path.join(path.dirname(file), href))) problems.push(`${file}: ${href}`)
        }
      }
      if (!file.endsWith('.html')) continue
      for (const [, name, address] of html.matchAll(/<(?:link|script|img|iframe|video|source)\b[^>]*?(href|src|srcset)="([^"]*)"/g)) {
        if (address !== 'data:,' && (/^[a-z]+:|^\//.test(address) || !text.has(path.join(path.dirname(file), address)))) problems.push(`${file}: ${name}="${address}"`)
      }
      for (const [, href] of html.matchAll(/<a\b[^>]*? ?href="([^"]*)"/g)) {
        if (/^(https?|mailto):/.test(href)) continue
        const [target, anchor] = href.split('#')
        const to = target ? path.join(path.dirname(file), target) : file
        if (href.startsWith('/') || !text.has(to)) problems.push(`${file}: ${href}`)
        else if (anchor && !ids.get(to)?.has(decodeURIComponent(anchor))) problems.push(`${file}: no anchor ${href}`)
      }
      if (html.replace(/<(code|pre)\b[\s\S]*?<\/\1>/g, '').includes('{%')) problems.push(`${file}: a tag is left`)
    }
    assert.ok(!/@import|url\(/.test(text.get('assets/style.css')))
    assert.deepEqual(problems, [])
    const { files: sums } = JSON.parse(text.get('version.json'))
    assert.deepEqual(Object.keys(sums).sort(), files.filter((file) => file !== 'version.json').sort())
  } finally {
    fs.rmSync(folder, { recursive: true, force: true })
  }
})

test('a folder with other files is left alone', () => {
  const folder = fs.mkdtempSync(path.join(os.tmpdir(), 'offline-test-'))
  try {
    fs.writeFileSync(path.join(folder, 'mine.txt'), 'x')
    assert.throws(() => execFileSync(process.execPath, ['scripts/build-offline.mjs', '--out', folder], { stdio: 'ignore' }))
    assert.deepEqual(fs.readdirSync(folder), ['mine.txt'])
  } finally {
    fs.rmSync(folder, { recursive: true, force: true })
  }
})
