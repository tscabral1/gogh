import test from 'node:test'
import assert from 'node:assert/strict'
import {mkdtempSync,readFileSync,rmSync,writeFileSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join,resolve} from 'node:path'
import {spawnSync} from 'node:child_process'
import {next,record,answer,plan,audit,topics,profiles,formatAudit} from '../dist/.gogh/scripts/engine.mjs'

test('The runner selects exactly one unanswered question',()=>{
  const a=answer({},'mode','defaults')
  assert.equal(next(a).key,'palette')
  assert.throws(()=>answer(a,'accent','yes'))
  const b=answer(a,'palette','no')
  assert.equal(next(b).key,'customPalette')
  assert.throws(()=>answer(b,'customPalette','yes'))
  assert.equal(next(answer(b,'customPalette','Slate')).key,'accent')
  const c=answer(a,'palette','yes')
  assert.equal(next(c).key,'accent')
  assert.equal(next(answer(c,'accent','yes')).key,'accentValue')
  assert.equal(next(answer(c,'accent','no')).key,'icons')
  assert.equal(next(a).key,'palette')
})
test('Profiles, scoped migration, and customization retain explicit answers',()=>{
  assert.equal(profiles.length,8)
  assert.equal(topics.length,23)
  let s=record({scope:'Billing',existing:true})
  for(const [k,v] of Object.entries({migration:'by-area',migrationScope:'New forms only',mode:'custom',palette:'yes',accent:'no',icons:'other',iconLibrary:'Phosphor',profiles:'SaaS, Dashboard',areas:'SaaS except Dashboard reports',precedence:'separate',custom:'categories',categories:'5, 21',topic5:'Keep defaults',topic21:'Weekly orders'})){
    s=answer(JSON.parse(JSON.stringify(s)),k,v)
  }
  assert.equal(next(s),null)
  assert.match(plan(s),/Weekly orders/)
  assert.match(plan(s),/Phosphor/)
  assert.throws(()=>record({...s,answers:{...s.answers,accentValue:'red'}}))
  assert.equal(next(answer({existing:true,answers:{icons:'not needed'}},'migration','preserve')),null)
})
test('Selected setup branches can finish without introducing an extra palette or icon choice',()=>{
  const common={mode:'custom',palette:'no',customPalette:'Slate',accent:'no',icons:'not needed',profiles:'base'}
  let s=answer({answers:common},'custom','everything')
  for(let i=1;i<=23;i++) s=answer(s,'topic'+i,'Keep defaults')
  assert.equal(next(s),null)
  assert.doesNotMatch(plan(s),/Neutral/)
  assert.equal(next({answers:{...common,custom:'free-form'}}).key,'changes')
  assert.throws(()=>answer({answers:common},'custom','yes'))
})
test('Audits are stable, identify source lines, and keep accessibility findings open',()=>{
  const files=[{path:'src/theme.css',text:'/* transition: all */\n.a {color:#fff;background:#eee;}\n.b {background-clip:text;}\n.c {outline:0}'}]
  const report=audit(files)
  assert.deepEqual(report,audit(files))
  assert.deepEqual(report.findings.map(f=>[f.rule,f.line]),[['contrast',2],['gradient-text',3],['focus',4]])
  const state={scope:'Header',exceptions:report.findings.map(({id})=>({id,scope:'Header',approved:true,reason:'User reference'}))}
  assert.deepEqual(audit(files,state).counts,{P0:1,P1:1,P2:0,P3:0})
  assert.equal(audit([{...files[0],text:files[0].text.replace('.b','.z')}],state).unmatched.length,1)
  assert.throws(()=>audit(files,{...state,scope:'Footer'}))
  assert.match(formatAudit(report),/src\/theme.css:2:/)
  assert.throws(()=>audit([]))
  assert.throws(()=>audit([...files,...files]))
})
test('HTML, Tailwind, and component checks',()=>{
  const scan=text=>audit([{path:'index.html',text}]).findings.map(f=>f.rule)
  assert.deepEqual(scan('<meta name="viewport" content="user-scalable=no"><img src="x"><button className="rounded-full transition-all">OK</button>'),['zoom','alt','motion','pill','size'])
  assert.deepEqual(scan('<img width="10" height="10" alt=""><span class="rounded-full"></span>.a {color:#111;background:#fff}'),[])
})
test('A local installation can resume, reject invalid answers and audit without changing source',t=>{
  const cwd=mkdtempSync(join(tmpdir(),'gogh-runner-'))
  t.after(()=>rmSync(cwd,{recursive:true,force:true}))
  const run=(...args)=>spawnSync(process.execPath,args,{cwd,encoding:'utf8'})
  const cli=(...args)=>run('.gogh/scripts/gogh.mjs',...args)
  const install=run(resolve('dist/install.mjs'),cwd)
  assert.equal(install.status,0,install.stderr)
  assert.match(cli('answer','mode','defaults').stdout,/^palette/)
  assert.equal(cli('answer','mode','custom').status,2)
  assert.match(cli('next').stdout,/^palette/)
  assert.equal(cli('audit','../').status,2)
  const source='body { transition:all }'
  writeFileSync(join(cwd,'app.css'),source)
  const result=cli('audit','app.css','--json')
  assert.equal(result.status,1,result.stderr)
  assert.equal(JSON.parse(result.stdout).counts.P1,1)
  assert.equal(readFileSync(join(cwd,'app.css'),'utf8'),source)
})
