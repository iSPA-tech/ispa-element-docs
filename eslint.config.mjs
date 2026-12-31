import js from '@eslint/js'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { FlatCompat } from '@eslint/eslintrc'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const compat = new FlatCompat({
    baseDirectory: __dirname,
    recommendedConfig: js.configs.recommended,
    allConfig: js.configs.all,
    resolvePluginsRelativeTo: __dirname,
})

const legacyConfig = JSON.parse(
    fs.readFileSync(path.join(__dirname, '.eslintrc.json'), 'utf8')
)

delete legacyConfig.root
delete legacyConfig.rules['vue/multi-word-component-names']

export default [
    {
        ignores: ['.next/**', 'node_modules/**', 'out/**', 'dist/**', 'public/showcase/**'],
    },
    {
        files: ['*.js', '*.cjs', '*.mjs'],
        languageOptions: {
            globals: {
                module: 'readonly',
                process: 'readonly',
                require: 'readonly',
                __dirname: 'readonly',
            },
        },
    },
    ...compat.config(legacyConfig),
]
