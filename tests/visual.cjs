const {test}=require('node:test')
const assert=require('node:assert/strict')
const {createServer}=require('node:http')
const {mkdtempSync,rmSync,readFileSync,writeFileSync}=require('node:fs')
const {tmpdir}=require('node:os')
const {resolve,join}=require('node:path')
const exec=require('node:util').promisify(require('node:child_process').execFile)
const cli=resolve('dist/.gogh/scripts/gogh.mjs')
test('Visual baseline, actual differences, actions, stress and approved edits',async t=>{
  const cwd=mkdtempSync(join(tmpdir(),'gogh-visual-'))
  const read=path=>readFileSync(join(cwd,path),'utf8')
  let color='black'
  const server=createServer((req,res)=>{
    res.writeHead(200,{'content-type':'text/html'})
    res.end('<!doctype html><meta name="viewport" content="width=device-width"><style>:root{--radius-lg:8px}p{font-size:8px;color:'+color+'} @media(max-width:400px){button{display:none}}</style><main><h1>Details</h1><p>Summary</p><input id="name"><button id="save">Save</button><ul><li>First</li></ul><output>5</output></main>')
  })
  await new Promise(r=>server.listen(0,'127.0.0.1',r))
  t.after(()=>{server.close();rmSync(cwd,{recursive:true,force:true})})
  const url='http://127.0.0.1:'+server.address().port
  const run=async(code,...args)=>{
    const result=await exec(process.execPath,[cli,...args],{cwd,maxBuffer:8000000}).catch(e=>e)
    assert.equal(result.code||0,code,(result.stderr||'')+(result.stdout||'').slice(0,600))
    return result.stdout
  }
  await run(1,'visual',url,'--quick','--out','first')
  const first=JSON.parse(read('first/visual.json'))
  assert.ok(first.runs[0].findings.some(f=>f.rule==='missing-action'))
  assert.ok(first.runs[0].findings.some(f=>f.rule==='small-type'))
  await run(0,'approve','first','--reason','Test reference','--out','approved')
  await run(0,'visual',url,'--quick','--baseline','approved','--diff-only')
  color='red'
  await run(1,'visual',url,'--quick','--baseline','approved','--diff-only','--out','comparison')
  assert.ok(JSON.parse(read('comparison/visual.json')).runs.every(r=>r.diff.pixels>0))
  await run(1,'stress',url,'--quick','--out','stress')
  const stress=JSON.parse(read('stress/visual.json'))
  assert.equal(stress.runs.length,26)
  writeFileSync(join(cwd,'style.css'),'body{}')
  writeFileSync(join(cwd,'project.json'),JSON.stringify({version:1,answers:{mode:'defaults',palette:'yes',accent:'no',icons:'Lucide',profiles:'base'}}))
  await run(1,'inspect','--state','project.json',url,'--selector','#save','--property','border-radius','--token','radius-lg','--apply','style.css')
  assert.match(read('style.css'),/var\(--radius-lg\)/)
  const saved=read('style.css')
  await run(2,'inspect','--state','project.json',url,'--selector','#save','--property','color','--token','radius-lg','--apply','style.css')
  assert.equal(read('style.css'),saved)
})
