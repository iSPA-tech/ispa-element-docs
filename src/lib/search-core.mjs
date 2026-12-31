// The search behind the dialog. One index per language: a query is answered from the reader's language alone, so the
// limit of a search can never be used up by pages of another language. Kept apart from the webpack loader in
// src/markdoc/search.mjs so that it runs in a test with plain data.

// Words as the index and a query see them: lower case, without accents, split at anything that is not a letter or a
// digit of any script. The default encoder of FlexSearch splits at every accented letter, so "paginación" became
// "paginaci" + "n" and "paginacion" found nothing.
export function encode(text) {
    return String(text)
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/đ/g, 'd')
        .split(/[^\p{L}\p{N}]+/u)
        .filter(Boolean)
}

const plain = (text) => encode(text).join(' ')

/**
 * The pages whose name is what a person typed, before every page that only has the word in its text: the title
 * itself, then another name of the component, then a title or a name that begins with it. FlexSearch cannot tell them
 * apart: for "table" it gave "Editable text" and "Sortable list" before "Table".
 */
function byName(pages, query) {
    const wanted = plain(query)
    if (!wanted) return []
    const rank = ({ title, names }) => {
        if (title === wanted) return 0
        if (names.includes(wanted)) return 1
        if (wanted.length < 3) return -1
        if (title.startsWith(wanted)) return 2
        return names.some((name) => name.startsWith(wanted)) ? 3 : -1
    }
    return pages
        .map((page) => ({ page, rank: rank(page) }))
        .filter(({ rank }) => rank >= 0)
        .sort((a, b) => a.rank - b.rank)
        .map(({ page }) => page.item)
}

/**
 * @param FlexSearch the flexsearch module
 * @param {{ url: string, locale: string, sections: [string, string|null, string[]][] }[]} data one entry per page
 * @param {Record<string, Record<string, string[]>>} otherNames other names of a component, by language (see search-words.mjs)
 * @returns {(query: string, options?: { localeScope?: string, limit?: number }) => { url: string, title: string, pageTitle?: string, locale: string }[]}
 */
export function createSearch(FlexSearch, data, otherNames = {}) {
    const indexes = {}
    const pages = {}

    for (const { url, sections, locale } of data) {
        indexes[locale] =
            indexes[locale] ||
            new FlexSearch.Document({
                tokenize: 'full',
                encode,
                document: {
                    id: 'url',
                    index: 'content',
                    store: ['title', 'pageTitle', 'locale'],
                },
                context: {
                    resolution: 9,
                    depth: 2,
                    bidirectional: true,
                },
            })
        const name = sections[0][0]
        const id = url.match(/\/components\/([^/]+)$/)?.[1]
        // A person who reads another language may still type the English word.
        const names = [...(otherNames[locale]?.[id] ?? []), ...(otherNames.en?.[id] ?? [])].map(plain)
        pages[locale] = pages[locale] ?? []
        pages[locale].push({ title: plain(name), names, item: { url, title: name, pageTitle: undefined, locale } })
        for (const [title, hash, content] of sections) {
            indexes[locale].add({
                url: url + (hash ? '#' + hash : ''),
                title,
                content: [title, ...content].join('\n'),
                pageTitle: hash ? sections[0][0] : undefined,
                locale,
            })
        }
    }

    return function search(query, options = {}) {
        const { localeScope, ...searchOptions } = options
        // Without a language every index answers, each within the limit.
        const scopes = typeof localeScope === 'string' ? [localeScope] : Object.keys(indexes)

        return scopes.flatMap((locale) => {
            const first = byName(pages[locale] ?? [], query)
            const result = indexes[locale]?.search(query, { ...searchOptions, enrich: true })?.[0]?.result ?? []
            const rest = result
                .filter((item) => !first.some(({ url }) => url === item.id))
                .map((item) => ({
                    url: item.id,
                    title: item.doc.title,
                    pageTitle: item.doc.pageTitle,
                    locale: item.doc.locale,
                }))
            return [...first, ...rest].slice(0, searchOptions.limit)
        })
    }
}
