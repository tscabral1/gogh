import { test } from 'node:test'
import assert from 'node:assert/strict'
import { checkTokens } from '../scripts/check-tokens.mjs'

const tokens = { 'space-panel': '17px' }
test('accepts applied token and ignores comments', () => {
  assert.deepEqual(checkTokens(tokens, '/* var(--x) */ :root{--space-panel:17px} .panel{padding:var(--space-panel)}'), [])
})
test('identifies divergence and missing reference', () => {
  assert.deepEqual(checkTokens(tokens, ':root{--space-panel:8px;} .panel{padding:var(--missing)}'),
    ['Value mismatch: --space-panel', 'Undefined reference: --missing'])
})
test('requires a definition even if unused', () => {
  assert.deepEqual(checkTokens(tokens, ''), ['No CSS definition: --space-panel'])
})
test('rejects empty input', () => assert.throws(() => checkTokens({}, '')))
