// What the snapshot's registry is and how to read it, in words: the AI guide (both languages) and llms.txt take the
// same text from here, so they say only what the registry of that version carries.
import * as fs from 'fs'
import * as path from 'path'

import { contractsDir } from './contracts.mjs'

/** The verification states of an entry. They must be those of registry-entry.schema.json. */
export const states = ['verified', 'extracted', 'partial', 'unknown', 'unsupported', 'not_applicable']

const packageDir = () => path.dirname(contractsDir())
const readJson = (file) => JSON.parse(fs.readFileSync(file, 'utf8'))

/** The registry of the version the pages are built from. From `catalog.json` on, that file is the entry point;
 *  before it (2026.12.21), `index.json` was. */
export function loadRegistry() {
  const dir = path.join(packageDir(), 'registry')
  const catalogFile = path.join(dir, 'catalog.json')
  const catalog = fs.existsSync(catalogFile) ? readJson(catalogFile) : null
  const index = catalog ? null : readJson(path.join(dir, 'index.json'))
  const listed = new Map((index?.components ?? []).map((component) => [component.name, component]))

  const entry = (adapter, id) => {
    const file = path.join(dir, catalog ? `${adapter}/${id}.json` : (listed.get(id)?.adapters[adapter]?.detail ?? '-'))
    return fs.existsSync(file) ? readJson(file) : null
  }
  const adapters = Object.fromEntries(
    Object.entries((catalog ?? index).adapters).map(([key, a]) => [
      key,
      { package: a.package, install: catalog ? a.setup.install : [a.install] },
    ]),
  )
  const ids = catalog
    ? [...new Set(Object.keys(adapters).flatMap((key) => fs.readdirSync(path.join(dir, key))))].map((f) => f.replace(/\.json$/, ''))
    : [...listed.keys()]

  // Entries of one adapter are enough to see what a version carries.
  const sample = catalog ? ids.map((id) => entry(Object.keys(adapters)[0], id)).filter(Boolean) : []
  const carries = { states: sample.some((e) => e.states), examples: sample.some((e) => e.examples) }
  const schemaFile = path.join(packageDir(), 'registry-entry.schema.json')
  if (carries.states) {
    const inSchema = readJson(schemaFile).definitions.state.properties.state.enum
    if (inSchema.join() !== states.join()) {
      throw new Error(`The registry has the states ${inSchema.join(', ')}; describe them in src/lib/content/registry.mjs`)
    }
  }

  return { catalog: Boolean(catalog), adapters, ids, entry, carries }
}

