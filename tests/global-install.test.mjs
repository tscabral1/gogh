import {test} from 'node:test'
import assert from 'node:assert/strict'
import {execFileSync} from 'node:child_process'
import {mkdtempSync,existsSync,mkdirSync,readFileSync,writeFileSync,rmSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join,resolve} from 'node:path'

test('User installs are explicit, repeatable and separate from project answers',t=>{
  const home=mkdtempSync(join(tmpdir(),'gogh user '))
  t.after(()=>rmSync(home,{recursive:true,force:true}))
  const env={...process.env,USERPROFILE:home,HOME:home}
  const run=(cwd,...args)=>execFileSync(process.execPath,args,{cwd,env,encoding:'utf8',stdio:'pipe'})
  assert.equal(run(home,'-p','require("node:os").homedir()').trim(),home)
  const install=(...args)=>run(home,resolve('dist/install.mjs'),'--global',...args)
  assert.throws(()=>install('invalid'))
  assert.throws(()=>install('codex','claude'))
  for(const [agent,location] of Object.entries({codex:'.agents',claude:'.claude',gemini:'.gemini'})){
    const root=join(home,location,'skills','gogh')
    install(agent)
    assert.match(install(agent),/Files added: 0/)
    const skill=join(root,'SKILL.md')
    assert.match(readFileSync(skill,'utf8'),/user-wide installation/)
    const project=join(home,'site '+agent)
    mkdirSync(project)
    run(project,join(root,'scripts/gogh.mjs'),'answer','mode','defaults')
    assert.ok(existsSync(join(project,'.gogh/project/decisions.json')))
    assert.ok(!existsSync(join(root,'project')))
    assert.ok(!existsSync(join(home,'.gogh')))
    writeFileSync(skill,'custom')
    assert.throws(()=>install(agent))
    assert.equal(readFileSync(skill,'utf8'),'custom')
  }
})
