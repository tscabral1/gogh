import {test} from 'node:test'
import assert from 'node:assert/strict'
import {Script} from 'node:vm'
import {spawnSync} from 'node:child_process'
import {mkdtempSync,readFileSync,rmSync,existsSync} from 'node:fs'
import {join,resolve} from 'node:path'
import {tmpdir} from 'node:os'
import {catalog,excerpt,examplePage} from '../dist/.gogh/scripts/catalog.mjs'

test('Every catalog entry has a compact standalone chat excerpt and a runnable document',()=>{
  assert.equal(catalog.length,32)
  assert.equal(new Set(catalog.map(c=>c.id)).size,32)
  assert.equal(new Set(catalog.map(c=>c.group)).size,9)
  for(const c of catalog){
    const text=excerpt(c.id),html=examplePage(c.id)
    assert.ok(existsSync(resolve('dist/.gogh/references',c.guide+'.md')))
    assert.ok(text.includes(c.html))
    assert.ok(text.length<5200,c.id)
    assert.doesNotMatch(text,/base64|chart\.umd/)
    if(c.js)new Script(text.split('JavaScript\n')[1])
    for(const m of html.matchAll(/<script>([\s\S]*?)<\/script>/g))new Script(m[1])
    assert.doesNotMatch(html,/<script src=|<link rel="stylesheet"/)
    assert.match(html,/Plus Jakarta Sans/)
    assert.match(html,/Lucide Icons and Contributors/)
    if(c.group==='Charts'){
      assert.match(html,/Chart.js Contributors/)
      assert.match(c.html,/aria-describedby="chart-summary"/)
    }
  }
  assert.throws(()=>examplePage('../bad'))
  assert.throws(()=>examplePage('primary','unknown'))
})

test('Local installation supports lookup and exclusive example exports before setup',t=>{
  const cwd=mkdtempSync(join(tmpdir(),'gogh-catalog-'))
  t.after(()=>rmSync(cwd,{recursive:true,force:true}))
  const run=(...args)=>spawnSync(process.execPath,args,{cwd,encoding:'utf8'})
  const cli=(...args)=>run('.gogh/scripts/gogh.mjs','catalog',...args)
  assert.equal(run(resolve('dist/install.mjs'),cwd).status,0)
  assert.equal(cli().stdout.trim().split('\n').length,32)
  assert.equal(cli('tabs').stdout.trim(),excerpt('tabs'))
  assert.equal(cli('bar','--out','demo.html').status,0)
  assert.equal(cli('tabs','--out','demo.html').status,2)
  assert.equal(cli('tabs','--out','../outside.html').status,2)
  assert.equal(cli('invalid').status,2)
  assert.equal(readFileSync(join(cwd,'demo.html'),'utf8'),examplePage('bar'))
  assert.equal(existsSync(join(cwd,'.gogh/project/decisions.json')),false)
})
