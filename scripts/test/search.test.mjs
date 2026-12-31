// The search of one language is never crowded out by the pages of another.
import assert from 'node:assert/strict'
import { test } from 'node:test'

import FlexSearch from 'flexsearch'

import { createSearch } from '../../src/lib/search-core.mjs'

const page = (locale, slug, title, text) => ({
    url: `/${locale}/${slug}`,
    locale,
    sections: [[title, null, [text]]],
})

// Twenty English pages and twenty Vietnamese pages match "button" before the one Spanish page is added.
const data = [
    ...Array.from({ length: 20 }, (_, index) =>
        page('en', `components/button-${index}`, `Button ${index}`, 'A button starts an action.')
    ),
    ...Array.from({ length: 20 }, (_, index) =>
        page('vi', `components/button-${index}`, `Button ${index}`, 'Button bắt đầu một thao tác.')
    ),
    page(
        'es',
        'components/button',
        'Button',
        'Un button inicia una acción. El botón principal va primero.'
    ),
]
const search = createSearch(FlexSearch, data)

test('a Spanish result is found although more than 15 pages of other languages match first', () => {
    const found = search('button', { limit: 15, localeScope: 'es' })
    assert.deepEqual(
        found.map((item) => item.url),
        ['/es/components/button']
    )
    assert.equal(found[0].locale, 'es')
})

test('each language answers from its own pages, within the limit', () => {
    for (const locale of ['en', 'vi']) {
        const found = search('button', { limit: 15, localeScope: locale })
        assert.equal(found.length, 15)
        assert.ok(found.every((item) => item.locale === locale))
    }
    assert.deepEqual(search('botón', { limit: 15, localeScope: 'en' }), [])
    assert.equal(search('botón', { limit: 15, localeScope: 'es' }).length, 1)
})

test('a language without pages gives nothing, and no language gives every language', () => {
    assert.deepEqual(search('button', { limit: 15, localeScope: 'fr' }), [])
    const all = search('button', { limit: 15 })
    assert.deepEqual([...new Set(all.map((item) => item.locale))].sort(), ['en', 'es', 'vi'])
})

test('a word is found with or without its accents, in Spanish and in Vietnamese', () => {
    const accents = createSearch(FlexSearch, [
        page('es', 'components/pagination', 'Pagination', 'La paginación divide una lista larga.'),
        page('es', 'components/table', 'Table', 'Una tabla con filas.'),
        page(
            'vi',
            'components/pagination',
            'Pagination',
            'Phân trang cho danh sách dài, cài đặt nhanh.'
        ),
    ])
    for (const query of ['paginación', 'paginacion', 'PAGINACIÓN']) {
        assert.deepEqual(
            accents(query, { limit: 15, localeScope: 'es' }).map((item) => item.url),
            ['/es/components/pagination'],
            query
        )
    }
    for (const query of ['cài đặt', 'cai dat', 'phân trang']) {
        assert.deepEqual(
            accents(query, { limit: 15, localeScope: 'vi' }).map((item) => item.url),
            ['/vi/components/pagination'],
            query
        )
    }
})
