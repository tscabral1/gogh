const {test}=require('node:test')
const assert=require('node:assert/strict')
const {createServer}=require('node:http')
const {readFileSync,existsSync}=require('node:fs')
const {chromium,firefox,webkit}=require('playwright')
test('Interaction assertions distinguish a working control from an inert copy',async t=>{
  const {visual}=await import('../dist/.gogh/scripts/visual.mjs')
  const {compile}=await import('../dist/.gogh/scripts/engine.mjs')
  let active=true
  const server=createServer((req,res)=>{
    res.setHeader('Content-Type','text/html')
    res.end('<html lang="en"><body><label>Name<input required></label><button onclick="'+(active?"document.querySelector('output').textContent='Saved'":'')+'">Save</button><output>Ready</output></body></html>')
  })
  await new Promise(r=>server.listen(0,'127.0.0.1',r))
  t.after(()=>server.close())
  const url='http://127.0.0.1:'+server.address().port
  const journey={steps:[{action:'press',value:'Tab'},{action:'focused',selector:'input'},{action:'invalid',selector:'input'},{action:'fill',selector:'input',value:'Fixture'},{action:'click',selector:'button'},{action:'text',selector:'output',value:'Saved'}]}
  for(const [engine,driver] of Object.entries({chromium,firefox,webkit})){
    if(engine!=='chromium'&&!existsSync(driver.executablePath())){t.diagnostic(engine+' unavailable');continue}
    const r=await visual(url,compile(),{engine,device:'phone',journey})
    assert.equal(r.partial,false,JSON.stringify(r.runs[0].steps))
    assert.equal(r.runs.length,2)
    assert.ok(r.runs.every(run=>run.steps.every(s=>s.status==='PASS')))
    assert.ok(!JSON.stringify(r).includes('Fixture'))
  }
  active=false
  const r=await visual(url,compile(),{device:'tablet',journey})
  assert.ok(r.partial)
  assert.ok(r.runs.every(s=>s.steps.at(-1).status!=='PASS'))
})
test('Helper dashboard loads local reports as text',async t=>{
  const browser=await chromium.launch({channel:'chrome'})
  t.after(()=>browser.close())
  const page=await browser.newPage({viewport:{width:360,height:700}})
  await page.goto(require('node:url').pathToFileURL(require('node:path').resolve('dist/Gogh-Helper.html')).href)
  await page.locator('#workspace summary').click()
  await page.locator('#historyFiles').setInputFiles({name:'report.json',mimeType:'application/json',buffer:Buffer.from('{"findings":[{"rule":"<img>"}]}')})
  await page.waitForFunction(()=>document.getElementById('historyResults').textContent.includes('<img>'))
  assert.equal(await page.locator('#historyResults img').count(),0)
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true)
})

