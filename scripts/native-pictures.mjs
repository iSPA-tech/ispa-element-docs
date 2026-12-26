/* global process */
// Takes pictures of the native samples into the site: public/examples/<platform>/<id>-<theme>.webp, and their sizes in src/generated/pictures.json.
// Usage: node scripts/native-pictures.mjs <react-native|flutter> <folder with <id>-light.png and <id>-dark.png>
// The pictures of Flutter come from its own test, in packages/flutter/example of ispa-element:
//   flutter test test/examples_test.dart --dart-define=EXAMPLE_SHOTS=<folder>
import * as fs from 'fs'
import * as path from 'path'
import sharp from 'sharp'

const [platform, folder] = process.argv.slice(2)
if (!['react-native', 'flutter'].includes(platform) || !folder) throw new Error('Usage: node scripts/native-pictures.mjs <react-native|flutter> <folder>')

const target = path.join('public/examples', platform)
const index = 'src/generated/pictures.json'
const pictures = fs.existsSync(index) ? JSON.parse(fs.readFileSync(index, 'utf8')) : {}
const ids = fs.readdirSync(folder).flatMap((name) => (name.endsWith('-light.png') ? [name.slice(0, -'-light.png'.length)] : [])).sort()

async function main() {
  fs.mkdirSync(target, { recursive: true })
  pictures[platform] = {}
  let bytes = 0
  for (const id of ids) {
    for (const theme of ['light', 'dark']) {
      const file = path.join(target, `${id}-${theme}.webp`)
      const { width, height, size } = await sharp(path.join(folder, `${id}-${theme}.png`)).resize({ width: 780 }).webp({ quality: 88 }).toFile(file)
      bytes += size
      // The two themes have the same size. The page reserves the space of the light one.
      if (theme === 'light') pictures[platform][id] = [width, height]
    }
  }
  fs.writeFileSync(index, JSON.stringify(pictures, null, 2).replace(/\[\s+(\d+),\s+(\d+)\s+\]/g, '[$1, $2]') + '\n')
  console.log(`${platform}: ${ids.length} components, ${Math.round(bytes / 1024)} KB`)
}

main()
