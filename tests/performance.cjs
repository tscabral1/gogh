const {chromium}=require('playwright')
const test=require('node:test')
const assert=require('node:assert/strict')
const {createServer}=require('node:http')
const {resolve,join}=require('node:path')
const {pathToFileURL}=require('node:url')
const {readFileSync,mkdtempSync,rmSync,writeFileSync}=require('node:fs')
const {tmpdir}=require('node:os')
const exec=require('node:util').promisify(require('node:child_process').execFile)
const cli=resolve('dist/.gogh/scripts/gogh.mjs')
test('Local cold loads measure phone and desktop, throttle actual transfers and protect query values',async t=>{
  const folder=mkdtempSync(join(tmpdir(),'gogh-speed-'))
  const server=createServer((req,res)=>{
    if(req.url.startsWith('/large.js')){
      res.writeHead(200,{'content-type':'application/javascript'})
      res.end('function deferred(){return "'+'x'.repeat(120000)+'"}')
    }else if(req.url.startsWith('/theme.css')){
      res.writeHead(200,{'content-type':'text/css'})
      res.end('main{display:block}.hidden-panel{--unused:"'+'x'.repeat(51000)+'"}')
    }else{
      res.writeHead(200,{'content-type':'text/html'})
      res.end('<!doctype html><html lang="en"><meta name="viewport" content="width=device-width"><title>Lab</title><link rel="stylesheet" href="/theme.css"><link rel="icon" href="data:,"><div id="before"></div><main style="background:#222;color:white;height:220px"><h1>Sales report</h1></main><script src="/large.js?private=secret" defer></script><script>requestAnimationFrame(()=>requestAnimationFrame(()=>setTimeout(()=>{document.querySelector("#before").style.height="180px";const t=performance.now();while(performance.now()-t<95){}},700)))</script></html>')
    }
  })
  await new Promise(r=>server.listen(0,'127.0.0.1',r))
  t.after(()=>{server.close();rmSync(folder,{recursive:true,force:true})})
  const url='http://127.0.0.1:'+server.address().port
  writeFileSync(join(folder,'budget.json'),'{"scriptBytes":100000,"pageBytes":110000,"cls":0}')
  const result=await exec(process.execPath,[cli,'performance',url,'--slow','--coverage','--json','--budget','budget.json','--out','proof'],{cwd:folder}).catch(e=>{if(e.code!==1)throw e;return e})
  const report=JSON.parse(result.stdout)
  assert.doesNotMatch(result.stdout,/secret|private/)
  assert.equal(report.samples.length,4)
  assert.ok(report.coverage.scripts.some(s=>s.path==='/large.js'&&s.unusedUnits>100000))
  assert.ok(report.findings.some(f=>f.rule==='startup-script'))
  assert.ok(report.coverage.styles.some(s=>s.path==='/theme.css'&&s.unusedUnits>50000))
  assert.ok(report.findings.some(f=>f.rule==='startup-style'))
  assert.doesNotMatch(result.stdout,/function deferred|hidden-panel/)
  assert.deepEqual(report.samples.map(s=>s.width),[390,390,1280,1280])
  for(const run of report.samples){
    assert.ok(run.lcpMs>0&&run.fcpMs>0)
    assert.ok(run.longTasks>=1)
    assert.ok(run.requests>=2&&run.transferBytes>120000)
    assert.equal(run.inpMs,null)
    assert.ok(run.cls>0,JSON.stringify(run))
    if(run.network==='limited'){
      const script=run.assets.find(a=>a.path==='/large.js')
      assert.ok(script.durationMs>300,JSON.stringify(script))
    }
  }
  for(const rule of ['large-script','page-transfer','layout-shift','long-tasks'])assert.ok(report.findings.some(f=>f.rule===rule),rule)
  assert.deepEqual(JSON.parse(readFileSync(join(folder,'proof/performance.json'))),report)
})
test('Helper inspects local asset sizes, reads budgets and clears stale output offline',async t=>{
  const browser=await chromium.launch({channel:'chrome'})
  t.after(()=>browser.close())
  const page=await browser.newPage({offline:true,viewport:{width:320,height:840}})
  page.setDefaultTimeout(6000)
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  await page.goto(pathToFileURL(resolve('dist/Gogh-Helper.html')).href)
  const initial=await page.textContent('#summary')
  await page.setInputFiles('#perfFiles',[
    {name:'hero.jpg',mimeType:'image/jpeg',buffer:Buffer.alloc(1100000)},
    {name:'index.html',mimeType:'text/html',buffer:Buffer.from('<img src="hero.jpg"><script>throw Error("not executed")</script>')}
  ])
  await page.click('#perfRun')
  await page.waitForFunction(()=>document.querySelector('#perfResult').textContent.includes('large-image'))
  const download=page.waitForEvent('download')
  await page.click('#perfJSON')
  const report=JSON.parse(readFileSync(await (await download).path()))
  assert.equal(report.inventory[0].bytes,1100000)
  assert.equal(report.partial,false)
  await page.setInputFiles('#perfBudget',{name:'limits.json',mimeType:'application/json',buffer:Buffer.from('{"imageBytes":1200000}')})
  assert.equal(await page.innerText('#perfResult'),'')
  await page.click('#perfRun')
  await page.waitForFunction(()=>document.querySelector('#perfResult').textContent.includes('aspect ratio'))
  assert.doesNotMatch(await page.innerText('#perfResult'),/large-image/)
  assert.equal(await page.textContent('#summary'),initial)
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
  assert.deepEqual(errors,[])
})