const texts = {
  en: {
    head: ['Path in `node_modules/@ispa-tech/element-contracts`', 'What it is'],
    contract: 'The behavior contract of one component.',
    catalog: 'The entry point of the registry: the adapters with their setup, and the components by group. Read it first.',
    lookup: 'From a name, such as a tag or an export, to its component.',
    groups: 'The groups of the components. This site groups its pages the same way.',
    index: 'The entry point of the registry in this version: its components and the install command of each adapter. It has no `registry/catalog.json` yet.',
    entry: 'The names, the import line and an example of one component in one adapter.',
    status: 'How far each adapter of a component is.',
    partialCover: 'The registry of this version does not cover every component.',
    statesIntro: 'An entry says, for each group of names (`states`), how far it can be trusted:',
    stateHead: ['State', 'Meaning'],
    states: [
      'Read, and compared with something that the generator does not read.',
      'Read from the source and not checked another way. Good to use, with a type check after it.',
      'Only a part was read; `reason` says which is not. Read the declarations or the source before you use a name that is not listed.',
      'Nothing is said, an empty list included. Read the source.',
      'The adapter does not have it.',
      'The question does not arise in this adapter.',
    ],
    examplesIntro: 'The `examples` of an entry are of four kinds, by how far the code is proven:',
    exampleHead: ['Kind', 'Meaning'],
    examples: [
      'A test of the package runs it. The code is in `example`.',
      'Pages that the browser checks open. They are in the repository, not in the package.',
      'Code that a text of a package shows. No test runs it, and it may leave out what is around it.',
      'There is none of the other three.',
    ],
  },
  vi: {
    head: ['Đường dẫn trong `node_modules/@ispa-tech/element-contracts`', 'Nội dung'],
    contract: 'Contract mô tả hành vi của một component.',
    catalog: 'File đầu tiên cần đọc của registry: các adapter kèm cách cài đặt, và các component xếp theo nhóm.',
    lookup: 'Tra ra component từ một tên, chẳng hạn tên thẻ hoặc tên export.',
    groups: 'Cách chia nhóm component. Trang tài liệu này chia nhóm giống như vậy.',
    index: 'File đầu tiên cần đọc của registry ở phiên bản này: danh sách component và lệnh cài đặt của từng adapter. Phiên bản này chưa có `registry/catalog.json`.',
    entry: 'Các tên, dòng import và một ví dụ của một component trên một adapter.',
    status: 'Mức độ hoàn thiện của mỗi component trên từng adapter.',
    partialCover: 'Registry của phiên bản này chưa có đủ mọi component.',
    statesIntro: 'Trong mỗi mục của registry, trường `states` cho biết thông tin về từng nhóm tên đáng tin đến mức nào:',
    stateHead: ['Trạng thái', 'Ý nghĩa'],
    states: [
      'Đã đọc và đã đối chiếu với một nguồn khác mà công cụ sinh registry không đọc.',
      'Đọc từ mã nguồn, chưa được đối chiếu bằng cách nào khác. Có thể dùng, nhưng nên chạy kiểm tra kiểu sau đó.',
      'Chỉ đọc được một phần; `reason` nêu phần còn thiếu. Trước khi dùng một tên không có trong danh sách, hãy đọc khai báo kiểu hoặc mã nguồn.',
      'Chưa có thông tin, kể cả khi danh sách để trống. Hãy đọc mã nguồn.',
      'Adapter không có phần này.',
      'Mục này không áp dụng cho adapter đó.',
    ],
    examplesIntro: 'Trường `examples` của mỗi mục chia ví dụ thành bốn loại, theo mức độ mã đã được kiểm chứng:',
    exampleHead: ['Loại', 'Ý nghĩa'],
    examples: [
      'Có test trong package chạy đoạn mã này. Mã nằm ở trường `example`.',
      'Các trang được mở khi kiểm tra trên trình duyệt. Chúng chỉ có trong repository, không có trong package.',
      'Đoạn mã nằm trong tài liệu đi kèm package. Không có test nào chạy đoạn này, và mã có thể lược bớt phần xung quanh.',
      'Không có ví dụ thuộc ba loại trên.',
    ],
  },
  es: {
    head: ['Ruta en `node_modules/@ispa-tech/element-contracts`', 'Qué es'],
    contract: 'El contrato de comportamiento de un componente.',
    catalog: 'El punto de entrada del registro: los adaptadores con su configuración y los componentes por grupo. Léelo primero.',
    lookup: 'Lleva de un nombre, como el de una etiqueta de marcado o el de una exportación, a su componente.',
    groups: 'Los grupos de componentes. Este sitio agrupa sus páginas de la misma forma.',
    index: 'El punto de entrada del registro en esta versión: sus componentes y el comando de instalación de cada adaptador. Todavía no tiene `registry/catalog.json`.',
    entry: 'Los nombres, la línea de importación y un ejemplo de un componente en un adaptador.',
    status: 'El grado de avance de cada adaptador de un componente.',
    partialCover: 'El registro de esta versión no incluye todos los componentes.',
    statesIntro: 'Cada entrada indica, para cada grupo de nombres (`states`), hasta qué punto se puede confiar en él:',
    stateHead: ['Estado', 'Significado'],
    states: [
      'Leído y comparado con una fuente que el generador no lee.',
      'Leído del código fuente y no comprobado de otra forma. Puedes usarlo, con una comprobación de tipos después.',
      'Solo se leyó una parte; `reason` indica cuál falta. Lee las declaraciones o el código fuente antes de usar un nombre que no aparece en la lista.',
      'No se afirma nada, ni siquiera con una lista vacía. Lee el código fuente.',
      'El adaptador no lo tiene.',
      'La cuestión no se plantea en este adaptador.',
    ],
    examplesIntro: 'Los `examples` de una entrada son de cuatro tipos, según hasta qué punto está probado el código:',
    exampleHead: ['Tipo', 'Significado'],
    examples: [
      'Una prueba del paquete lo ejecuta. El código está en `example`.',
      'Páginas que abren las comprobaciones en el navegador. Están en el repositorio, no en el paquete.',
      'Código que aparece en un texto de un paquete. Ninguna prueba lo ejecuta y puede omitir lo que lo rodea.',
      'No hay ninguno de los otros tres.',
    ],
  },
}
const kinds = ['tested', 'gate', 'documentation', 'missing']
const table = (head, rows) => [head, head.map(() => '---'), ...rows].map((cells) => `| ${cells.join(' | ')} |`).join('\n')

export function registryReference(locale, registry = loadRegistry()) {
  const t = texts[locale] ?? texts.en
  const entryPoint = registry.catalog
    ? [['`registry/catalog.json`', t.catalog], ['`registry/lookup.json`', t.lookup], ['`registry/groups.json`', t.groups]]
    : [['`registry/index.json`', t.index]]
  const out = [
    table(t.head, [
      ['`components/<component>.md`', t.contract],
      ...entryPoint,
      ['`registry/<adapter>/<component>.json`', t.entry],
      ['`adapter-status.json`', t.status],
    ]),
  ]
  if (!registry.catalog) out.push(t.partialCover)
  if (registry.carries.states) out.push(t.statesIntro, table(t.stateHead, states.map((s, i) => [`\`${s}\``, t.states[i]])))
  if (registry.carries.examples) out.push(t.examplesIntro, table(t.exampleHead, kinds.map((k, i) => [`\`${k}\``, t.examples[i]])))
  return out.join('\n\n')
}
