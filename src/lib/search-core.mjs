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

/**
 * @param FlexSearch the flexsearch module
 * @param {{ url: string, locale: string, sections: [string, string|null, string[]][] }[]} data one entry per page
 * @returns {(query: string, options?: { localeScope?: string, limit?: number }) => { url: string, title: string, pageTitle?: string, locale: string }[]}
 */
export function createSearch(FlexSearch, data) {
    const indexes = {}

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
            const result = indexes[locale]?.search(query, { ...searchOptions, enrich: true }) ?? []
            if (result.length === 0) {
                return []
            }
            return result[0].result.map((item) => ({
                url: item.id,
                title: item.doc.title,
                pageTitle: item.doc.pageTitle,
                locale: item.doc.locale,
            }))
        })
    }
}
