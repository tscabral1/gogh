import test from 'node:test'
import assert from 'node:assert/strict'
import {mkdtempSync,rmSync,writeFileSync,readFileSync,existsSync} from 'node:fs'
import {join,resolve} from 'node:path'
import {tmpdir} from 'node:os'
import {spawnSync} from 'node:child_process'
import {compile,repair,answer,next,audit,record} from '../dist/.gogh/scripts/engine.mjs'
const defaults={mode:'defaults',palette:'yes',accent:'no',icons:'Lucide',profiles:'base'}
const state={scope:'Checkout',answers:defaults}
const custom={...defaults,mode:'custom',custom:'categories',categories:'5'}
const files=text=>[{path:'tokens.css',text}]
const rules=(text,s=state)=>audit(files(text),s).findings.map(f=>f.rule)

test('Incomplete and ambiguous answers remain pending',()=>{
  for(const value of ['Decide later','TBD','not sure','maybe','?','undecided','ask me later']){
    assert.throws(()=>answer({answers:custom},'topic5',value))
  }
  assert.equal(next({answers:custom}).key,'topic5')
  assert.throws(()=>record({answers:{accent:'yes',accentValue:'#abcde'}}))
  assert.throws(()=>record({answers:{icons:'other',iconLibrary:'Lucide'}}))
  assert.throws(()=>compile({...state,tokens:{'gogh-family':'evil; }'}}))
  assert.throws(()=>compile({...state,tokens:{'space-1':'url(invalid)'}}))
  assert.throws(()=>compile({...state,tokens:{'neutral-50':'#eee'}}))
  assert.equal(compile({}).css,'')
  assert.equal(compile({existing:true,answers:{migration:'preserve'}}).css,'')
})
test('Generated tokens are stable and include the full default scale',()=>{
  const out=compile(state)
  assert.deepEqual(out,compile(state))
  assert.ok(Object.keys(out.tokens).length>400)
  assert.equal(out.tokens['radius-lg'],'8px')
  assert.equal(out.tokens['space-1'],'0.25rem')
  assert.equal(out.tokens['neutral-50'],'#FAFAFA')
  assert.equal(out.density,'Balanced')
  const dashboard={answers:{...defaults,profiles:'Dashboard',areas:'Reports'}}
  assert.equal(compile(dashboard).density,'Compact')
  assert.ok(rules('label{gap:var(--gogh-mobile-spacious-icon-text)}',dashboard).includes('density'))
  assert.ok(out.css.includes('--gogh-family: "Plus Jakarta Sans"'))
  assert.deepEqual(rules(out.css),[])
  const brand=compile({answers:{...defaults,accent:'yes',accentValue:'#573aaa'},tokens:{'radius-lg':'10px'}})
  assert.equal(brand.tokens['gogh-accent'],'#573aaa')
  assert.equal(brand.tokens['radius-lg'],'10px')
  const slate=compile({answers:{...defaults,palette:'no',customPalette:'Slate'}})
  assert.equal(slate.tokens['neutral-50'],undefined)
  assert.ok(slate.notes.length)
  assert.equal(slate.css.includes('--neutral-'),false)
})
test('Audit respects the approved font role and distinct token overrides',()=>{
  const s={answers:{...custom,topic5:'Use Georgia for body text'}}
  assert.deepEqual(rules('body{font-family: Georgia, serif;}',s),[])
  assert.ok(rules('h1{font-family: Georgia, serif;}',s).includes('font'))
  assert.ok(rules('body{font-family: Georgia, serif;}').includes('font'))
  assert.deepEqual(rules(compile(s).css,s),[])
  const customState={answers:{...custom,topic5:'Use DM Sans for all roles'}}
  assert.deepEqual(rules(compile(customState).css,customState),[])
  assert.deepEqual(rules('body {font-family: "DM Sans" !important;}',customState),[])
  assert.equal(compile(s).tokens['gogh-body-family'],'"Georgia"')
  assert.ok(rules('body{padding:13px}').includes('spacing'))
  assert.ok(!rules('body{padding:13px}',{...state,tokens:{'space-3':'0.8125rem'}}).includes('spacing'))
  assert.ok(!rules('body{color:#abbccc}',{answers:{...defaults,accent:'yes',accentValue:'#abbccc'}}).includes('palette'))
})
test('Static coverage includes aliases, arbitrary utilities and structural signals',()=>{
  const text=':root{--bg:#fff;--fg:var(--sub);--sub:#eee}.a{color:var(--fg);background:var(--bg)}'+
    '<main style="min-width:1100px"><h1>Title</h1><h4>Next</h4><button style="width:16px;height:16px"></button></main>'+
    '.cta{color:#f0f;padding:13px;border-radius:31px}<span class="p-[13px] rounded-[29px]">Lorem ipsum</span>'+
    'import {Line} from "recharts";import {Arrow} from "react-icons/fa"'
  const checks=rules(text)
  for(const name of ['contrast','min-width','heading-order','target','unnamed-button','palette','spacing','radius','placeholder','chart-library','icon-library']) assert.ok(checks.includes(name),name)
  const mixed='<main style="margin:13px"><span class="p-[13px]"></span></main><style>:root{--gogh-family:"Wrong";}.box{padding:13px}</style>'
  assert.equal(rules(mixed).filter(x=>x==='spacing').length,3)
  assert.ok(rules(mixed).includes('token'))
  assert.equal(checks.filter(x=>x==='spacing').length,2)
  assert.equal(rules(':root{--a:var(--b);--b:var(--a)}.a{color:var(--a);background:#fff}').includes('contrast'),false)
})
test('Correction is bounded, scoped, rechecked and refuses ambiguous sources',()=>{
  const src=files(':root { --space-1: 1rem; --radius-lg: 31px; }')
  const result=repair(src,state)
  assert.deepEqual(result.changes.map(c=>c.to),['0.25rem','8px'])
  assert.equal(result.after.findings.length,0)
  assert.ok(result.cycles.length<=3)
  assert.equal(repair(files(result.source),state).changes.length,0)
  assert.throws(()=>repair(files('body{padding:13px}'),state))
  assert.throws(()=>repair(src,{existing:true,answers:{...defaults,migration:'all'}}))
  assert.throws(()=>repair(src,{...state,exceptions:[{id:result.before.findings[0].id,approved:true,scope:state.scope,reason:'Request'}]}))
})
test('Installed CLI exports new files only and separates preview from apply',t=>{
  const cwd=mkdtempSync(join(tmpdir(),'gogh-policy-'))
  t.after(()=>rmSync(cwd,{recursive:true,force:true}))
  const run=(...args)=>spawnSync(process.execPath,args,{cwd,encoding:'utf8'})
  assert.equal(run(resolve('dist/install.mjs'),cwd).status,0)
  writeFileSync(join(cwd,'billing.json'),JSON.stringify(record(state)))
  const cli=(command,...args)=>run('.gogh/scripts/gogh.mjs',command,'--state','billing.json',...args)
  const generation=cli('generate','--out','output')
  assert.equal(generation.status,0,generation.stderr)
  assert.equal(cli('generate','--out','output').status,2)
  assert.equal(readFileSync(join(cwd,'output/tokens.css'),'utf8'),compile(state).css)
  const path=join(cwd,'tokens.css'),original=':root { --space-1: 1rem; }'
  writeFileSync(path,original)
  assert.equal(cli('repair','tokens.css').status,1)
  assert.equal(readFileSync(path,'utf8'),original)
  const result=cli('repair','tokens.css','--apply','--json')
  assert.equal(result.status,0,result.stderr)
  assert.equal(readFileSync(join(cwd,JSON.parse(result.stdout).backup),'utf8'),original)
  assert.equal(cli('audit','tokens.css').status,0)
  assert.equal(existsSync(join(cwd,'.gogh/project/decisions.json')),false)
})
