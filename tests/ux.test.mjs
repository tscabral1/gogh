import test from 'node:test'
import assert from 'node:assert/strict'
import {mkdtempSync,rmSync,readFileSync,writeFileSync,existsSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join,resolve} from 'node:path'
import {spawnSync} from 'node:child_process'
import {uxReview,uxSummary} from '../dist/.gogh/scripts/ux.mjs'
import {audit} from '../dist/.gogh/scripts/engine.mjs'
const file=text=>({path:'form.tsx',text})
test('UX review isolates evidence from user data and handles JSX',()=>{
  const report=uxReview([file('<input value="secret" aria-invalid="true" onPaste={e=>e.preventDefault()} />\n<button type="submit" disabled>Save</button>\n<select onchange="this.form.submit()"></select>\n<button aria-busy="true">Save</button>')],'Checkout')
  assert.deepEqual(report.findings.map(f=>[f.rule,f.line]),[['ux-silent-error',1],['ux-paste-blocked',1],['ux-disabled-submit',2],['ux-auto-submit',3],['ux-busy-action',4]])
  assert.equal(report.checks.length,10)
  assert.ok(report.checks.every(c=>c.status==='UNTESTED'))
  assert.doesNotMatch(JSON.stringify(report),/secret/)
  assert.match(uxSummary(report,true),/Next check/)
  assert.match(uxSummary(report),/ux-busy-action/)
})
test('Comments, quoted attributes, explicit false and linked errors stay quiet',()=>{
  const code='<!-- <button type="reset"> --> <script>const html="<input type=password>"</script><input type="password" autocomplete="new-password" aria-invalid="true" aria-describedby="error" title="target=_blank disabled"><button type="submit" disabled={false} autoFocus={false}>Save</button><input type="hidden" aria-invalid="true">'
  const r=uxReview([file(code)],'Test')
  assert.equal(r.controls,2)
  assert.deepEqual(r.findings,[])
  assert.equal(uxReview([file('<main>Home</main>')],'Test').partial,true)
  assert.throws(()=>uxReview([file(code),file(code)],'Test'))
})
test('General review reuses existing checks and avoids repeating field contents for new rules',()=>{
  const r=audit([file('<a href="#">Home</a>\n<input type="password" value="secret">')])
  assert.equal(r.findings.filter(f=>f.rule==='fake-link').length,1)
  assert.ok(!r.findings.some(f=>f.rule==='ux-placeholder-link'))
  const f=r.findings.find(f=>f.rule==='ux-password-recall')
  assert.equal(f.status,'REVIEW')
  assert.doesNotMatch(JSON.stringify(f),/secret/)
})
test('Manual checks need context and evidence and stay separate from matches',()=>{
  const results={help:{status:'N/A',note:'No help is required for this one-step action.'},control:{status:'ISSUE',note:'Cancel deletes the saved draft.'}}
  assert.throws(()=>uxReview([],'Project',results))
  assert.throws(()=>uxReview([],'Project',{help:{status:'PASS',note:' '}},'Test'))
  assert.throws(()=>uxReview([],'Project',{typo:{}},'Test'))
  const r=uxReview([],'Project',results,'Edit draft')
  assert.equal(r.findings.length,0)
  assert.match(uxSummary(r,true),/Cancel deletes the saved draft/)
  assert.match(uxSummary(r,true),/8 untested/)
})
test('CLI reports signals, guards scope and preserves files without interview setup',t=>{
  const cwd=mkdtempSync(join(tmpdir(),'gogh-ux-'))
  t.after(()=>rmSync(cwd,{recursive:true,force:true}))
  const cli=resolve('dist/.gogh/scripts/gogh.mjs')
  const run=(...args)=>spawnSync(process.execPath,[cli,'ux',...args],{cwd,encoding:'utf8'})
  const src='<button type="reset">Reset</button>'
  writeFileSync(join(cwd,'task.html'),src)
  const result=run('task.html','--json','--task','Edit draft','--out','proof')
  assert.equal(result.status,1,result.stderr)
  const report=JSON.parse(result.stdout)
  assert.deepEqual(report,JSON.parse(readFileSync(join(cwd,'proof/ux.json'))))
  assert.equal(report.task,'Edit draft')
  assert.equal(run('task.html','--out','proof').status,2)
  assert.equal(run('https://example.com').status,2)
  assert.equal(run('--state','missing.json','task.html').status,2)
  assert.equal(readFileSync(join(cwd,'task.html'),'utf8'),src)
  assert.equal(existsSync(join(cwd,'.gogh')),false)
  writeFileSync(join(cwd,'task.html'),'<button type="button">Save</button>')
  assert.equal(run('task.html').status,0)
  writeFileSync(join(cwd,'task.html'),'<p>Text only</p>')
  assert.equal(run('task.html').status,2)
})
