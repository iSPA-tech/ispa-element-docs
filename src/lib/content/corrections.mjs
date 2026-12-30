// Corrections of released contract text that is wrong, until the library publishes the right text.
//
// The snapshot in src/generated stays exactly as released, and so does `contract` in public/api. Only the text that
// this site writes for readers is corrected: the English pages, their Markdown twins, the indexes and llms*.txt.
//
// Each correction belongs to one version of one contract file (`contract`, the sha256 of the file). Any change of
// that contract stops the build, so a correction cannot outlive its reason. Then:
//   - the contract is right now: delete the entry here and its test;
//   - the wrong text is still there: check it against the new release, then write the new hash.
import { createHash } from 'crypto'

export const corrections = {
    embed: {
        contract: 'ec367d9cbbad7f00a88cdda64803ae4a9aa1c85a7dc1d119df3d414932ea6dba',
        // Shown to AI agents beside the released contract and registry, which repeat the wrong sentence.
        note: 'The summary and the default of `youtubePoster` in the released contract, and the source comment in the registry, do not describe Blade: there the picture of a YouTube video without a `poster` loads from i.ytimg.com (Google) before the visitor presses the button, unless the page sets `:youtube-poster="false"` or the site sets `ispa-element.embed.youtube_poster` to `false`. In Vue the picture is off by default. Use `summary` of the component index and the documentation page.',
        summary: {
            from: 'A video, a map or any page in a frame that keeps its box, with a poster and one button first for a video or a map, so nothing of a third party loads before the visitor asks (unless the page sets a remote poster or youtubePoster).',
            to: 'A video, a map or any page in a frame that keeps its box. A video or a map shows one button first, and its player or map loads only after the visitor presses it. A poster on another host loads before that, and in Blade so does the picture of a YouTube video, from Google, unless the page sets its own poster or turns the picture off.',
        },
        body: [
            {
                from: `The frame is the only thing that talks to a third party,
and with a facade it is not created until the visitor presses the button.`,
                to: `With a facade the frame is not created until the visitor
presses the button. Before that only the poster can come from a third party: an image of another host that the page
sets, or the picture of a YouTube video, which Blade shows by default. Without a facade the frame contacts its host
without a press.`,
            },
            {
                from: `A changed \`src\` goes back to the facade: nothing of the new address loads until the visitor asks.`,
                to: `A changed \`src\` goes back to the facade, when there is one: the player or page of the new address loads only after
  the visitor asks.`,
            },
        ],
        // The cell of the props table, on the pages of every language.
        defaults: { youtubePoster: '`false` (Blade: `true`)' },
    },
}

function replaceOnce(id, text, { from, to }) {
    if (text.split(from).length !== 2) {
        throw new Error(
            `corrections.mjs: the text to correct is not exactly once in the contract "${id}": ${from.slice(0, 60)}...`
        )
    }
    return text.replace(from, () => to)
}

/** What the site shows of a contract. `data` and the contract itself are never changed.
 *  @param {{ id: string, data: any, body: string }} contract
 *  @param {string} raw the contract file
 *  @returns {{ summary: string, body: string, defaults: Record<string, string>, note: string | null }} */
export function correct({ id, data, body }, raw, list = corrections) {
    const found = Object.hasOwn(list, id) ? list[id] : null
    if (!found) return { summary: data.summary, body, defaults: {}, note: null }
    if (createHash('sha256').update(raw).digest('hex') !== found.contract) {
        throw new Error(
            `The contract "${id}" changed since its correction was written. Compare it with src/lib/content/corrections.mjs: delete the correction when the contract is right now, or check it and bind it to the new contract.`
        )
    }
    return {
        summary: replaceOnce(id, data.summary, found.summary),
        body: found.body.reduce((text, item) => replaceOnce(id, text, item), body),
        defaults: found.defaults,
        note: found.note,
    }
}
