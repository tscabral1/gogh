import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync,readdirSync} from 'node:fs'
import {exportPlan} from '../dist/.gogh/scripts/table-export.mjs'
const root = new URL('../dist/.gogh/',import.meta.url)
const read = name => readFileSync(new URL(name,root),'utf8')

test('Tailwind utilities refer to defined Gogh tokens',()=>{
  const css = readdirSync(new URL('references/',root)).filter(n=>n.endsWith('.css') && n!=='tailwind.css').map(n=>read('references/'+n)).join('\n')
  const bridge=read('references/tailwind.css')
  assert.match(bridge,/@theme inline/)
  assert.match(bridge,/data-theme="dark"/)
  for(const [,token] of bridge.matchAll(/var\((--[\w-]+)\)/g)) assert.match(css,new RegExp(token+'\\s*:'),token)
})

test('Both editions keep the English setup questions and Tailwind policy',()=>{
  for(const entry of ['SKILL.md','../GOGH.md']){
    const source=read(entry)
    assert.ok(source.includes('Would you like to use Gogh’s defaults or customize this project’s design?'))
    assert.ok(source.includes('Would you like to use Gogh’s default Neutral color palette?'))
    assert.match(source,/Tailwind/)
  }
})

const common={authorized:true,exportable:true}
const columns=[{...common,id:'total',hiddenOnMobile:true},{...common,id:'secret',authorized:false},{...common,id:'menu',type:'actions'},{...common,id:'hidden',hiddenByUser:true},{id:'private'}]
test('Export includes authorized data, even when responsive layout hides the column',()=>{
  assert.deepEqual(exportPlan({columns}).fields,['total'])
})
test('Export prioritizes explicit page, selection, filtered results, then all records',()=>{
  const opts={columns,filters:{status:'new'},sort:'total',selectedIds:[3,1,3]}
  const plan=exportPlan(opts)
  assert.equal(plan.scope,'selection')
  assert.deepEqual(plan.ids,[3,1])
  assert.equal(plan.sort,'total')
  assert.equal(exportPlan({...opts,currentPage:true}).scope,'page')
  assert.equal(exportPlan({...opts,selectedIds:[]}).scope,'filtered')
  assert.equal(exportPlan({columns}).scope,'all')
})
