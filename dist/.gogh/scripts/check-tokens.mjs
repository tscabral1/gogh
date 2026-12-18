import { readFileSync } from 'node:fs'

export function checkTokens(tokens, css) {
  if (!tokens || typeof tokens !== 'object' || Array.isArray(tokens) ||
      !Object.keys(tokens).length) throw Error('Provide an nonempty token object.')
  const errors = []
  const source = css.replace(/\/\*[\s\S]*?\*\/|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'/g,
    part => part.startsWith('/*') ? ' ' : part.replace(/[;{}]/g, '\u0000'))
  for (const [name, value] of Object.entries(tokens)) {
    if (!/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/.test(name) ||
        typeof value !== 'string' || !value.trim()) throw Error('Invalid token: ' + name)
    const definitions = [...source.matchAll(new RegExp('(?:^|[;{])\\s*--' + name + '\\s*:\\s*([^;{}]*)', 'g'))]
    if (!definitions.length) errors.push('No CSS definition: --' + name)
    for (const [, actual] of definitions) {
      if (actual.trim() !== value.trim().replace(/[;{}]/g, '\u0000')) errors.push('Value mismatch: --' + name)
    }
  }
  const code = source.replace(/"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'/g, '')
  const declared = new Set([...code.matchAll(/(?:^|[;{])\s*--([\w-]+)\s*:/g)].map(m => m[1]))
  for (const [, name] of code.matchAll(/var\(\s*--([\w-]+)\s*\)/g)) {
    if (!declared.has(name)) errors.push('Undefined reference: --' + name)
  }
  return [...new Set(errors)]
}

import { pathToFileURL } from 'node:url'
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    const [json, ...files] = process.argv.slice(2)
    if (!files.length) throw Error('Provide JSON and at least one CSS file.')
    const read = path => readFileSync(path, 'utf8').replace(/^\uFEFF/, '')
    const errors = checkTokens(JSON.parse(read(json)), files.map(read).join('\n'))
    if (errors.length) {
      console.error(errors.join('\n'))
      process.exitCode = 1
    } else console.log('Comparison of CSS tokens completed without detected divergences.')
  } catch (error) {
    console.error(error.message)
    process.exitCode = 2
  }
}
