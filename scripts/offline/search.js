/* The search of the offline copy: a classic script, because a browser refuses modules and `fetch` on file://.
   Each language has one data file, assets/search-<language>.js, which is loaded when somebody searches.
   Data: [file, title, [[anchor, heading, text], ...]] for each page; the first section has no anchor. */
;(function (root) {
  /** Lower case, without accents, as in src/lib/search-core.mjs. */
  function fold(text) {
    return String(text).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd')
  }
  function words(text) {
    return fold(text).split(/[^\p{L}\p{N}]+/u).filter(Boolean)
  }

  function createSearch(data) {
    const entries = []
    data.forEach(function (page) {
      page[2].forEach(function (section) {
        const heading = section[1] || page[1]
        entries.push({
          file: page[0], title: page[1], anchor: section[0], heading: heading,
          // Spaces around the words: a space before a query word means the beginning of a word.
          foldedTitle: ' ' + words(page[1]).join(' ') + ' ',
          foldedHeading: ' ' + words(heading).join(' ') + ' ',
          foldedText: ' ' + words(section[2]).join(' ') + ' ',
          plain: (page[1] + ' ' + heading + ' ' + section[2]).normalize('NFC').toLowerCase(),
        })
      })
    })

    return function search(query, limit) {
      const terms = words(query)
      if (!terms.length) return []
      const phrase = ' ' + terms.join(' ') + ' '
      const written = query.normalize('NFC').toLowerCase().trim()
      const accented = fold(written) !== written
      const found = []
      entries.forEach(function (entry, order) {
        let score = 0
        let own = !entry.anchor
        for (let i = 0; i < terms.length; i++) {
          const term = terms[i]
          let best = 0
          if (entry.foldedTitle.includes(' ' + term)) best = 40
          else if (entry.foldedHeading.includes(' ' + term)) best = 30
          else if (entry.foldedText.includes(' ' + term + ' ')) best = 8
          else if (entry.foldedText.includes(' ' + term)) best = 5
          else if ((entry.foldedTitle + entry.foldedHeading + entry.foldedText).includes(term)) best = 1
          if (!best) return
          if ((entry.foldedHeading + entry.foldedText).includes(term)) own = true
          score += best
        }
        // The title of a page alone does not bring up each of its sections.
        if (!own) return
        if (entry.foldedTitle === phrase) score += entry.anchor ? 60 : 1000
        else if (entry.foldedHeading === phrase) score += 200
        else if (entry.foldedTitle.startsWith(phrase.trimEnd())) score += 50
        if (!entry.anchor) score += 10
        if (terms.length > 1 && entry.foldedText.includes(phrase.trimEnd())) score += 20
        // "bảng" and "bằng" are one word without accents: who types the accents gets the word as typed first.
        if (accented && !entry.plain.includes(written)) score /= 1000
        found.push({ file: entry.file, title: entry.title, anchor: entry.anchor, heading: entry.heading, score: score, order: order })
      })
      found.sort(function (a, b) { return b.score - a.score || a.order - b.order })
      // At most three places of one page, so that a long page does not fill the list.
      const perPage = {}
      return found.filter(function (item) {
        perPage[item.file] = (perPage[item.file] || 0) + 1
        return perPage[item.file] <= 3
      }).slice(0, limit || 20)
    }
  }

  root.ispaSearch = { fold: fold, words: words, createSearch: createSearch }
})(globalThis)
