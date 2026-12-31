/* global process */
// Makes the pictures that a chat or a social network shows for a link: public/social/<name>-<locale>.jpg, 1200 x 630.
// The titles come from the pages, the pictures from src/images, and the fonts from the site itself.
// Usage: serve the site, then: node scripts/social-pictures.mjs http://localhost:3000 <folder that has @playwright/test in node_modules>
import * as fs from 'fs'
import * as path from 'path'
import { createRequire } from 'module'
import sharp from 'sharp'

const [base, tools] = process.argv.slice(2)
if (!base || !tools) throw new Error('Usage: node scripts/social-pictures.mjs <address of the site> <folder with @playwright/test>')
const { chromium } = createRequire(path.resolve(tools, 'package.json'))('@playwright/test')

const cards = {
  home: { page: '', picture: 'home/library-light.webp', line: 'Vue · Laravel Blade · React · HTML · Svelte · Astro' },
  library: { page: 'showcase/library', picture: 'home/library-light.webp', line: 'Vue 3 · TypeScript · MIT' },
  projects: { page: 'showcase/projects', picture: 'showcase/projects-light.webp', line: 'React 19 · TypeScript · MIT' },
  courses: { page: 'showcase/courses', picture: 'showcase/courses-light.webp', line: 'Laravel 13 · Blade · MIT' },
  starters: { page: 'starters', picture: 'showcase/starters.webp', line: 'Vue · React · Laravel Blade' },
  playground: { page: 'playground', picture: null, line: 'Vue · React · Laravel Blade' },
}

async function pageItself(page) {
  await page.locator('iframe').first().scrollIntoViewIfNeeded()
  await page.waitForTimeout(3000)
  return page.screenshot()
}

async function main() {
  fs.mkdirSync('public/social', { recursive: true })
  const browser = await chromium.launch()
  const jobs = Object.entries(cards).flatMap(([name, card]) => ['en', 'vi', 'es'].map((locale) => ({ name, locale, ...card })))
  await Promise.all(
    Array.from({ length: 4 }, async () => {
      for (let job; (job = jobs.shift()); ) {
        const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, colorScheme: 'light' })
        await page.goto(`${base}/${job.locale}${job.page && `/${job.page}`}`)
        // Without a picture of its own, a page is shown as it is.
        const source = job.picture ? fs.readFileSync(path.join('src/images', job.picture)) : await pageItself(page)
        const image = `data:image/${job.picture ? 'webp' : 'png'};base64,${source.toString('base64')}`
        await page.evaluate(({ image, line, home }) => {
          const title = document.querySelector('h1').textContent
          const { fontFamily } = getComputedStyle(document.querySelector('h1'))
          document.body.innerHTML = `
            <div style="position:fixed;inset:0;z-index:99;display:grid;grid-template-columns:560px 1fr;background:#f8fafc;color:#0f172a">
              <div style="display:flex;flex-direction:column;padding:56px 24px 56px 64px">
                <div style="display:flex;align-items:center;gap:16px;font:400 30px ${fontFamily.replaceAll('"', "'")}">
                  <svg viewBox="0 0 32 32" width="48" height="48"><rect width="32" height="32" rx="8" fill="#0ea5e9"/><path d="M9 10h14M9 16h10M9 22h14" stroke="white" stroke-width="2.5" stroke-linecap="round"/></svg>
                  <span>iSPA <span style="color:#0369a1">Element</span></span>
                </div>
                <div style="margin:auto 0;font:400 ${home ? 46 : 56}px/1.18 ${fontFamily.replaceAll('"', "'")};letter-spacing:-0.02em;text-wrap:balance">${title}</div>
                <div style="font-size:21px;line-height:1.5;color:#475569">${line}</div>
              </div>
              <div style="position:relative;overflow:hidden">
                <img src="${image}" style="position:absolute;left:24px;top:64px;height:620px;max-width:none;border-radius:12px;box-shadow:0 0 0 1px #0f172a1a,0 20px 40px #0f172a1f">
              </div>
            </div>`
        }, { image, line: job.line, home: job.name === 'home' })
        await page.evaluate(() => Promise.all([document.fonts.ready, document.querySelector('img').decode()]))
        await sharp(await page.screenshot()).jpeg({ quality: 84, mozjpeg: true }).toFile(`public/social/${job.name}-${job.locale}.jpg`)
        await page.close()
      }
    }),
  )
  await browser.close()
  console.log(`${Object.keys(cards).length * 3} pictures in public/social`)
}

main()
