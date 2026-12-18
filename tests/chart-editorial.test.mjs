import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {contrast} from '../dist/.gogh/scripts/contrast.mjs'

const read = file => readFileSync(new URL('../'+file,import.meta.url),'utf8')
const css = read('dist/.gogh/references/chart-editorial.css')
const [,light,dark] = read('research/Gogh-Charts.html').match(/'B · Editorial','([^']+)','([^']+)'/)
const colors = [light,dark].map(group => group.split(' ').map(hex => '#'+hex))

test('Editorial keeps the order and colors of the comparator in both distributions',()=>{
  for (const file of ['dist/GOGH.md','dist/.gogh/references/charts.md']) {
    const doc = read(file)
    for(let i=0;i<5;i++) assert.ok(doc.includes('| '+(i+1)+' | '+colors[0][i]+' | '+colors[1][i]+' |'))
  }
})
test('Editorial tokens correspond to the themes and reach 3:1 on comparator funds',()=>{
  for (const [t,theme] of ['light','dark'].entries()) {
    const block = css.split('[data-theme="'+theme+'"]')[1].split('}')[0]
    assert.equal(new Set(colors[t]).size,5)
    for (const [i,color] of colors[t].entries()) {
      assert.ok(block.includes('--chart-editorial-'+(i+1)+': '+color+';'))
      assert.ok(contrast(color,t?'#171717':'#FFFFFF').meets3)
    }
  }
})
