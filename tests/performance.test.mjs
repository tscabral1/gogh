import test from 'node:test'
import assert from 'node:assert/strict'
import {mkdtempSync,writeFileSync,readFileSync,rmSync,existsSync} from 'node:fs'
import {join,resolve} from 'node:path'
import {spawnSync} from 'node:child_process'
import {tmpdir} from 'node:os'
import {inspectPerformance,performanceSummary,performanceBudget,performanceDefaults,summarizePerformance} from '../dist/.gogh/scripts/performance.mjs'
import {audit} from '../dist/.gogh/scripts/engine.mjs'
const scan=(text,limits)=>inspectPerformance([{path:'test.html',text}],limits)
test('Attribute values cannot hide missing image sizes or simulate script flags',()=>{
  const review=scan('<img alt="width and height are required" src="photo.jpg">\n<script title="use async now" src="a.js"></script>\n<img src="hero.jpg" width="800" height="400" loading="lazy" fetchpriority="high">')
  assert.deepEqual(review.findings.map(f=>[f.rule,f.line]),[['size',1],['blocking-script',2],['priority-conflict',3]])
  assert.deepEqual(scan('<script src="app.js" defer></script><script type="module" src="main.js"></script><img width={24} height={24} src="icon.svg"><!-- <img> -->').findings,[])
  const combined=audit([{path:'x.html',text:'<img alt="width height" src="hero.jpg"><script src="main.js"></script>'}])
  assert.deepEqual(combined.findings.map(f=>f.rule),['perf-blocking-script','size'])
})
test('Source signals include fonts, lists, layout effects and repeated assets',()=>{
  const text='<style>@font-face{font-family:Sample}@font-face{font-family:Sample} .a{transition:opacity 1s,\n width 2s;} @keyframes slide {from{left:1px}to{left:20px}}</style>'+
    '<link rel="preload" as="font" href="a.woff2"><script defer src="chart.umd.min.js"></script><script defer src="chart.umd.min.js"></script><script defer src="chart.js"></script>'+
    '<ul><li>A</li><li>B</li></ul><img width="24" height="24" srcset="a.png 300w">'
  const rules=scan(text,{listItems:1}).findings.map(f=>f.rule)
  for(const expected of ['duplicate-reference','duplicate-font','library-candidate','layout-transition','layout-animation','font-display','font-preload','long-list','image-sizes'])assert.ok(rules.includes(expected),expected)
  assert.equal(scan('<style>@font-face{font-display:swap;src:url(f.woff2)}</style>').findings.length,0)
})
test('Raw metadata stays separate from transfer budgets and honors exact boundaries',()=>{
  const input=[{path:'photo.jpg',bytes:performanceDefaults.imageBytes},{path:'font.woff2',bytes:140000},{path:'prod.js',bytes:2200000}]
  const review=inspectPerformance(input,{pageBytes:1})
  assert.deepEqual(review.findings.map(f=>f.rule),['large-font','large-script'])
  assert.equal(review.partial,true)
  assert.match(performanceSummary(review,true),/Partial inspection/)
  assert.equal(inspectPerformance([{path:'sample.gif',bytes:10}],{imageBytes:10}).findings.length,0)
  assert.equal(inspectPerformance([{path:'a.js',text:'let a=1'},{path:'b.js',text:'let a=1'}]).findings[0].rule,'duplicate-source')
  assert.throws(()=>inspectPerformance([{path:'a.html',text:'<img>'.repeat(1000)},{path:'b.jpg',bytes:1000000}]))
  for(const invalid of [null,[],{cls:-1},{imageBytes:'1000'},{unknown:1},{scriptBytes:1.5}])assert.throws(()=>performanceBudget(invalid))
  assert.equal(performanceBudget({cls:0}).cls,0)
})
test('Missing browser values are not counted as passing observations',()=>{
  const r=summarizePerformance([{width:390,network:'local',assets:[],images:[],lcpMs:null,cls:null,fcpMs:null,longTasks:null}])
  assert.equal(r.partial,true)
  assert.match(performanceSummary(r),/LCP UNTESTED/)
  assert.doesNotMatch(performanceSummary(r),/LCP 0 ms/)
})
test('Installed CLI runs before setup, scans metadata only, applies budgets and refuses replacement',t=>{
  const cwd=mkdtempSync(join(tmpdir(),'gogh-perf-'))
  t.after(()=>rmSync(cwd,{recursive:true,force:true}))
  const run=(...args)=>spawnSync(process.execPath,args,{cwd,encoding:'utf8'})
  const cli=(...args)=>run('.gogh/scripts/gogh.mjs','performance',...args)
  assert.equal(run(resolve('dist/install.mjs'),cwd).status,0)
  writeFileSync(join(cwd,'large.jpg'),Buffer.alloc(1300000))
  writeFileSync(join(cwd,'limits.json'),'{"imageBytes":1400000}')
  assert.equal(cli('.','--short').status,1)
  const good=cli('large.jpg','--budget','limits.json','--out','review','--json')
  assert.equal(good.status,0,good.stderr)
  const report=JSON.parse(good.stdout)
  assert.equal(report.inventory[0].bytes,1300000)
  assert.deepEqual(JSON.parse(readFileSync(join(cwd,'review/performance.json'))),report)
  assert.equal(cli('large.jpg','--out','review').status,2)
  assert.equal(cli('large.jpg','--slow').status,2)
  assert.equal(cli('../').status,2)
  assert.equal(cli('https://example.org').status,2)
  assert.equal(existsSync(join(cwd,'.gogh/project/decisions.json')),false)
})
