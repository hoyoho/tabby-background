import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import url from 'node:url'
import { createRequire } from 'node:module'
import ts from 'typescript'

const __dirname = path.dirname(url.fileURLToPath(import.meta.url))
const require = createRequire(import.meta.url)
const sourcePath = path.resolve(__dirname, '../src/backgroundSlideshow.ts')
const compiled = ts.transpileModule(fs.readFileSync(sourcePath, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
}).outputText
const mod = { exports: {} }
new Function('require', 'module', 'exports', compiled)(require, mod, mod.exports)
const { encodeSlideId, decodeSlideId, shuffleInPlace } = mod.exports

test('encodeSlideId and decodeSlideId round-trip regular and pipe-containing file names', () => {
    const simple = encodeSlideId('bg-1', false)
    assert.deepEqual(decodeSlideId(simple), {
        id: 'bg-1',
        isFolder: false,
        fileName: 'null',
    })

    const withPipe = encodeSlideId('folder-1', true, 'wall|paper|01.png')
    assert.deepEqual(decodeSlideId(withPipe), {
        id: 'folder-1',
        isFolder: true,
        fileName: 'wall|paper|01.png',
    })
})

test('decodeSlideId returns null on empty or malformed inputs', () => {
    assert.equal(decodeSlideId(undefined), null)
    assert.equal(decodeSlideId(null), null)
    assert.equal(decodeSlideId(''), null)
    assert.equal(decodeSlideId('no-delimiters'), null)
    assert.equal(decodeSlideId('|true|a.png'), null)
})

test('shuffleInPlace preserves every element and mutates the array with Fisher-Yates', () => {
    const items = ['a', 'b', 'c', 'd', 'e']
    const result = shuffleInPlace(items, () => 0)
    assert.equal(result, items)
    assert.deepEqual([...items].sort(), ['a', 'b', 'c', 'd', 'e'])
    assert.deepEqual(items, ['b', 'c', 'd', 'e', 'a'])
})
