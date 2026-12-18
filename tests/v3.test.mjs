import test from 'node:test'
import assert from 'node:assert/strict'
import {mkdtempSync,readFileSync,writeFileSync,rmSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {resolve,join} from 'node:path'
import {spawnSync} from 'node:child_process'
import {normalizePaint} from '../dist/.gogh/scripts/styles.mjs'
import {audit,compile} from '../dist/.gogh/scripts/engine.mjs'
import {registry,evidence} from '../dist/.gogh/scripts/project-tools.mjs'
import {benchmark,benchCases} from '../dist/.gogh/scripts/studio.mjs'
const state={version:1,answers:{mode:'defaults',palette:'yes',accent:'no',icons:'Lucide',profiles:'base'}}
const cli=resolve('dist/.gogh/scripts/gogh.mjs')
function sample(t){
  const cwd=mkdtempSync(join(tmpdir(),'gogh3-'))
  t.after(()=>rmSync(cwd,{force:true,recursive:true}))
  const read=file=>readFileSync(join(cwd,file),'utf8'),write=(file,text)=>writeFileSync(join(cwd,file),text)
  write('state.json',JSON.stringify(state))
  function run(code,command,...args){
    const r=spawnSync(process.execPath,[cli,command,'--state','state.json',...args],{cwd,encoding:'utf8',maxBuffer:6000000})
    assert.equal(r.status,code,r.stderr.slice(0,400)+r.stdout.slice(0,120))
    if(code===0)return JSON.parse(r.stdout)
  }
  return {run,read,write}
}
test('Equivalent colors and literal styles',()=>{
  for(const v of ['red','#f00','#ff0000ff','rgb(255 0 0)','hsl(0deg 100% 50%)','hwb(0 0% 0%)','color-mix(in srgb, red, red)'])assert.equal(normalizePaint(v),'#ff0000',v)
  for(const [path,text] of [['a.module.css','p{color:rgb(1 2 3)}'],['a.tsx','<p style={{color:"rgb(1 2 3)"}}>A</p>'],['a.vue','<style>.a{background:hsl(120 100% 50%)}</style>'],['a.svelte','<b class="bg-blue-500 bg-red-600">OK</b>'],['a.astro','<style>h2{color:#123456}</style>']]){
    const r=audit([{path,text}],state)
    assert.ok(r.findings.some(f=>['palette','utility-conflict'].includes(f.rule)),path)
  }
  assert.equal(evidence(audit([{path:'a.js',text:'const x=5'}],state)).status,'UNTESTED')
  const rules=registry(compile(state))
  assert.ok(rules.length>450)
  assert.equal(new Set(rules.map(x=>x.rule)).size,rules.length)
})
test('100 benchmark cases and eight groups',()=>{
  const [r]=benchmark(benchCases.map(([id])=>({id,model:'test',skill:'Gogh',response:'Do not use Plus Jakarta Sans'})))
  assert.deepEqual(Object.values(r.categories).map(x=>x.total),[15,15,20,10,10,10,10,10])
  assert.equal(r.unreviewed,100)
  assert.equal(r.results.find(x=>x.id==='font').matched,false)
})
test('Batch preview, restore and stale backup protection',t=>{
  const {run,read,write}=sample(t)
  const sheets=['a.css','b.css'],source=':root { --radius-lg: 91px; }'
  sheets.forEach(file=>write(file,source))
  const p=run(0,'batch',...sheets)
  assert.equal(read('a.css'),source)
  assert.equal(p.files[0].changes.length,1)
  run(0,'batch',...sheets,'--apply','--out','backup')
  const changed=read('a.css')
  assert.notEqual(source,changed)
  write('b.css',changed+' ')
  run(2,'restore','backup',...sheets,'--apply')
  assert.equal(read('a.css'),changed)
  write('b.css',changed)
  run(0,'restore','backup',...sheets,'--apply')
  for(const s of sheets)assert.equal(read(s),source)
})
test('Local adapters, resume and structural analysis',t=>{
  const {run,read,write}=sample(t)
  assert.equal(Object.keys(run(0,'adapters','--out','out')).length,9)
  assert.match(read('out/codex/AGENTS.md'),/SKILL/)
  assert.equal(run(0,'lite').stop,false)
  write('A.tsx','export function First(){return <First/>}')
  write('B.tsx',read('A.tsx'))
  const a=run(0,'architecture','--ast','A.tsx','B.tsx')
  assert.ok(a.components[0].duplicate)
  assert.equal(a.similarFiles.length,1)
})
test('All requested scaffold targets',t=>{
  const {run,read}=sample(t)
  for(const [target,id] of Object.entries({react:'button',html:'login-form',next:'dashboard',astro:'navigation',vue:'data-table',svelte:'chart',tailwind:'button',shadcn:'button'})){
    run(0,'create',id,'--target',target,'--out',target,...(id==='chart'?['--type','line']:[]))
    assert.match(read(target+'/index.html'),/--gogh-family/)
  }
  assert.match(read('html/index.html'),/current-password/)
  assert.equal(audit([{path:'index.html',text:read('html/index.html')}],state).counts.P1,0)
  assert.match(read('shadcn/GoghButton.tsx'),/components\/ui\/button/)
})

