import test from 'node:test'
import assert from 'node:assert/strict'
import {join,resolve} from 'node:path'
import {tmpdir} from 'node:os'
import {mkdirSync,mkdtempSync,rmSync,writeFileSync,readFileSync,existsSync} from 'node:fs'
import {spawnSync} from 'node:child_process'
import {compile,audit} from '../dist/.gogh/scripts/engine.mjs'
import {benchCases,benchmark,industries,tokenFormats} from '../dist/.gogh/scripts/studio.mjs'
const state={version:1,answers:{mode:'defaults',palette:'yes',accent:'no',icons:'Lucide',profiles:'base'},tokens:{'radius-lg':'10px','gogh-family':'Georgia'}}
const runProject=t=>{
  const cwd=mkdtempSync(join(tmpdir(),'Gogh workbench '))
  t.after(()=>rmSync(cwd,{recursive:true,force:true}))
  function run(code,...args){
    const r=spawnSync(process.execPath,args,{cwd,encoding:'utf8',input:'{}',timeout:90000,maxBuffer:4000000})
    assert.equal(r.status,code,r.stderr+' '+r.stdout.slice(0,220))
    return r.stdout
  }
  const install=resolve('dist/install.mjs')
  run(0,install,cwd)
  const cli=(code,...args)=>run(code,'.gogh/scripts/gogh.mjs',...args)
  const write=(name,text)=>writeFileSync(join(cwd,name),text)
  const read=name=>readFileSync(join(cwd,name),'utf8')
  write('choices.json',JSON.stringify(state))
  return {run,install,cwd,cli,write,read}
}
test('DTCG, CSS adapters, custom tokens and scope',()=>{
  const design=compile(state),formats=tokenFormats(design),dtcg=formats['tokens.dtcg.json']
  assert.deepEqual(dtcg['radius-lg'],{$type:'dimension',$value:{value:10,unit:'px'}})
  assert.equal(dtcg['gogh-family'].$value[0],'Georgia')
  assert.equal(dtcg['neutral-50'].$value.colorSpace,'srgb')
  assert.equal(Object.keys(dtcg).length,Object.keys(design.tokens).length)
  assert.equal(dtcg['light-surface-page'].$value,'{neutral-50}')
  assert.match(formats['shadcn.css'],/--background/)
  assert.match(formats['tailwind.css'],/@theme inline/)
  assert.throws(()=>tokenFormats(compile({})))
})
test('Offline benchmark keeps missing cases and manual grading separate',()=>{
  assert.equal(Object.keys(industries).length,14)
  const item={model:'Local test',skill:'Gogh',id:'font',response:'Do not use Plus Jakarta Sans',verified:false}
  const [report]=benchmark([item])
  assert.equal(report.signals,0)
  assert.equal(report.verifiedPass,0)
  assert.equal(report.missing.length,benchCases.length-1)
  assert.throws(()=>benchmark([item,item]))
})
test('Review commands do not change sources, hooks stay opt-in and exports use saved values',t=>{
  const {run,install,cwd,cli,write,read}=runProject(t)
  const css='button { outline: none; font-size: 8px; }'
  write('test.css',css)
  const report=JSON.parse(cli(1,'verify','--state','choices.json','test.css','--json'))
  assert.equal(report.blockers,1)
  assert.ok(report.staticScore<100)
  assert.ok(report.untested.includes('Browser'))
  cli(2,'verify','test.css','--baseline','missing')
  assert.match(cli(1,'optimize','test.css','--short'),/focus/)
  assert.equal(read('test.css'),css)
  write('en.json',JSON.stringify({start:'Hi {name}',end:'Finish'}))
  write('pt.json',JSON.stringify({start:'Hello {id}'}))
  const locales=JSON.parse(cli(1,'locales','en.json','pt.json'))
  assert.equal(locales.total,2)
  const info=JSON.parse(cli(0,'stack','test.css','--upstream','test.css'))
  assert.equal(info.upstream[0].status,'identical')
  write('a.css','body{}\na{}\n')
  mkdirSync(join(cwd,'reference'))
  write('reference/a.css','body{}\nb{}\n')
  const diff=JSON.parse(cli(0,'stack','a.css','--upstream','reference'))
  assert.deepEqual(diff.upstream[0].firstLines,[2])
  cli(0,'hooks','--out','adapters')
  assert.ok(JSON.parse(read('adapters/claude-settings.json')).hooks.Stop)
  assert.ok(!existsSync(join(cwd,'.claude')))
  cli(0,'export','--state','choices.json','--out','system')
  assert.match(read('system/tokens.css'),/Georgia/)
  assert.match(read('system/gogh.stories.js'),/Example31/)
  cli(2,'export','--state','choices.json','--out','system')
  run(0,install,cwd,'--check')
  write('.gogh/SKILL.md','custom')
  run(1,install,cwd,'--check')
  run(1,install,cwd,'--upgrade')
  assert.equal(read('.gogh/SKILL.md'),'custom')
})
test('Internationalization warnings and minimum text size',()=>{
  const r=audit([{path:'a.tsx',text:'<html><span>{amount.toFixed(2)} USD</span><p style="font-size:8px">Hi</p></html>'}])
  for(const key of ['i18n-language','i18n-money','small-text'])assert.ok(r.findings.some(f=>f.rule===key))
})
