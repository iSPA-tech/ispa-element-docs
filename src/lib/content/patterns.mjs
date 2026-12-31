/* global process */
import * as fs from 'fs'
import * as path from 'path'

import { patternRelations } from './related.mjs'

/** @returns {{ version: string, groups: string[], patterns: { id: string, title: string, summary: string, group: string,
 *    frameworks: Record<string, { live: boolean, preview: string, components: string[] }>, without: string[], sections: { title: string, text: string }[] }[] }} */
export function loadPatterns() {
  return JSON.parse(fs.readFileSync(path.join(process.cwd(), 'src/generated/patterns.json'), 'utf8'))
}

/** The gallery as Markdoc source, so that the search, the anchors and the Markdown twin of the page have its texts too. */
export function patternGallery() {
  const { groups, patterns } = loadPatterns()
  return ['{% pattern-filter /%}', ...groups
    .flatMap((group) => {
      const items = patterns.filter((pattern) => pattern.group === group)
      if (!items.length) return []
      return [
        `## ${group}`,
        ...items.map(({ id, title, summary, sections }) =>
          [
            `{% pattern id="${id}" %}`,
            `### ${title} {% #${id} %}`,
            summary,
            ...sections.flatMap((section) => [`#### ${section.title} {% #${id}-${section.title.toLowerCase().replace(/\W+/g, '-')} %}`, section.text]),
            `#### See also {% #${id}-see-also %}`,
            patternRelations(id),
            '{% /pattern %}',
          ].join('\n\n')
        ),
      ]
    })].join('\n\n')
}
