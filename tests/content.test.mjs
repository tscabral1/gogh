import test from 'node:test'
import assert from 'node:assert/strict'
import {spawnSync} from 'node:child_process'
import {mkdtempSync,readFileSync,writeFileSync,rmSync,existsSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {resolve,join} from 'node:path'
import {audit} from '../dist/.gogh/scripts/engine.mjs'
import {shortCopyReport} from '../dist/.gogh/scripts/content.mjs'
const report=(text,path='page.html',language='auto',state={})=>audit([{text,path}],state,{contentOnly:true,language})
const checks=(...args)=>report(...args).findings.map(f=>f.rule)
test('Candidate copy excludes comments, script, style, code, form values and hidden examples',()=>{
  const html='<style>/* Lorem ipsum */</style><script>const title="Lorem ipsum"</script><pre>Learn more</pre><p hidden>Lorem ipsum</p><input value="John Doe"><!-- TODO: text -->\n<h1>Unlock your <em>full</em> potential</h1>\n<a href="/buy">Click here</a>'
  const r=report(html)
  assert.deepEqual(r.findings.map(f=>f.rule),['generic-promise','vague-action'])
  assert.deepEqual(r.findings.map(f=>[f.line,f.column]),[[2,5],[3,16]])
  assert.deepEqual(r,report(html))
  assert.deepEqual(checks('<a aria-label="Read the delivery schedule">Read more</a>'),[])
  assert.deepEqual(checks('<a aria-label="Learn more">Details</a>'),['vague-action'])
  assert.deepEqual(checks('<p>Submit the application before Friday.</p>'),[])
})
test('Locale selection, embedded components and neutral checks',()=>{
  const src='<h1>Leve seu negócio ao próximo nível</h1><button>Saiba mais</button><a>Learn more</a><button>Haz clic aquí</button>'
  assert.deepEqual(checks(src,'src/Page.tsx','pt-BR'),['generic-promise','vague-action'])
  assert.deepEqual(checks(src,'ui.vue','es-ES'),['vague-action'])
  assert.deepEqual(checks(src,'ui.svelte','en-US'),['vague-action'])
  assert.deepEqual(checks(src,'ui.html','neutral'),[])
  assert.deepEqual(checks('<p>Lorem ipsum</p>','ui.html','neutral'),['placeholder'])
  assert.throws(()=>report(src,'ui.html','other'))
})
test('Metrics stay separate from ordinary dates and progress updates',()=>{
  for(const text of ['You receive an email summary every month.','Every order has a tracking number.','Todo el equipo recibe un aviso.','Your invoice is due June 12. Download the PDF.','Upload progress: 80%. Save a copy when done.','Progress: 80%. More details below.','Your payment is due on June 20.','3 of 10 files uploaded.','20% off your next order.']){
    assert.deepEqual(checks(text,'copy.txt'),[],text)
  }
  for(const text of ['Approved by 10 thousand customers','Over 2 million users worldwide','4× faster exports','Exports are 4× faster','99.9% uptime','97% satisfaction','Reduce your costs by 40%','Más de 1.000 clientes']){
    assert.ok(checks(text,'copy.txt').includes('metric-claim'),text)
  }
})
test('Evidence checks do not claim falsehood or allow a styling exception to hide claims',()=>{
  const text='<h2>Trusted by thousands</h2><div class="client-logos"><img src="brand.svg" alt="Customer"></div><section class="testimonials"><blockquote>We cut hours of repetitive work.</blockquote></section><p>ISO 27001 certified</p><p>Jane Doe, 123 Main Street</p>'
  const findings=report(text).findings
  for(const name of ['trust-claim','brand-proof','testimonial','credential-claim','sample-identity'])assert.ok(findings.some(f=>f.rule===name),name)
  for(const f of findings){
    assert.equal(f.category,'verification')
    assert.equal(f.status,'REVIEW')
    assert.ok(!f.accepted)
  }
  const approved={scope:'Hero',exceptions:findings.map(f=>({id:f.id,scope:'Hero',approved:true,reason:'Visual exception'}))}
  assert.ok(report(text,'page.html','auto',approved).findings.every(f=>!f.accepted))
})
test('Draft artifacts, editorial repetition and compact report',()=>{
  const text=['TODO: Add pricing','Sure! Here is the requested text.','Our seamless, innovative platform','Your team can schedule a meeting','Your team can schedule a meeting','Your team can export invoices','Your team can compare quotes','Click here','Lorem ipsum','Customers save 42%'].join('\n')
  const results=report(text,'copy.txt')
  for(const name of ['draft-note','assistant-message','stacked-adjectives','repeated-copy','repeated-opening','vague-action','placeholder','metric-claim'])assert.ok(results.findings.some(f=>f.rule===name),name)
  assert.match(shortCopyReport(results),/Remaining matches/)
  assert.equal(results.findings.find(f=>f.rule==='draft-note').status,'FAIL')
})
test('Translation resources, Markdown and JS copy literals preserve evidence and skip unrelated data',()=>{
  const r=report('{\n "home":{"cta":"Learn more","title":"Take your business to the next level"},\n "metadata":{"token":"Lorem ipsum"}\n}','en-US.json')
  assert.deepEqual(r.findings.map(f=>f.rule),['generic-promise','vague-action'])
  assert.ok(r.findings.every(f=>f.line===2))
  assert.deepEqual(checks('See [Learn more](/next).\n\n~~~js\nLorem ipsum\n~~~','guide.md'),['vague-action'])
  assert.deepEqual(checks('const model={cta:"Click here",href:"/example"}','copy.ts'),['vague-action'])
  assert.throws(()=>report('{','copy.json'))
})
test('Content CLI runs before setup, provides JSON and short output and keeps files unchanged',t=>{
  const cwd=mkdtempSync(join(tmpdir(),'gogh-copy-'))
  t.after(()=>rmSync(cwd,{recursive:true,force:true}))
  const run=(...args)=>spawnSync(process.execPath,args,{cwd,encoding:'utf8'})
  assert.equal(run(resolve('dist/install.mjs'),cwd).status,0)
  const cli=(...args)=>run('.gogh/scripts/gogh.mjs',...args)
  const source='<button>Learn more</button>'
  writeFileSync(join(cwd,'index.html'),source)
  writeFileSync(join(cwd,'strings.json'),'{"cta":"Click here"}')
  writeFileSync(join(cwd,'app.css'),'body{outline:0}')
  assert.equal(cli('content','--lang','pt','index.html').status,0)
  const r=cli('content','.','--json')
  assert.equal(r.status,1,r.stderr)
  assert.equal(JSON.parse(r.stdout).findings.length,2)
  assert.match(cli('content','index.html','--short').stdout,/vague-action/)
  assert.match(cli('audit','index.html').stdout,/vague-action/)
  assert.equal(cli('content','app.css').status,2)
  assert.equal(cli('content','../').status,2)
  assert.equal(readFileSync(join(cwd,'index.html'),'utf8'),source)
  assert.ok(!existsSync(join(cwd,'.gogh/project/decisions.json')))
})
