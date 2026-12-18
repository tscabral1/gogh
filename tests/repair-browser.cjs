const test=require('node:test')
const assert=require('node:assert/strict')
const {createServer}=require('node:http')
const {mkdtempSync,rmSync,readFileSync,writeFileSync}=require('node:fs')
const {join,resolve}=require('node:path')
const {tmpdir}=require('node:os')
const run=require('node:util').promisify(require('node:child_process').execFile)
test('Render a candidate, roll back a regression and retain a verified correction',async t=>{
  const cwd=mkdtempSync(join(tmpdir(),'gogh-recheck-'))
  const css=join(cwd,'tokens.css'),original=':root { --space-1: 1rem; }'
  writeFileSync(css,original)
  writeFileSync(join(cwd,'area.json'),JSON.stringify({version:1,answers:{mode:'defaults',palette:'yes',accent:'no',icons:'Lucide',profiles:'base'}}))
  let causeRegression=true
  const server=createServer((req,res)=>{
    res.writeHead(200,{'Content-Type':'text/html'})
    const content=readFileSync(css,'utf8')
    const width=causeRegression&&content!==original?'1200px':'auto'
    res.end('<!doctype html><html lang="en"><title>Sample</title><meta name="viewport" content="width=device-width,initial-scale=1"><style>'+content+' main {width:'+width+';padding:var(--space-1);font-family:"Plus Jakarta Sans",sans-serif}</style><main><h1>Review</h1></main></html>')
  })
  await new Promise(r=>server.listen(0,'127.0.0.1',r))
  t.after(()=>{server.close();rmSync(cwd,{recursive:true,force:true})})
  const command=()=>run(process.execPath,[resolve('dist/.gogh/scripts/gogh.mjs'),'repair','--state','area.json','tokens.css','--apply','--url','http://127.0.0.1:'+server.address().port,'--quick','--json'],{cwd})
  await assert.rejects(command(),error=>error.code===2&&/Original restored/.test(error.stderr))
  assert.equal(readFileSync(css,'utf8'),original)
  causeRegression=false
  const result=await command().catch(e=>{if(e.code!==1)throw e;return e})
  const report=JSON.parse(result.stdout)
  assert.ok(report.applied)
  assert.equal(report.browserAfter.runs.length,4)
  assert.deepEqual(report.regressions,[])
  assert.match(readFileSync(css,'utf8'),/0\.25rem/)
})
