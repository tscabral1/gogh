import test from 'node:test'
import assert from 'node:assert/strict'
import {spawnSync} from 'node:child_process'
import {mkdtempSync,writeFileSync,readFileSync,rmSync,existsSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {resolve,join} from 'node:path'
import {extractSource,extractionSummary} from '../dist/.gogh/scripts/extract.mjs'
import {referenceTarget,publicAddress} from '../dist/.gogh/scripts/reference-browser.mjs'
const state={version:1,scope:'Profile',answers:{mode:'defaults',palette:'yes',accent:'no',icons:'Lucide',profiles:'base'}}
const css='/* color: red; */\n:root {--surface:white;--space-1:2rem;--api-key:123456;}\nh1 {font: 600 16px/1.5 Inter; letter-spacing:-.02em; color:var(--surface)}\nbutton {padding:13px;transition: color 150ms ease; border-radius:8px}\n.card {color:#fff;box-shadow:0 0 1px black,\n 0 0 2px white;} .alert {color:#fff;}\n@media (width >= 48rem) { h1 {font-size:44px} }\n@media (width < 48rem) { h1 {font-size:22px} }'
test('Styles preserve selectors, multiline declarations, conditions and comparison evidence',()=>{
  const input=[{path:'app.css',text:css}]
  const saved=JSON.stringify(state)
  const report=extractSource(input,state)
  assert.deepEqual(report,extractSource(input,state))
  assert.equal(JSON.stringify(state),saved)
  const row=(property,role)=>report.rows.find(r=>r.property===property&&(!role||r.role===role))
  assert.equal(row('--surface').value,'white')
  assert.match(row('--space-1').comparison,/Review token/)
  assert.equal(row('font').sources[0].line,3)
  assert.match(row('padding').comparison,/Review scale/)
  assert.ok(row('color','.card')&&row('color','.alert'))
  assert.equal(row('box-shadow').value,'0 0 1px black, 0 0 2px white')
  assert.equal(report.rows.filter(r=>r.topic==='breakpoints').length,2)
  assert.match(row('font-size').sources[0].context,/48rem/)
  assert.doesNotMatch(JSON.stringify(report),/123456|api-key/)
  assert.match(extractionSummary(report,'typography',16),/48rem/)
  assert.throws(()=>extractionSummary(report,'unknown'))
  assert.throws(()=>extractSource([]))
  assert.throws(()=>extractSource([...input,...input]))
})
test('Static project evidence skips scripts and does not confuse JavaScript data with CSS',()=>{
  const report=extractSource([{path:'src/App.tsx',text:"import {Eye} from 'lucide-react'; const data={color:'red',width:10};\\n<Button className=\"rounded-md p-4\" style={{fontSize:'18px', color:'#abc'}}/>"},
    {path:'example.html',text:'<style>h2{font-weight:700}</style><input value="private" style="padding: 12px; color: rgb(1,2,3)"><script>throw Error("stop")</script>'},
    {path:'package.json',text:JSON.stringify({dependencies:{'chart.js':'^4.0.1',react:'file:private','internal-secret':'123'}})}])
  const out=JSON.stringify(report)
  for(const name of ['lucide-react','chart.js ^4.0.1','18px','p-4','rgb(1,2,3)','font-weight','Button'])assert.ok(out.includes(name),name)
  assert.doesNotMatch(out,/private|secret|red'|stop/)
  assert.equal(report.baseline,'unavailable')
  assert.doesNotMatch(extractionSummary(report),/Answer mode first/)
  assert.equal(report.rows.filter(r=>r.property==='padding').length,1)
})
test('Only local previews and public HTTPS references are supported',()=>{
  for(const target of ['file:///index.html','http://example.org','https://abc:def@example.org','https://example.org:8443','https://sample.local'])assert.throws(()=>referenceTarget(target))
  for(const ip of ['10.2.2.1','127.0.0.1','172.16.1.5','192.168.1.1','169.254.1.2','0.0.0.0','::1','224.0.0.1'])assert.equal(publicAddress(ip),false)
  assert.equal(referenceTarget('http://localhost:3000').local,true)
  assert.equal(referenceTarget('https://example.org').local,false)
})
test('Installed extraction runs before setup and only exports to fresh output folders',t=>{
  const cwd=mkdtempSync(join(tmpdir(),'gogh-extract-'))
  t.after(()=>rmSync(cwd,{recursive:true,force:true}))
  const run=(...args)=>spawnSync(process.execPath,args,{cwd,encoding:'utf8'})
  const cli=(...args)=>run('.gogh/scripts/gogh.mjs','extract',...args)
  assert.equal(run(resolve('dist/install.mjs'),cwd).status,0)
  writeFileSync(join(cwd,'app.css'),css)
  writeFileSync(join(cwd,'package.json'),'{"dependencies":{"tailwindcss":"^4.1.0"}}')
  const result=cli('.','--out','review','--topic','libraries')
  assert.equal(result.status,0,result.stderr)
  assert.match(result.stdout,/tailwindcss/)
  assert.doesNotMatch(result.stdout,/## typography/)
  assert.equal(cli('.','--out','review').status,2)
  assert.equal(cli('../').status,2)
  assert.equal(cli('app.css','--topic','libraries').status,1)
  assert.ok(JSON.parse(readFileSync(join(cwd,'review/observations.json'))).rows.length>6)
  assert.equal(readFileSync(join(cwd,'app.css'),'utf8'),css)
  assert.equal(existsSync(join(cwd,'.gogh/project/decisions.json')),false)
})
