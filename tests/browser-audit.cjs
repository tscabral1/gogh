const test=require('node:test')
const assert=require('node:assert/strict')
const {createServer}=require('node:http')
const {mkdtempSync,rmSync,readdirSync}=require('node:fs')
const {join}=require('node:path')
const {tmpdir}=require('node:os')
test('Local preview covers reflow, keyboard, touch and axe with screenshots',async t=>{
  const {browserAudit}=await import('../dist/.gogh/scripts/browser.mjs')
  await assert.rejects(browserAudit('https://example.org',{}),/trusted local/)
  const server=createServer((req,res)=>{
    res.writeHead(200,{'Content-Type':'text/html'})
    res.end('<!doctype html><html lang="en"><title>Sample</title><meta name="viewport" content="width=device-width,initial-scale=1"><main style="min-width:1100px"><h1>Review</h1><button style="width:16px;height:16px"></button><p style="color:#eee;background:#fff">Light text</p></main></html>')
  })
  await new Promise(r=>server.listen(0,'127.0.0.1',r))
  const folder=mkdtempSync(join(tmpdir(),'gogh-screen-'))
  t.after(()=>{server.close();rmSync(folder,{recursive:true,force:true})})
  const full=process.env.GOGH_FULL==='1'
  const report=await browserAudit('http://127.0.0.1:'+server.address().port,{}, {quick:!full,folder})
  assert.equal(report.runs.length,full?18:4)
  assert.equal(report.incomplete,false,JSON.stringify(report.runs.map(r=>[r.axeError,r.error,r.blockedRequests])))
  assert.equal(readdirSync(folder).length,report.runs.length)
  for(const run of report.runs){
    assert.ok(run.issues.some(i=>i.rule==='axe/button-name'))
    assert.ok(run.issues.some(i=>i.rule==='target'))
    assert.equal(run.issues.some(i=>i.rule==='overflow'),run.width<1100)
    assert.notEqual(run.keyboard,'UNTESTED')
  }
})
