import {test} from 'node:test'
import assert from 'node:assert/strict'
import {spawnSync} from 'node:child_process'
import {mkdtempSync,mkdirSync,readFileSync,writeFileSync,rmSync,existsSync} from 'node:fs'
import {join,resolve,dirname} from 'node:path'
import {tmpdir} from 'node:os'
import {audit} from '../dist/.gogh/scripts/engine.mjs'

const cli='.gogh/scripts/gogh.mjs',state='.gogh/project/decisions.json'
function project(t){
  const cwd=mkdtempSync(join(tmpdir(),'Gogh git '))
  t.after(()=>rmSync(cwd,{recursive:true,force:true,maxRetries:3}))
  const env={...process.env,GIT_CONFIG_NOSYSTEM:'1',GIT_CONFIG_GLOBAL:join(cwd,'unused'),GIT_AUTHOR_NAME:'Gogh',GIT_AUTHOR_EMAIL:'test@example.org',GIT_COMMITTER_NAME:'Gogh',GIT_COMMITTER_EMAIL:'test@example.org'}
  for(const name of ['GIT_DIR','GIT_WORK_TREE','GIT_INDEX_FILE','GIT_COMMON_DIR'])delete env[name]
  function run(bin,args,status=0){
    const r=spawnSync(bin,args,{cwd,env,encoding:'utf8',timeout:120000})
    assert.equal(r.status,status,[bin,...args,r.error,r.stdout,r.stderr].join(' '))
    return (r.stdout+r.stderr).trim()
  }
  function git(...args){return run('git',args)}
  function guard(status,...args){return run(process.execPath,[cli,'guard',...args],status)}
  function review(status,...args){return JSON.parse(guard(status,...args,'--json'))}
  const write=(path,text)=>{mkdirSync(dirname(join(cwd,path)),{recursive:true});writeFileSync(join(cwd,path),text)}
  const read=path=>readFileSync(join(cwd,path),'utf8')
  git('init','-q')
  git('config','core.autocrlf','false')
  run(process.execPath,[resolve('dist/install.mjs'),cwd])
  return {cwd,git,run,guard,review,write,read}
}
const bad='.a { background-attachment: fixed; }\n'
test('Staged snapshot, unborn HEAD, partial staging, deleted files and existing debt',t=>{
  const {git,write,review,guard}=project(t)
  assert.equal(review(0,'--staged').files,0)
  write('src/a test.css',bad)
  git('add','src')
  write('src/a test.css','body{}')
  assert.equal(review(1,'--staged').findings[0].rule,'parallax')
  const sarif=JSON.parse(guard(1,'--staged','--sarif'))
  assert.equal(sarif.runs[0].results[0].locations[0].physicalLocation.artifactLocation.uri,'src/a%20test.css')
  assert.match(guard(1,'--staged','--annotations'),/::error file=src/)
  git('commit','-qm','baseline')
  write('src/a test.css','\n'+bad)
  git('add','src')
  write('src/a test.css',bad+bad)
  assert.equal(review(0,'--staged').existing,1)
  git('add','src')
  const r=review(1,'--staged')
  assert.equal(r.blocking,1)
  assert.equal(r.existing,1)
  git('commit','-qm','second')
  const base=git('rev-parse','HEAD~1')
  assert.equal(review(1,'--base',base).blocking,1)
  assert.equal(review(1,'--all').blocking,2)
  git('mv','src/a test.css','src/renamed.css')
  assert.equal(review(0,'--staged').existing,2)
  git('rm','-f','src/renamed.css')
  assert.equal(review(0,'--staged').files,0)
  guard(2,'--base','missing')
  guard(2,'--staged','--all')
  guard(2,'--staged','../other')
})
test('Project exceptions come from Git. Accessibility cannot be waived. Changed decisions rescan scope.',t=>{
  const {write,review,git,guard}=project(t)
  const path='work.css',text=bad+'a { outline: none; }\n'
  const decisions={version:1,scope:'Billing',answers:{},exceptions:audit([{path,text}]).findings.map(({id})=>({id,scope:'Billing',approved:true,reason:'Explicit request'}))}
  write(path,text)
  write(state,JSON.stringify(decisions))
  guard(2,'--staged','--state',state)
  git('add',path,state)
  write(state,'invalid unstaged text')
  const r=review(1,'--staged')
  assert.equal(r.scope,'Billing')
  assert.equal(r.approved,1)
  assert.equal(r.findings[0].rule,'focus')
  git('commit','-qm','exception')
  git('add',state)
  guard(2,'--staged')
  write(state,JSON.stringify({...decisions,exceptions:[]}))
  git('add',state)
  const updated=review(1,'--staged')
  assert.equal(updated.recordChanged,true)
  assert.equal(updated.findings[0].rule,'parallax')
  git('rm','-f',state)
  guard(2,'--staged')
})
test('A complete custom record is applied to committed tokens, not the working copy',t=>{
  const {git,write,review}=project(t)
  const config={version:1,scope:'Store',answers:{mode:'defaults',palette:'yes',accent:'no',icons:'Lucide',profiles:'base'},tokens:{'gogh-family':'Georgia'}}
  write('store.json',JSON.stringify(config))
  write('store/style.css',':root { --gogh-family: Arial; }')
  git('add','store.json','store')
  git('commit','-qm','custom')
  write('store.json',JSON.stringify({...config,tokens:{'gogh-family':'Arial'}}))
  const r=review(1,'--all','--state','store.json','store')
  assert.equal(r.policy,'scoped')
  assert.ok(r.findings.some(f=>f.rule==='token'&&f.fix.includes('Georgia')))
})
test('Scoped advisory mode, strict mode, non-source files and invalid data',t=>{
  const {write,git,review,guard}=project(t)
  write('src/view.html','<img src="private.jpg" alt="">')
  write('other/x.css',bad)
  write('dist/generated.css',bad)
  write('readme.md',bad)
  git('add','src','other','dist','readme.md')
  const r=review(0,'--staged','src')
  assert.equal(r.findings[0].priority,'P3')
  assert.doesNotMatch(JSON.stringify(r),/private\.jpg/)
  assert.equal(review(1,'--staged','src','--strict').blocking,1)
  assert.equal(review(1,'--staged').files,2)
  guard(2,'--staged','missing')
  guard(2,'--staged','--state','unknown.json')
  write('src/view.html','a\0b')
  git('add','src')
  guard(2,'--staged')
})
test('Project pre-commit stops real commits, leaves installed files intact and proceeds after correction',t=>{
  const {write,read,git,run,guard,cwd}=project(t)
  assert.equal(existsSync(join(cwd,'.git/hooks/pre-commit')),false)
  guard(0,'--install-hook')
  const hook=read('.git/hooks/pre-commit')
  guard(2,'--install-hook')
  assert.equal(read('.git/hooks/pre-commit'),hook)
  write('app.css',bad)
  git('add','app.css')
  assert.match(run('git',['commit','-qm','blocked'],1),/parallax/)
  write('app.css','body{}')
  git('add','app.css')
  git('commit','-qm','corrected')
  assert.equal(git('log','-1','--format=%s'),'corrected')
})
test('Opt-in workflow uses read permissions and existing hooks and workflows are preserved',t=>{
  const {cwd,read,guard,git}=project(t)
  git('config','core.hooksPath','.hooks')
  guard(2,'--install-hook')
  assert.ok(!existsSync(join(cwd,'.hooks')))
  guard(0,'--github')
  const path='.github/workflows/gogh.yml',yaml=read(path)
  assert.match(yaml,/contents: read/)
  assert.match(yaml,/actions\/checkout@[0-9a-f]{40}/)
  assert.match(yaml,/BASE: \$\{\{ github.event.pull_request.base.sha \|\| github.event.before \}\}/)
  assert.match(yaml,/--base "\$BASE"/)
  assert.doesNotMatch(yaml,/pull_request_target|permissions: write/)
  guard(2,'--github')
  assert.equal(read(path),yaml)
})
