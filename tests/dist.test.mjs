import { test } from 'node:test'
import { contrast } from '../scripts/contrast.mjs'
import assert from 'node:assert/strict'
import { readdirSync, mkdtempSync, readFileSync, writeFileSync, mkdirSync, existsSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
const dist = fileURLToPath(new URL('../dist/',import.meta.url))
const read = path => readFileSync(path,'utf8')
test('the 12 semantic pairs installed coincide with option B and pass at 4.5:1.',t=>{
  const {path,install}=project(t)
  install()
  const root=path('.gogh/references/semantic-colors')
  const json=JSON.parse(read(root+'.json')),css=read(root+'.css')
  const row=read(join(dist,'../research/Gogh-Semantic-Colors.html')).split('\n').find(l=>l.startsWith("['B',"))
  const colors=row.match(/\b[0-9A-F]{6}\b/g)
  assert.equal(colors.length,24)
  for(const role of ['success','error','warning','info','neutral','destructive']){
    for(const theme of ['light','dark']){
      const token='status-'+role,key=theme+'-'+token
      for(const suffix of ['-foreground','']){
        const value='#'+colors.shift()
        assert.equal(json[key+suffix],value)
        assert.ok(css.includes('--'+key+suffix+': '+value+';'))
        assert.ok(css.includes('--'+token+suffix+': var(--'+key+suffix+');'))
      }
      assert.ok(contrast(json[key+'-foreground'],json[key]).meets4_5)
    }
  }
})
test('destructive button contrast in both themes and three states',()=>{
  const tokens=JSON.parse(read(join(dist,'.gogh/references/semantic-colors.json')))
  for(const theme of ['light','dark']){
    const key=theme+'-status-destructive'
    for(const suffix of ['','-hover','-active']){
      assert.ok(contrast(tokens[key+'-foreground'],tokens[key+suffix]).meets4_5)
    }
  }
})
test('positioning and intervals of the buttons in both versions',t=>{
  const {path,install}=project(t)
  install()
  const spacing=JSON.parse(read(path('.gogh/references/spacing.json')))
  for(const body of [read(join(dist,'GOGH.md')),read(path('.gogh/references/controls.md'))]){
    const rules=body.split('## Button placement and grouping')[1].split('## Disabled buttons')[0]
    assert.equal(rules.split('##')[0].split('| Spacing')[0].match(/^\| [^|]+ \| [^|]+ \| [^|]+ \|$/gm).length,7)
    assert.match(rules,/Cancel above Delete .*Cancel before Delete/)
    const gaps=[...rules.matchAll(/\| (\d+)px \| (space-\d+) \|/g)]
    assert.deepEqual(gaps.map(m=>Number(m[1])),[8,12,16,24])
    for(const [,px,token] of gaps) assert.equal(spacing[token],Number(px)/16+'rem')
  }
})
test('the 19 components maintain the label policy in both versions.',t=>{
  const {path,install}=project(t)
  install()
  for(const body of [read(join(dist,'GOGH.md')),read(path('.gogh/references/controls.md'))]){
    const section=body.split('## Labels by component')[1].split('## Notched floating labels')[0]
    const rows=[...section.matchAll(/^\| (.+?) \| (.+?) \|$/gm)].slice(1)
    assert.equal(rows.length,19)
    assert.equal(rows.filter(r=>r[2]==='Floating').length,11)
    assert.match(section,/Standalone search \| Placeholder and persistent accessible name/)
    assert.match(section,/Date and time \| Always raised with a visible mask/)
  }
})
test('installed selection components respect purpose, origin and limits',async t=>{
  const {path,install}=project(t)
  install()
  const {pathToFileURL}=await import('node:url')
  const {selectionControl:choose}=await import(pathToFileURL(path('.gogh/scripts/selection.mjs')).href)
  assert.equal(choose({purpose:'consent'}),'Checkbox')
  assert.equal(choose({purpose:'immediate-toggle'}),'Switch')
  for(const [purpose,small,medium,large] of [
    ['single','Radio Group','Select','Combobox with search'],
    ['multiple','Checkbox Group','Multiselect without search','Multiselect with Search']
  ]){
    for(const [count,expected] of [[1,null],[2,small],[3,small],[5,small],[6,medium],[10,medium],[11,large]]){
      assert.equal(choose({purpose,source:'static',count}),expected)
    }
    for(const source of ['remote','dynamic']){
      for(const count of [0,2,5,10,11])assert.equal(choose({purpose,source,count}),large)
    }
  }
})
test('Installed Neutral Matches Comparator A option',t=>{
  const {path,install}=project(t)
  install()
  const base=path('.gogh/references/')
  const scale=JSON.parse(read(join(base,'neutral.json')))
  const css=read(join(base,'neutral.css'))
  const demo=read(join(dist,'../research/palettes.html'))
  const colors=demo.match(/\['Neutral','[^']+','([^']+)'/)[1].toUpperCase().split(' ')
  const steps=[50,100,200,300,400,500,600,700,800,900,950]
  assert.equal(Object.keys(scale).length,steps.length)
  steps.forEach((step,i)=>{
    assert.equal(scale['neutral-'+step],'#'+colors[i])
    assert.ok(css.includes('--neutral-'+step+': #'+colors[i]+';'))
  })
})
test('90 installed mobile-first associations use the approved scale',t=>{
  const {path,install}=project(t)
  install()
  const base=path('.gogh/references/')
  const density=JSON.parse(read(join(base,'density.json')))
  const spacing=JSON.parse(read(join(base,'spacing.json')))
  const css=read(join(base,'density.css'))
  const roles=['icon-text','label-field','fields','buttons','title-description','card-padding','cards','groups','sections','inline-margin']
  const expected={
    mobile:{compact:[4,4,12,8,4,12,12,16,24,16],balanced:[8,8,16,8,8,16,16,24,40,16],spacious:[12,12,24,8,12,20,20,32,56,20]},
    tablet:{compact:[4,4,12,8,4,12,12,16,28,16],balanced:[8,8,16,8,8,20,20,28,48,24],spacious:[12,12,24,8,12,24,24,40,80,32]},
    desktop:{compact:[4,4,12,8,4,12,12,16,32,16],
    balanced:[8,8,16,8,8,24,24,32,64,32],
    spacious:[12,12,24,8,12,32,32,48,96,48]}
  }
  assert.equal(Object.keys(density).length,90)
  for (const [device,levels] of Object.entries(expected))
  for (const [level,values] of Object.entries(levels)) roles.forEach((role,i)=>{
    const key='gogh-'+device+'-'+level+'-'+role
    const token='space-'+values[i]/4
    assert.equal(density[key],'var(--'+token+')')
    assert.equal(spacing[token],values[i]/16+'rem')
    assert.ok(css.includes('--'+key+': '+density[key]+';'))
  })
})
test('approved spacing in rem, no extra steps, except 2px',t=>{
  const {path,install}=project(t)
  install()
  const json=JSON.parse(read(path('.gogh/references/spacing.json')))
  const css=read(path('.gogh/references/spacing.css'))
  const steps=[0,1,2,3,4,5,6,7,8,9,10,12,14,16,20,24,28,32]
  const expected=Object.fromEntries(steps.map(n=>['space-'+n,n/4+'rem']))
  expected['space-micro']='0.125rem'
  assert.deepEqual(json,expected)
  for (const [name,value] of Object.entries(expected)) assert.ok(css.includes('--'+name+': '+value+';'))
})
function project(t) {
  const dir = mkdtempSync(join(tmpdir(),'gogh-test-'))
  t.after(()=>rmSync(dir,{recursive:true,force:true}))
  return { path: name=>join(dir,name), install: (...args)=>execFileSync(process.execPath,[join(dist,'install.mjs'),dir,...args],{stdio:'pipe'}) }
}
test('Lucide is the default in both versions and admits explicit choice',t=>{
  const {path,install}=project(t)
  install()
  const portable=read(join(dist,'GOGH.md'))
  for(const body of [portable,read(path('.gogh/references/icons.md'))]){
    assert.match(body,/Lucide is Gogh’s default icon library/)
    assert.match(body,/Use a different library only when the user explicitly requests it/)
    const sizes = [...body.matchAll(/^\| [^|]+ \| (\d+)px \|$/gm)].map(m=>Number(m[1]))
    assert.ok(sizes.join(',').includes('14,16,16,16,20,20,24,32,40'))
    assert.ok(body.includes('stroke-width="2"') && body.includes('currentColor'))
  }
  for(const body of [portable,read(path('.gogh/SKILL.md'))]){
    assert.match(body,/Would you like to use Lucide, Gogh’s default icon library, or a different library/)
  }
})
test('shadcn/ui is the default in both distributions',t=>{
  const {path,install}=project(t)
  install()
  for(const body of [read(join(dist,'GOGH.md')),read(path('.gogh/SKILL.md'))]){
    assert.ok(body.includes('Default to Tailwind CSS and shadcn/ui'))
    assert.ok(body.includes('shadcn/ui with stable Base UI for new compatible projects'))
    assert.ok(body.includes('Preserve the existing component base unless the migration explicitly includes changing it.'))
    assert.ok(body.includes('mixing component bases, or adopting experimental releases'))
    assert.ok(body.includes('Use an alternative only when explicitly requested'))
    assert.ok(body.includes('switching an incompatible stack'))
  }
})
test('both versions prioritize local components and require scoped approval',t=>{
  const {path,install}=project(t)
  install()
  for(const body of [read(join(dist,'GOGH.md')),read(path('.gogh/references/preferences.md'))]){
    const steps=['Reuse a project component','Use an official shadcn/ui component','Combine official components','wait for explicit permission for this source','only with explicit authorization for such development']
    let pos=-1
    for(const step of steps){
      pos=body.indexOf(step,pos+1)
      assert.notEqual(pos,-1,step)
    }
    assert.ok(body.includes('check licenses, dependencies and compatibility'))
  }
})
test('six button variants preserve the distinction between secondary and complementary',t=>{
  const {path,install}=project(t)
  install()
  for(const body of [read(join(dist,'GOGH.md')),read(path('.gogh/references/controls.md'))]){
    const section=body.split('## Button hierarchy and variants')[1].split('## Visual dimensions')[0]
    assert.deepEqual([...section.matchAll(/^\| `(\w+)` \|/gm)].map(m=>m[1]),['default','outline','secondary','ghost','destructive','link'])
    assert.match(section,/`outline` .*Secondary action/)
    assert.match(section,/`secondary` .*Supporting action/)
  }
})
test('Portable guides preserve every source rule or its reviewed portable wording',()=>{
  const body=read(join(dist,'GOGH.md')).replaceAll('\r\n','\n')
  assert.doesNotMatch(body,/\.gogh\/|(?:scripts|references|assets|project)\/|\.(?:md|css|mjs|json)\b|modular edition/i)
  const source=path=>read(join(dist,'..','scripts',path)).replaceAll('\r\n','\n')
  const edits=JSON.parse(source('portable-edits.json'))
  const refs=join(dist,'.gogh','references')
  const guides=readdirSync(refs).filter(n=>n.endsWith('.md'))
  const sections=body.split(/(?=^# )/m)
  assert.equal(sections.length,guides.length+1)
  for(const id of Object.keys(edits)) assert.ok(guides.includes(id+'.md'),id)
  for(const file of guides){
    const original=read(join(refs,file)).replaceAll('\r\n','\n').trim()
    const id=file.slice(0,-3)
    const section=sections.filter(s=>s.startsWith(original.split('\n')[0]+'\n'))
    assert.equal(section.length,1,id)
    const actual=section[0].trim()
    const plain=s=>s.replace(/\[([^\]]+)\]\([^)]+\)/g,'$1')
    const expected=id==='tokens' ? original.split('## Modular resources')[0]+'Verify definitions, role, scope, and actual values. Report untested areas.' : original
    const headings=s=>s.match(/^#{1,4} .+$/gm)||[]
    const rows=s=>s.match(/^\|.*$/gm)||[]
    const questions=s=>s.match(/“[^”\n]*\?”/g)||[]
    assert.deepEqual(headings(actual),headings(plain(expected)),id)
    assert.deepEqual(rows(actual),rows(plain(expected)),id)
    assert.deepEqual(questions(actual),questions(plain(expected)),id)
    if(id==='review'){
      assert.equal(actual,source('portable-review.md').trim())
      const limits=s=>new Set(s.match(/\b\d+(?:[.:/]\d+)*(?:%|px|ms|rem)?/g))
      for(const limit of limits(original)) assert.ok(limits(actual).has(limit),limit)
      continue
    }
    const rules=new Map(Object.entries(edits[id]||{}))
    const result=expected.split('\n').map(line=>rules.get(line)??line).join('\n')
    assert.equal(actual,plain(result).trim(),id)
  }
})
test('manual does not create instructions and refuse to overwrite changes',t=>{
  const {path,install}=project(t)
  install()
  assert.ok(!existsSync(path('AGENTS.md')))
  writeFileSync(path('.gogh/SKILL.md'),'local')
  assert.throws(()=>install('codex'))
  assert.equal(read(path('.gogh/SKILL.md')),'local')
  assert.ok(!existsSync(path('AGENTS.md')))
})
test('resettlement keeps instructions and decisions',t=>{
  const {path,install}=project(t)
  for (const name of ['AGENTS.md','CLAUDE.md','GEMINI.md']) writeFileSync(path(name),'existing')
  install('codex','claude','gemini')
  mkdirSync(path('.gogh/project'))
  writeFileSync(path('.gogh/project/config.md'),'decisions')
  install('codex','claude','gemini')
  for (const name of ['AGENTS.md','CLAUDE.md','GEMINI.md']) {
    const body = read(path(name))
    assert.ok(body.startsWith('existing'))
    assert.equal(body.split('gogh:local').length,2)
  }
  assert.equal(read(path('.gogh/project/config.md')),'decisions')
})
test('respect Codex override and shared instructions',t=>{
  const {path,install}=project(t)
  writeFileSync(path('AGENTS.override.md'),'rule')
  writeFileSync(path('AGENTS.md'),'base')
  install('codex','claude')
  assert.match(read(path('AGENTS.override.md')),/gogh:local/)
  assert.match(read(path('AGENTS.md')),/gogh:local/)
  assert.ok(!existsSync(path('CLAUDE.md')))
})

test('contextual obligation covers five scenarios and changes in majority',async t=>{
  const {path,install}=project(t)
  install()
  const {pathToFileURL}=await import('node:url')
  const {requiredIndicators}=await import(pathToFileURL(path('.gogh/scripts/required.mjs')).href)
  const fields=[true,true,true,true]
  const opt='(optional)'
  for(const [i,markers,notice] of [
    [0,['','','',''],''],
    [1,[opt,'','',''],''],
    [2,[opt,opt,'',''],''],
    [3,['','','','*'],'* indicates a required field.'],
    [4,['','','',''],'All fields are optional.']
  ]){
    if(i)fields[i-1]=false
    assert.deepEqual(requiredIndicators(fields),{notice,markers})
  }
  assert.deepEqual(requiredIndicators([]),{notice:'',markers:[]})
  assert.throws(()=>requiredIndicators([undefined]),TypeError)
})

test('installed counter applies context, exact limits and correction',async t=>{
 const {path,install}=project(t)
 install()
 const {pathToFileURL}=await import('node:url')
 const {counter}=await import(pathToFileURL(path('.gogh/scripts/counter.mjs')).href)
 const count=(used,extra={})=>counter({used,limit:150,kind:'technical',mandatory:true,...extra})
 for(const [n,visible,tone,blocked] of [[119,false,'helper',false],[120,true,'helper',false],[134,true,'helper',false],[135,true,'warning',false],[150,true,'warning',false],[151,true,'error',true],[119,false,'helper',false]]){
   const c=count(n)
   assert.deepEqual([c.visible,c.tone,c.blocked],[visible,tone,blocked])
 }
 for(const field of ['comment','description','bio'])assert.equal(count(0,{field}).visible,true)
 assert.equal(count(0,{kind:'editorial'}).visible,true)
 assert.equal(count(151,{mandatory:false}).blocked,false)
 assert.equal(count(151,{field:'password'}).visible,false)
 assert.equal(count(151,{masked:true}).visible,false)
 assert.equal(count(151,{limit:null}).visible,false)
 assert.equal(count(120).text,'120 / 150')
 assert.equal(count(8,{limit:11}).visible,false)
})

test('Select respects the limits, targets, distance and space available',async t=>{
  const {path,install}=project(t)
  install()
  const {pathToFileURL}=await import('node:url')
  const {selectLayout}=await import(pathToFileURL(path('.gogh/scripts/selection.mjs')).href)
  const options={above:650,below:650,heights:Array(10).fill(40)}
  for(const [width,limit] of [[320,6],[767,6],[768,8],[1023,8],[1024,10]]){
    const result=selectLayout({...options,width})
    assert.deepEqual(result,{side:'bottom',offset:4,maxHeight:limit*48+10,limit,scroll:limit<10})
  }
  assert.equal(selectLayout({...options,width:1200,touch:false}).maxHeight,450)
  assert.equal(selectLayout({...options,width:768,below:100}).side,'top')
  assert.equal(selectLayout({...options,width:768,above:120,below:180}).maxHeight,176)
})

test('Select separates navigation, cancellation and confirmation',async t=>{
  const {path,install}=project(t)
  install()
  const {pathToFileURL}=await import('node:url')
  const {selectStep}=await import(pathToFileURL(path('.gogh/scripts/selection.mjs')).href)
  const items=['Blue','Green','Pink','Purple','Black','White'].map((label,i)=>({label,disabled:i===1}))
  let state={open:false,selected:-1,active:-1}
  const press=(key,prefix)=>state=selectStep(state,key,items,prefix)
  assert.deepEqual(press('Enter'),{open:true,selected:-1,active:-1})
  press('ArrowDown')
  assert.equal(press('ArrowDown').active,2)
  assert.equal(press(' ').selected,2)
  press('Enter')
  assert.equal(press('r','pur').active,3)
  assert.equal(press('Escape').selected,2)
  press(' ')
  assert.equal(press('ArrowUp').active,0)
  assert.equal(press('Enter').selected,0)
})

test('multiselect respects limits, real space and abstract digits change',async t=>{
  const {path,install}=project(t)
  install()
  const {pathToFileURL}=await import('node:url')
  const {chipLayout}=await import(pathToFileURL(path('.gogh/scripts/selection.mjs')).href)
  const layout=(width,available,n=5)=>chipLayout({width,available,widths:Array(n).fill(60),measureSummary:s=>s.length*8})
  for(const [w,v] of [[320,1],[767,1],[768,2],[1023,2],[1024,3]]){
    assert.deepEqual(layout(w,400),{visible:v,hidden:5-v,summary:'+'+(5-v),fits:true})
  }
  assert.equal(layout(1024,144,11).summary,'+9')
  assert.equal(layout(1024,144,12).summary,'+11')
  assert.equal(layout(1024,152,12).summary,'+10')
  assert.equal(layout(320,60,1).summary,'')
  assert.equal(layout(320,60,0).summary,'')
  assert.equal(layout(320,45).summary,'+5')
  assert.equal(layout(320,10).fits,false)
  assert.ok(read(path('.gogh/references/chips.css')).includes('block-size: 24px'))
})

test('Brazilian dates installed maintain values and validate limits and intervals',async t=>{
  const {path,install}=project(t)
  install()
  const {pathToFileURL}=await import('node:url')
  const {validateBR,maskBR,rangeBR}=await import(pathToFileURL(path('.gogh/scripts/dates.mjs')).href)
  assert.equal(maskBR('29022000'),'29/02/2000')
  assert.equal(maskBR('31042024'),'31/04/2024')
  for(const bad of ['29/02/1900','29022023','31/04/2024','00/01/2020','01/13/2020','01/01/0000','11/11/20245'])
    assert.equal(validateBR(bad).error,'invalid')
  const limits={min:'29/02/2000',max:'01/03/2000'}
  assert.equal(validateBR('29022000',limits).value,'2000-02-29')
  assert.equal(validateBR('01/03/2000',limits).value,'2000-03-01')
  assert.equal(validateBR('28022000',limits).error,'min')
  assert.equal(validateBR('02032000',limits).error,'max')
  assert.equal(validateBR('',{required:false}).value,null)
  assert.equal(validateBR('').error,'required')
  assert.equal(rangeBR('01032000','29022000',limits).error,'order')
  assert.equal(rangeBR('29022000','01032000',limits).error,undefined)
  assert.throws(()=>validateBR('01032000',{max:'31022000'}),RangeError)
})

test('calendar preserves targets and exchange grid by manual input',async t=>{
  const {path,install}=project(t)
  install()
  const {pathToFileURL}=await import('node:url')
  const {calendarLayout:layout}=await import(pathToFileURL(path('.gogh/scripts/dates.mjs')).href)
  for(const available of [320,335,336,344,360,390]){
    const x=layout({width:available,available})
    assert.equal(x.manual,available<336)
    if(!x.manual)assert.ok(x.required<=available&&x.required>=336)
  }
  assert.equal(layout({width:344,available:344}).padding,4)
  assert.equal(layout({width:360,available:360}).padding,12)
  assert.equal(layout({width:768,available:368,range:true}).months,1)
  assert.equal(layout({width:1024,available:720,range:true,gap:16}).months,2)
  assert.equal(layout({width:1024,available:687,range:true,gap:16}).months,1)
  assert.equal(layout({width:1024,available:720}).months,1)
  assert.equal(layout({width:1024,available:308,touch:false}).target,44)
})
test('simple selection closes and intervals change only after confirmation',async t=>{
  const {path,install}=project(t)
  install()
  const {pathToFileURL}=await import('node:url')
  const {calendarSession}=await import(pathToFileURL(path('.gogh/scripts/dates.mjs')).href)
  const a='2026-12-10',b='2026-12-20',c='2026-12-22',allowed=d=>[a,b,c].includes(d)
  const pick=calendarSession([],{allowed})
  assert.equal(pick('pick','2026-12-01').closed,false)
  assert.deepEqual(pick('pick',a),{closed:true,value:[a]})
  for(const action of ['cancel','Escape','confirm']){
    const step=calendarSession([a,b],{range:true,allowed})
    step('pick',b)
    assert.equal(step('confirm').closed,false)
    assert.deepEqual(step('pick',c).value,[a,b])
    assert.deepEqual(step(action),{closed:true,value:action==='confirm'?[b,c]:[a,b]})
  }
  const step=calendarSession([],{range:true,allowed})
  step('pick',b);step('pick',a)
  assert.equal(step('confirm').closed,false)
})

test('installed times distinguish visual step, availability and duration',async t=>{
  const {path,install}=project(t)
  install()
  const {pathToFileURL}=await import('node:url')
  const {pickerMinutes,validateTime,maskClock,timeSession}=await import(pathToFileURL(path('.gogh/scripts/times.mjs')).href)
  assert.deepEqual(pickerMinutes,['00','05','10','15','20','25','30','35','40','45','50','55'])
  for(const value of ['00:00','09:07','23:59'])assert.equal(validateTime(value).value,value)
  for(const bad of ['','12:','24:00','12:60','9:999','12:34:00','-1:15','09:7'])assert.equal(validateTime(bad).error,'invalid')
  assert.equal(maskClock('0907'),'09:07')
  assert.equal(validateTime('23:59:59',{seconds:true}).value,'23:59:59')
  assert.equal(validateTime('23:59:60',{seconds:true}).error,'invalid')
  assert.equal(validateTime('27:30',{duration:true}).value,'27:30')
  assert.equal(validateTime('100:60',{duration:true}).error,'invalid')
  assert.equal(validateTime('09:07',{allowed:v=>v==='09:30'}).error,'unavailable')
  const previous={date:'2026-12-14',start:'09:07',end:'11:22'}
  for(const action of ['cancel','Escape','confirm']){
    const step=timeSession(previous,({start,end})=>start<end)
    step('edit',{start:'12:00'})
    assert.equal(step('confirm').closed,false)
    step('edit',{start:'09:30',date:'2026-12-15'})
    assert.deepEqual(step(action),{closed:true,value:action==='confirm'?{date:'2026-12-15',start:'09:30',end:'11:22'}:previous})
  }
})

test('upload installed distinguishes unknown limits and real measurement',async t=>{
  const {path,install}=project(t)
  install()
  const {pathToFileURL}=await import('node:url')
  const {pendingUploadRules,uploadProgress}=await import(pathToFileURL(path('.gogh/scripts/upload.mjs')).href)
  assert.deepEqual(pendingUploadRules(),['formats','maxBytes','maxFiles'])
  assert.deepEqual(pendingUploadRules({formats:['.csv'],maxFiles:1}),['maxBytes'])
  assert.deepEqual(pendingUploadRules({formats:null,maxBytes:null,maxFiles:null}),[])
  for(const measurement of [{},{loaded:2},{loaded:1,total:0},{loaded:8,total:2},{loaded:1,total:2,lengthComputable:false}]){
    assert.deepEqual(uploadProgress(measurement),{kind:'indeterminate'})
  }
  assert.equal(uploadProgress({loaded:0,total:500}).percent,0)
  assert.equal(uploadProgress({loaded:999,total:1000}).percent,99)
  assert.deepEqual(uploadProgress({loaded:100,total:100}),{kind:'progress',value:100,max:100,percent:100})
})

test('installed avatar preserves photo priority, initials and icon',async t=>{
  const {path,install}=project(t)
  install()
  const {pathToFileURL}=await import('node:url')
  const {avatarContent}=await import(pathToFileURL(path('.gogh/scripts/avatar.mjs')).href)
  const user={photo:'photo.jpg',name:'  Álex James Smith  '}
  assert.deepEqual(avatarContent(user),{kind:'photo',src:user.photo})
  assert.deepEqual(avatarContent({...user,failed:true}),{kind:'initials',text:'ÁS'})
  assert.deepEqual(avatarContent({name:'Évelyn'}),{kind:'initials',text:'É'})
  assert.deepEqual(avatarContent({name:'   '}),{kind:'icon',icon:'User'})
  assert.deepEqual(avatarContent({photo:'missing.jpg',failed:true}),{kind:'icon',icon:'User'})
  assert.equal(avatarContent({name:'  e\u0301velyn  jane  smith  '}).text,'ÉS')
  assert.equal(avatarContent({name:'李 明'}).text,'李明')
  assert.equal(avatarContent({name:'ipek öz',locale:'tr'}).text,'İÖ')
  assert.equal(avatarContent({name:'ßeta alpha'}).text,'ẞA')
  const sizes=JSON.parse(read(path('.gogh/references/avatars.json')))
  assert.equal(Object.keys(sizes).filter(k=>/^gogh-(mobile|tablet|desktop)-avatar-/.test(k)).length,21)
  assert.equal(Object.keys(sizes).length,45)
})

test('groups of avatars preserve order, limits and real surplus', async t=>{
  const {path,install}=project(t)
  install()
  const {pathToFileURL}=await import('node:url')
  const {avatarGroup}=await import(pathToFileURL(path('.gogh/scripts/avatar.mjs')).href)
  const people=Object.freeze(['Z','B','C','D','F','A'])
  for(const [width,limit] of [[320,3],[767,3],[768,4],[1023,4],[1024,5],[1440,5]]){
    assert.deepEqual(avatarGroup(people,width),{visible:people.slice(0,limit),hidden:6-limit,summary:'+'+(6-limit)})
    assert.equal(avatarGroup(people.slice(0,limit),width).summary,'')
  }
  assert.equal(avatarGroup(people,320,20).summary,'+17')
  assert.equal(avatarGroup(people,320,null).summary,'')
  assert.equal(avatarGroup([],320).summary,'')
  assert.throws(()=>avatarGroup(people,320,2),RangeError)
})

test('installed presence requires authorization, real data and context allowed',async t=>{
  const {path,install}=project(t)
  install()
  const {pathToFileURL}=await import('node:url')
  const {avatarPresence}=await import(pathToFileURL(path('.gogh/scripts/avatar.mjs')).href)
  const params={enabled:true,permitted:true,status:'online'}
  for(const [status,label] of Object.entries({online:'Online',offline:'Offline',busy:'Busy',away:'Away'})){
    assert.deepEqual(avatarPresence({...params,status}),{status,label})
  }
  for(const patch of [{enabled:false},{permitted:undefined},{permitted:false,showInStack:true},{overlapping:true},{status:'unknown'},{status:null},{status:undefined}]){
    assert.equal(avatarPresence({...params,...patch}),null)
  }
})

test('the 6px padding is in the small badge and off the general scale',t=>{
  const {path,install}=project(t)
  install()
  const base=path('.gogh/references/')
  const css=read(join(base,'badges.css'))
  assert.match(css,/\[data-gogh-badge\]\[data-size="sm"\]\s*\{[^}]*--badge-small-padding: \.375rem;/)
  assert.equal((css.match(/\.375rem/g)||[]).length,1)
  const spacing=JSON.parse(read(join(base,'spacing.json')))
  assert.ok(!Object.values(spacing).some(value=>parseFloat(value)===0.375))
})

test('installed meters preserve the total, distinguish the absence of novelty and data',async t=>{
  const {path,install}=project(t)
  install()
  const {pathToFileURL}=await import('node:url')
  const {badgeCount}=await import(pathToFileURL(path('.gogh/scripts/badge-count.mjs')).href)
  const news={confirmedNews:true,needsDot:true}
  for(const total of [0,-1,NaN,0.5])assert.equal(badgeCount(total,news),null)
  for(const flags of [{},{needsDot:true},{confirmedNews:true}])assert.equal(badgeCount(null,flags),null)
  assert.deepEqual(badgeCount(undefined,news),{shape:'dot',text:'',total:null})
  for(const total of [1,9,10,99,100,143])assert.deepEqual(badgeCount(total),{
    shape:total<10?'circle':'pill',text:total>99?'99+':String(total),total
  })
})

test('Installer and modular folder ship exactly the reviewed helpers',t=>{
  const {path,install}=project(t)
  install()
  const readDir = dir => readdirSync(dir).sort()
  const helpers = readDir(join(dist,'.gogh','scripts'))
  const review = read(join(dist,'..','research','distribution-review.md')).split('## Included in the modular edition')[1]
  const expected = [...review.matchAll(/^\| ([a-z-]+\.m?js) \|/gm)].map(m=>m[1]).sort()
  assert.equal(expected.length,47)
  assert.deepEqual(helpers,expected)
  assert.deepEqual(readDir(path('.gogh/scripts')),expected)
  const refs = readDir(path('.gogh/references')).filter(f=>f.endsWith('.md'))
  const installed = refs.map(f=>read(path('.gogh/references/'+f))).join('\n')
  for (const [,file] of installed.matchAll(/scripts\/([a-z-]+\.m?js)\b/g)) assert.ok(helpers.includes(file),file)
  for (const text of [installed,read(join(dist,'GOGH.md'))]) {
    assert.doesNotMatch(text,/(?:chart-choice|table-style)\.mjs/)
    assert.match(text,/For six or more, use bars/)
    assert.match(text,/If there are no categories, show the empty state/)
    assert.match(text,/more than five series, offer a series selector/)
    assert.match(text,/Inside a card, dialog or drawer \| Minimalist/)
    assert.match(text,/Standalone dashboard table \| Contained/)
    assert.match(text,/If the context is not covered, ask which style to apply/)
  }
})

test('Every installed reference is reviewed, reachable, and usable in its intended format', t=>{
  const {path,install}=project(t)
  install()
  const base=path('.gogh/references')
  const files=readdirSync(base).sort()
  const report=read(join(dist,'..','research','reference-distribution-review.md'))
  const reviewed=[...report.matchAll(/^\| ([\w.-]+\.[\w.]+) \|/gm)].map(m=>m[1]).sort()
  assert.deepEqual(files,reviewed)
  assert.deepEqual(files,readdirSync(join(dist,'.gogh/references')).sort())
  const entry=read(path('.gogh/SKILL.md'))
  const guides=files.filter(f=>f.endsWith('.md'))
  const styles=files.filter(f=>/\.css(?:\.template)?$/.test(f))
  const groups=files.filter(f=>f.endsWith('.json'))
  const contents=f=>read(join(base,f))
  const docs=guides.map(contents).join('\n')
  for(const guide of guides) assert.ok(entry.includes('(references/'+guide+')'),guide)
  for(const style of styles) assert.ok(docs.includes(style),style)
  assert.equal(new Set(styles.map(contents)).size,styles.length)
  const names=new Set()
  for (const group of groups) {
    const tokens=JSON.parse(contents(group))
    const css=contents(group.replace(/\.json$/,'.css'))
    const baseline=css.match(/:root\s*\{([^}]*)\}/)?.[1]
    assert.ok(baseline,group)
    for (const [key,value] of Object.entries(tokens)) {
      assert.ok(!names.has(key),'Duplicate token: '+key)
      names.add(key)
      assert.ok(baseline.includes('--'+key+': '+value+';'),group+' / '+key)
    }
  }
  assert.deepEqual([guides.length,styles.length,groups.length,names.size],[32,33,16,454])
  const allStyles=styles.map(contents).join('\n')
  const declared=new Set([...allStyles.matchAll(/(--[\w-]+)\s*:/g)].map(m=>m[1]))
  for(const [,key] of allStyles.matchAll(/var\((--[\w-]+)\)/g)) {
    assert.ok(declared.has(key)||contents('tokens.md').includes(key),'Undocumented input: '+key)
  }
})

test('A local install preserves both variable font faces and the original license',t=>{
  const {path,install}=project(t)
  install()
  const dir=path('.gogh/assets/fonts')
  const files=['LICENSE']
  for(const style of ['normal','italic']){
    const name='plus-jakarta-sans-latin-wght-'+style+'.woff2'
    files.push(style+'.css',name)
    const css=read(join(dir,style+'.css'))
    assert.ok(css.includes('font-style: '+style+';'))
    assert.ok(css.includes('font-weight: 400 700;'))
    assert.ok(css.includes('url("./'+name+'")'))
    const bytes=readFileSync(join(dir,name))
    assert.equal(bytes.subarray(0,4).toString(),'wOF2')
    assert.deepEqual(bytes,readFileSync(join(dist,'..','assets','fonts',name)))
  }
  assert.deepEqual(readdirSync(dir).sort(),files.sort())
  assert.equal(read(join(dir,'LICENSE')),read(join(dist,'..','assets','fonts','LICENSE')))
  assert.match(read(join(dir,'LICENSE')),/SIL OPEN FONT LICENSE Version 1.1/)
})

test('The installer copies the exact release tree and restores missing files only',t=>{
  const {path,install}=project(t)
  install()
  const tree=(dir,base='')=>readdirSync(join(dir,base),{withFileTypes:true}).flatMap(entry=>{
    const name=join(base,entry.name)
    return entry.isDirectory()?tree(dir,name):[name]
  }).sort()
  const source=join(dist,'.gogh')
  const files=tree(source)
  assert.equal(read(path('.gogh/references/chart-editorial.css')),read(join(source,'references/chart-editorial.css')))
  assert.deepEqual(tree(path('.gogh')),files)
  for(const f of files) assert.deepEqual(readFileSync(path(join('.gogh',f))),readFileSync(join(source,f)))
  assert.match(install().toString(),/Files added: 0/)
  rmSync(path('.gogh/assets/fonts/italic.css'))
  assert.match(install().toString(),/Files added: 1/)
  assert.equal(read(path('.gogh/assets/fonts/italic.css')),read(join(source,'assets/fonts/italic.css')))
})
test('Late conflicts leave earlier files and agent instructions untouched',t=>{
  const {path,install}=project(t)
  mkdirSync(path('.gogh/assets/fonts'),{recursive:true})
  writeFileSync(path('.gogh/assets/fonts/italic.css'),'local changes')
  assert.throws(()=>install('codex'),/Different local file/)
  assert.deepEqual(readdirSync(path('.gogh')),['assets'])
  assert.equal(read(path('.gogh/assets/fonts/italic.css')),'local changes')
  assert.ok(!existsSync(path('AGENTS.md')))
})
test('Installer rejects non-directory parents and invalid agent settings before writing',t=>{
  const {path,install}=project(t)
  assert.throws(()=>install('invalid'),/Usage/)
  writeFileSync(path('GEMINI.md'),'invalid\0text')
  assert.throws(()=>install('codex','gemini'),/encoding/)
  assert.ok(!existsSync(path('.gogh')))
  mkdirSync(path('.gogh'))
  writeFileSync(path('.gogh/assets'),'local')
  assert.throws(()=>install('codex'),/Unsafe or linked path/)
  assert.ok(!existsSync(path('AGENTS.md')))
  assert.deepEqual(readdirSync(path('.gogh')),['assets'])
})
test('Repeated agent flags and a shared instruction path add only one marker',t=>{
  const {path,install}=project(t)
  install('claude','codex','codex','claude')
  assert.equal(read(path('AGENTS.md')).split('gogh:local').length,2)
  assert.ok(!existsSync(path('CLAUDE.md')))
  mkdirSync(path('.claude'))
  writeFileSync(path('.claude/CLAUDE.md'),'Existing project guidance')
  install('claude')
  assert.match(read(path('.claude/CLAUDE.md')),/^Existing project guidance[\s\S]*gogh:local/)
})
