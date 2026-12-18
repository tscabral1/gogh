import test from 'node:test'
import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import { execFileSync, spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { requiredIndicators } from '../dist/.gogh/scripts/required.mjs'

const root = new URL('../',import.meta.url)
const read = file => readFileSync(new URL(file,root),'utf8').replaceAll('\r\n','\n')
const tool = fileURLToPath(new URL('dist/.gogh/scripts/context.mjs',root))
const run = (...args) => execFileSync(process.execPath,[tool,...args],{encoding:'utf8'})
const docs = readdirSync(new URL('references/',root)).filter(n=>n.endsWith('.md'))
const short = run('setup')
test('A single-question fallback matches the interview in both editions',()=>{
  const keys=['mode','palette','custom-palette','accent','accent-value','icons','profiles','areas','conflict']
  const keywords=['defaults','Neutral','Which color palette','brand color','visual reference','Lucide','base settings','pages or areas','precedence']
  const prompts=keys.map(key=>run('question',key).trim())
  for (const [i,q] of prompts.entries()){
    assert.ok(q.includes(keywords[i]),q)
    assert.equal(q.split('?').length,2)
    assert.ok(short.includes('“'+q+'”'))
    assert.ok(read('dist/GOGH.md').includes('“'+q+'”'))
  }
  const bad=spawnSync(process.execPath,[tool,'question','unknown'],{encoding:'utf8'})
  assert.notEqual(bad.status,0)
  assert.equal(bad.stdout,'')
})

test('Explicit references and known decisions do not trigger another approval',()=>{
  for (const text of [read('dist/GOGH.md'),read('dist/.gogh/SKILL.md')]){
    assert.match(text,/resume from supplied answers/)
    assert.match(text,/unknown setup history only if it affects the task/)
  }
  for (const text of [read('dist/GOGH.md'),read('dist/.gogh/references/visual-references.md')]){
    assert.match(text,/Only for an open-ended request, ask “Should I adopt/)
  }
})

test('Setup fits a short exchange and resolves read-only requests first',()=>{
  assert.ok(short.split(/\s+/).length < 950)
  assert.ok(short.indexOf('Skip setup') > 0)
  assert.ok(short.indexOf('Skip setup') < short.indexOf('Do you have an existing Gogh configuration'))
  assert.match(short,/A short “yes” applies only/)
  assert.match(short,/US English/)
  assert.doesNotMatch(short,/## Before delivery/)
  assert.match(run('implementation'),/## Before delivery/)
})
test('The interview preserves the decision order and scoped overrides',()=>{
  const labels=['Gogh’s defaults or customize','default Neutral color palette','accent or brand color','default icon library','base settings alone']
  for(const text of [short,read('dist/GOGH.md'),read('dist/.gogh/SKILL.md')]){
    const order=labels.map(label=>text.indexOf(label))
    assert.ok(order[0]>0 && order.every((n,i)=> !i || n>order[i-1]))
    assert.match(text,/only to the last clear yes\/no question/)
    assert.match(text,/accessibility safeguards before any exception/)
  }
})
test('Excerpt selection includes the requested section without unrelated controls',()=>{
  const section=run('controls:Labels by component','controls:Notched floating labels')
  assert.match(section,/Standalone search/)
  assert.match(section,/## Notched floating labels/)
  assert.doesNotMatch(section,/## Toolbar|## Search suggestions/)
  assert.match(run('tables:Applying filters'),/AND.*OR/)
  assert.match(run('controls:Selection component choice'),/### Multiple selection/)
  for (const key of ['../project/config','controls:Missing heading','tables:']) {
    const result=spawnSync(process.execPath,[tool,key],{encoding:'utf8'})
    assert.notEqual(result.status,0)
    assert.equal(result.stdout,'')
  }
})
test('All reference headings are unique, indexed, and consistent across editions',()=>{
  const portable=read('dist/GOGH.md')
  const index=run('--list')
  for(const file of docs){
    const id=file.slice(0,-3)
    const body=read('references/'+file)
    assert.equal(body,read('dist/.gogh/references/'+file))
    assert.ok(portable.includes('- '+id+' — '+body.split('\n')[0].slice(2)),file)
    const headings=[...body.matchAll(/^#{2,3} (.+)$/gm)].map(m=>m[1])
    assert.equal(headings.length,new Set(headings.map(h=>h.toLowerCase())).size,file)
    for (const h of headings) assert.ok(index.includes(id+':'+h),h)
    assert.doesNotMatch(body,/(\d,\d+rem\b|\b(?:opcional|senha|drawr|en-BR|degradous|spindle|sniffs|kelet[o]n|Centralised|Localised)\b)/i)
    assert.doesNotMatch(body,/^(?:#{1,3} .+)?\s*undefined$/m)
  }
})
test('Research templates and standalone tools keep English labels and valid local paths',()=>{
  for(const [name,source,key] of [['Icons','icons.template.html','icons'],['Palettes','palettes.html','neutrals']]){
    for(const file of [source,'Gogh-'+name+'.html'])assert.ok(read('research/'+file).includes('data-theme-key="gogh:research:'+key+'"'),file)
  }
  for(const file of ['semantic-colors.template.html','Gogh-Semantic-Colors.html']){
    const html=read('research/'+file)
    for(const label of ['Color proposal','Displayed themes'])assert.ok(html.includes('aria-label="'+label+'"'),file)
    assert.ok(html.includes("a.download='Gogh-'+data.proposal+'.json'"))
  }
  const command=read('research/fontpair.md').match(/node ([\w/-]+\.cjs)/)[1]
  assert.equal(command,'research/fontpair.cjs')
  assert.ok(read(command).length)
})
test('English labels and reviewed filenames stay consistent',()=>{
  assert.deepEqual(requiredIndicators([true,true,false]).markers,['','','(optional)'])
  assert.equal(requiredIndicators([true,false,false]).notice,'* indicates a required field.')
  for(const folder of ['assets','references','scripts','research','tests','dist']){
    for(const name of readdirSync(new URL(folder+'/',root),{recursive:true})){
      assert.match(name,/^[a-zA-Z0-9._/\\-]+$/)
      assert.doesNotMatch(name,/(?:graficos|paletas|icones|pesquisa|rotulos|referencias|espacamento|tipografia|densidade|botoes|tabelas|cores-semanticas)/i)
    }
  }
})

test('The two editions and the setup excerpt preserve the complete interview',()=>{
  const source=read('SKILL.md')
  assert.equal(source,read('dist/.gogh/SKILL.md'))
  const questions=text=>text.match(/“[^”\n]*\?”/g) || []
  const expected=questions(source)
  assert.equal(expected.length,16)
  const portable=read('dist/GOGH.md').split('## Reference index')[0]
  assert.match(portable,/resume from supplied answers and request only missing details needed now/)
  for(const text of [short,portable]){
    assert.deepEqual(questions(text),expected)
    assert.match(text,/Treat a new project as first-time setup unless prior Gogh settings/)
    assert.match(text,/Gogh settings export/)
    assert.match(text,/explicit user request, saved decision, selected profile, common default/)
    assert.match(text,/Wait for a clear answer/)
  }
  assert.match(run('implementation'),/data exports/)
})
