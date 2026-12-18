import {readFileSync,writeFileSync,mkdirSync,existsSync,lstatSync} from 'node:fs'
import {join,relative} from 'node:path'
import {createHash} from 'node:crypto'
import {audit,compile,ruleIndex} from './engine.mjs'
import {uxReview} from './ux.mjs'
import {inspectPerformance,assetType} from './performance.mjs'
import {industries,tokenFormats,benchCases,benchGroup,benchmark} from './studio.mjs'
const json=x=>JSON.stringify(x,null,2)
const hash=x=>createHash('sha256').update(x).digest('hex')
const save=(path,data)=>writeFileSync(path,typeof data==='string'||Buffer.isBuffer(data)?data:json(data),{flag:'wx'})
const topics={
  critique:['.*','Start with barriers and lost actions. Give evidence, impact and a retest.'],
  polish:['spacing|radius|font|color|density|palette|shadow|motion|caps|gradient|pill|token','Compare the affected component in both themes and at phone width.'],
  simplify:['gradient|shadow|bounce|pill|parallax|hover|caps|copy-|duplicate','Remove only confirmed decoration or duplication. Preserve information and navigation.'],
  harden:['ux-|focus|alt|zoom|contrast|overflow|label|i18n|touch|keyboard|target|link|tabindex','Retest errors, cancellation, RTL and long input.'],
  normalize:['token|family|font|density|spacing|color|palette|radius|icon|chart','Compare each declaration with its approved role and scope.'],
  clarify:['copy-|label|heading|ux-|link','Use product terminology. Keep claims and actions verifiable.'],
  adapt:['size|width|zoom|touch|density|spacing|target|i18n|overflow','Start at 320px. Verify mobile equivalents for desktop actions.'],
  optimize:['perf-|size|animated|motion|hover','Measure the production preview before changing resources.'],
  align:['spacing|density|radius|width|padding|gap','Verify shared baselines and gutters in the rendered page.'],
  verify:['.*','Resolve blockers, review matches and test the running product.']
}
import {projectCommands,projectTool,registry,evidence} from './project-tools.mjs'
export const extraCommands=[...projectCommands,...Object.keys(topics),'visual','stress','inspect','approve','export','benchmark','industry','rules','locales','stack','hook','hooks']
function stack(files,local){
  const read=name=>existsSync(local(name))?JSON.parse(readFileSync(local(name),'utf8')):{}
  const config=read('components.json'),pkg=read('package.json'),deps={...pkg.devDependencies,...pkg.dependencies}
  const runner=({pnpm:'pnpm dlx',bun:'bunx --bun',yarn:'yarn dlx',npm:'npx'})[pkg.packageManager?.split('@')[0]]||'npx'
  const names=new Map(),checks=[]
  for(const {path,text} of files){
    if(!/(?:^|\/)(?:ui|components)\//.test(path))continue
    const name=path.split('/').pop().replace(/\.[^.]+$/,'')
    if(!names.has(name))names.set(name,[])
    names.get(name).push(path)
    if(/\b(?:bg|text|border)-\[(?:#|rgb)|\b(?:bg|text)-(?:blue|indigo|purple|slate)-\d/.test(text))checks.push({path,rule:'check-hardcoded-color'})
  }
  return {config:{style:config.style,base:config.tailwind?.baseColor,css:config.tailwind?.css,variables:config.tailwind?.cssVariables,ui:config.aliases?.ui},
    dependencies:Object.fromEntries(Object.entries(deps).filter(([k])=>/tailwind|radix|lucide|shadcn|base-ui|chart|react|vue|svelte/.test(k)).map(([k,v])=>[k,/^[~^<>=\d.* +-]+$/.test(v)?v:'custom'])),
    components:[...names].map(([name,paths])=>({name,paths,duplicate:paths.length>1,preview:/^[a-z][a-z0-9-]*$/.test(name)?['--dry-run','--diff'].map(flag=>runner+' shadcn@latest add '+name+' '+flag):[]})),checks,
    note:'Review local changes and upstream previews before merging. No package runner was invoked.'}
}
function refinement(command,files,state){
  const [pattern,next]=topics[command]
  const base=audit(files,state)
  const matches=base.findings.filter(f=>!f.accepted)
  const rows=matches.filter(f=>['P0','P1'].includes(f.priority)||(command==='clarify'?f.content||/label|heading|ux-|link/.test(f.rule):new RegExp(pattern).test(f.rule)))
  const category=f=>f.accessibility?'accessibility':f.content?'copy':f.rule.startsWith('ux-')?'usability':/^(perf-|size$)/.test(f.rule)?'delivery':'design'
  const parts={}
  for(const group of ['design','accessibility','copy','usability','delivery']){
    const set=matches.filter(f=>category(f)===group)
    parts[group]={open:set.length,deduction:set.reduce((a,f)=>a+({P0:40,P1:20,P2:5,P3:1}[f.priority]),0)}
  }
  return {command,scope:base.scope,policy:base.policy,files:files.length,parts,evidence:evidence(base),staticScore:base.structure.some(x=>x.checked)||matches.length?Math.max(0,100-Object.values(parts).reduce((n,p)=>n+p.deduction,0)):null,
    blockers:base.counts.P0+base.counts.P1,unmatchedApprovals:base.unmatched.length,
    findings:rows.map(({path,line,column,priority,rule,fix})=>({path,line,column,priority,rule,fix})),
    next,notes:base.notes,limits:base.limits}
}
function writeHooks(dir){
  const hook=event=>({hooks:[{type:'command',command:'node .gogh/scripts/gogh.mjs hook '+event,timeout:60}]})
  save(join(dir,'claude-settings.json'),{hooks:{PostToolUse:[{matcher:'Edit|Write|MultiEdit',...hook('edit')}],Stop:[hook('stop')]}})
  save(join(dir,'visual-ci.yml'),{name:'Gogh visual check',run:'node .gogh/scripts/gogh.mjs visual http://127.0.0.1:3000 --quick --baseline approved --out current --diff-only'})
}
export async function runExtra({command,args,local,collect,state,output,take}){
  const design=compile(state)
  if(args.includes('--state'))throw Error('Place --state immediately after the command.')
  const option=(key,fallback)=>{
    const pos=args.indexOf(key)
    if(pos===-1)return fallback
    const value=args.splice(pos,2)[1]
    if(!value||value.startsWith('--'))throw Error('Supply a value for '+key)
    return value
  }
  const short=take('--short'),structured=take('--json')
  const dir=output()
  const read=path=>{
    const file=local(path),st=lstatSync(file)
    if(!st.isFile()||st.size>16000000)throw Error('Choose a small regular file.')
    return readFileSync(file,'utf8')
  }
  const folder=()=>{
    if(!dir)throw Error('Supply --out with a new folder.')
    mkdirSync(dir,{recursive:true})
    return dir
  }
  const print=x=>console.log(json(x))
  const check=n=>{if(args.length!==n||args.some(s=>s.startsWith('--')))throw Error('Check arguments for '+command+'.')}
  if(projectCommands.includes(command))return projectTool({command,args,local,collect,state,design,read,folder,check,print,option,take,save,hash})
  if(command==='rules'){check(0);return print({registry:registry(design),patterns:ruleIndex,computed:['contrast','token','density','palette','spacing','radius','font','chart-library','icon-library','heading-order','target'],additional:['copy and translation signals','usability checks','asset and delivery checks','visual layout and action checks']})}
  if(command==='industry'){
    if(!args.length)return print(industries)
    check(1)
    if(!Object.hasOwn(industries,args[0]))throw Error('Choose a listed industry.')
    return console.log(industries[args[0]])
  }
  if(command==='locales'){
    if(args.length<2||args.some(p=>!p.endsWith('.json')))throw Error('Choose a source dictionary and one or more translations.')
    function dictionary(file){
      const entries=new Map()
      function visit(node,path){
        if(path.length>40||entries.size>50000)throw Error('Split larger dictionaries.')
        if(typeof node==='string')entries.set(JSON.stringify(path),node)
        else if(node&&typeof node==='object')for(const [key,value] of Object.entries(node))visit(value,[...path,key])
        else throw Error('Use nested JSON dictionaries with text leaves.')
      }
      visit(JSON.parse(read(file)),[])
      if(!entries.size)throw Error('Empty translation dictionary.')
      return entries
    }
    const placeholders=s=>(s.match(/\{\{?[\w.-]+\}?\}|%(?:\d+\$)?[sdif]/g)||[]).sort().join('|')
    const source=dictionary(args.shift()),issues=[]
    for(const file of args){
      const other=dictionary(file)
      for(const [key,value] of source){
        const text=other.get(key)
        const rule=text===undefined?'missing':!text.trim()?'empty':placeholders(value)!==placeholders(text)?'placeholder-mismatch':null
        if(rule)issues.push({file,key:JSON.parse(key),rule})
      }
      for(const key of other.keys())if(!source.has(key))issues.push({file,key:JSON.parse(key),rule:'extra'})
    }
    if(dir)save(join(folder(),'translations.json'),issues)
    process.exitCode=issues.length?1:0
    return print({total:issues.length,issues:short?issues.slice(0,5):issues})
  }
  if(command==='benchmark'){
    if(!args.length){
      const tasks=benchCases.map(([id,prompt])=>({id,prompt,category:benchGroup(id)}))
      if(!dir)return print(tasks)
      folder()
      save(join(dir,'tasks.json'),tasks)
      save(join(dir,'rubric.json'),benchCases.map(([id,,expected])=>({id,expected})))
      save(join(dir,'responses.json'),tasks.map(({id})=>({model:'',skill:'',run:1,id,response:''})))
      return
    }
    check(1)
    const report=benchmark(JSON.parse(read(args[0])))
    if(dir)save(join(folder(),'benchmark.json'),report)
    return print(report)
  }
  if(command==='hooks'){check(0);return writeHooks(folder())}
  if(command==='hook'){
    check(1)
    if(!['edit','stop'].includes(args[0]))throw Error('Choose edit or stop.')
    const event=JSON.parse(readFileSync(0,'utf8')||'{}')
    if(args[0]==='stop'&&event.stop_hook_active)return
    const path=args[0]==='edit'?relative(process.cwd(),event.tool_input?.file_path||''):'.'
    if(args[0]==='edit'&&!/\.(?:html?|[cm]?[jt]sx?|vue|astro|svelte|css|scss|less)$/i.test(path))return
    const files=collect([path])
    if(!files.length)return
    const report=refinement('verify',files,state)
    if(report.blockers){
      const reason=report.findings.slice(0,5).map(f=>f.path+':'+f.line+' '+f.rule+' '+f.fix).join('\n')
      return print({decision:'block',reason:'Verify these static matches. Do not change approved preferences.\n'+reason})
    }
    return
  }
  if(command==='export'){
    check(0)
    const formats=tokenFormats(design)
    const {catalog,examplePage}=await import('./catalog.mjs')
    folder()
    for(const [file,data] of Object.entries(formats))save(join(dir,file),data)
    const links=[]
    let stories="export default { title: 'Gogh/Approved tokens' }\n"
    for(const [i,item] of catalog.entries()){
      const path=item.id+'.html'
      const html=examplePage(item.id).replace('</style>',()=>formats['preview.css']+'</style>')
      save(join(dir,path),html)
      links.push('<li><a href="'+path+'">'+item.title+'</a></li>')
      stories+='export const Example'+i+'={name:'+JSON.stringify(item.title)+',render:()=>{const f=document.createElement("iframe");f.src=new URL("./'+path+'",import.meta.url).href;f.title='+JSON.stringify(item.title)+';f.width="100%";f.height="520";return f}}\n'
    }
    save(join(dir,'index.html'),'<!doctype html><html lang="en"><meta charset="utf-8"><title>Gogh samples</title><h1>Gogh samples</h1><ul>'+links.join('')+'</ul></html>')
    save(join(dir,'gogh.stories.js'),stories)
    return print({folder:dir,examples:links.length,notes:design.notes})
  }
  if(command==='approve'){
    const reason=option('--reason','').trim()
    check(1)
    if(!reason||reason.length>500)throw Error('Supply a short approval reason.')
    const source=args[0],report=JSON.parse(read(source+'/visual.json'))
    if(report.partial||!report.runs?.length||report.runs.some(r=>r.mode!=='normal'||!/^(\d+)-(light|dark)-normal$/.test(r.id)))throw Error('Approve only a complete normal visual run.')
    folder()
    for(const run of report.runs){
      const file=run.id+'.png',bytes=readFileSync(local(source+'/'+file))
      if(hash(bytes)!==run.sha256)throw Error('Screenshot changed.')
      save(join(dir,file),bytes)
    }
    save(join(dir,'visual.json'),{...report,approved:true,reason,approvedAt:new Date().toISOString(),parent:hash(read(source+'/visual.json'))})
    return
  }
  if(args.some(a=>['--engine','--device','--motion','--journey','--baseline','--quick','--mask','--threshold','--tolerance','--diff-only','--url'].includes(a))&&
    !['visual','stress'].includes(command)&&!(command==='verify'&&args.includes('--url')))throw Error('Use visual options with visual, stress or verify --url.')
  if(command!=='verify'&&args.includes('--url')||command!=='visual'&&args.includes('--diff-only'))throw Error('Check the options for this mode.')
  const journeyFile=option('--journey')
  const browserOptions={engine:option('--engine'),device:option('--device'),motion:option('--motion'),journey:journeyFile?JSON.parse(read(journeyFile)):undefined}
  const quick=take('--quick'),url=option('--url'),baseline=option('--baseline'),diffOnly=take('--diff-only')
  const mask=[]
  while(args.includes('--mask'))mask.push(option('--mask'))
  const threshold=Number(option('--threshold','0')),tolerance=Number(option('--tolerance','8'))
  if(!Number.isFinite(threshold)||threshold<0||threshold>100||!Number.isInteger(tolerance)||tolerance<0||tolerance>255||diffOnly&&!baseline)throw Error('Check the visual comparison settings.')
  if(['visual','stress','inspect'].includes(command)){
    const live=take('--live'),inspect=live?'live':option('--selector'),prop=option('--property'),token=option('--token'),apply=option('--apply')
    check(1)
    if(command==='inspect'?!inspect:inspect||prop||token||apply)throw Error('Use inspect with one selector.')
    let edit
    if(live&&(!dir||!design.enabled||prop||token||apply))throw Error('Live selection needs a project design and --out only.')
    if(prop||token||apply){
      if(!design.enabled||!/^([.#][a-zA-Z_][\w-]*)$/.test(inspect)||!Object.hasOwn(design.tokens,token)||!/^[a-z0-9-]+$/.test(token)||!['color','background-color','border-radius','gap','padding','font-family','font-size','margin'].includes(prop))throw Error('Choose a simple class or ID, a supported property and an approved token.')
      edit=inspect+' { '+prop+': var(--'+token+'); }'
    }
    if(dir)folder()
    const {visual}=await import('./visual.mjs')
    const result=await visual(args[0],design,{...browserOptions,dir,baseline,local,quick,stress:command==='stress',mask,threshold,tolerance,inspect,edit,live})
    if(apply){
      const run=result.runs[0]
      if(result.partial||!edit||run.after[prop]===run.inspection[prop]||!apply.endsWith('.css'))throw Error('No verified change. Check the selector, token, loaded CSS and preview.')
      const path=local(apply),source=read(apply)
      if(lstatSync(path).nlink!==1||source.includes('\uFFFD')||source.includes('\0'))throw Error('Choose ordinary UTF-8 CSS.')
      const backup=path+'.gogh-'+hash(source).slice(0,12)+'.bak'
      save(backup,source)
      if(read(apply)!==source)throw Error('Source changed. Review the backup.')
      writeFileSync(path,source+'\n'+edit+'\n')
      console.log('Backup saved to '+backup)
    }
    process.exitCode=result.partial?2:result.changes||!diffOnly&&result.matches?1:0
    if(structured)return print(result)
    console.log(result.runs.length+' samples · '+result.matches+' review signals · '+result.changes+' visual changes · '+(result.partial?'INCOMPLETE':'sampled'))
    for(const r of result.runs){
      if(r.error||r.skipped||r.diff||r.inspection)console.log(r.id,r.error||r.skipped||(r.diff?r.diff.percent+'% changed':'Inspection'),r.inspection||'',r.after||'')
      for(const f of r.findings.slice(0,short?1:5))console.log(r.id,f.rule,f.target,f.detail,f.fix)
    }
    return
  }
  const upstream=command==='stack'?option('--upstream'):null
  if(!args.length||args.some(a=>a.startsWith('--')))throw Error('Choose source paths.')
  const files=collect(args)
  if(command==='stack'){
    const info=stack(files,local)
    info.utilities=audit(files,state).structure.map(({path,utilities,unknown})=>({path,utilities,unknown}))
    const pkg=existsSync(local('package.json'))?JSON.parse(read('package.json')):{}
    const deps={...pkg.devDependencies,...pkg.dependencies}
    for(const file of files){
      const libs=new Set([...file.text.matchAll(/(?:from\s*|import\s*\(?\s*)['"]((?:@[\w-]+\/)?[\w-]+)/g)].map(m=>m[1]))
      for(const lib of libs)if(/^(?:@radix-ui\/|@base-ui\/|radix-ui$|class-variance-authority$|clsx$|tailwind-merge$|lucide-react$)/.test(lib)&&!Object.hasOwn(deps,lib))info.checks.push({path:file.path,rule:'verify-workspace-dependency',lib})
    }
    if(upstream){
      const sources=collect([upstream])
      info.upstream=sources.map(source=>{
        const same=files.filter(f=>f.path.split('/').pop()===source.path.split('/').pop())
        const result={reference:source.path,targets:same.map(f=>f.path)}
        if(same.length!==1)return {...result,status:same.length?'ambiguous':'new'}
        const a=same[0].text.split(/\r?\n/),b=source.text.split(/\r?\n/)
        const changed=[]
        for(let i=0;i<Math.max(a.length,b.length);i++)if(a[i]!==b[i])changed.push(i+1)
        return {...result,status:changed.length?'review':'identical',changedLines:changed.length,firstLines:changed.slice(0,8)}
      })
    }
    info.localChanges=[]
    if(existsSync('.git')){
      const {spawnSync}=await import('node:child_process')
      const git=spawnSync('git',['status','--porcelain=v1','-z','--untracked-files=all','--no-renames'],{encoding:'utf8',timeout:10000,maxBuffer:4000000})
      if(git.status===0){
        const paths=new Set(files.map(f=>f.path))
        info.localChanges=git.stdout.split('\0').filter(s=>paths.has(s.slice(3)))
      }else info.localChanges=null
    }else info.localChanges=null
    info.policy=design.enabled?'scoped':'general'
    info.findings=refinement('normalize',files,state).findings
    if(dir)save(join(folder(),'stack.json'),info)
    return print(info)
  }
  const result=refinement(command,files,state)
  if(command==='verify'){
    result.usability=uxReview(files,state.scope)
    result.manual=['Test browser history, deep links and restoring tabs, filters and pagination.','Check locales, plural forms, bidirectional text, date boundaries, currency and time zones.','Confirm keyboard order, zoom, contrast, loading states and recovery.']
    const sources=files.filter(f=>assetType(f.path)!=='other')
    if(sources.length)result.performance=inspectPerformance(sources)
    result.untested=['User task walkthrough','Field performance','Screen reader']
    if(url){
      const {visual}=await import('./visual.mjs')
      const {browserAudit,measurePreview}=await import('./browser.mjs')
      if(dir)folder()
      result.visual=await visual(url,design,{...browserOptions,dir,baseline,local,quick,mask,threshold,tolerance})
      result.browser=await browserAudit(url,state,{quick})
      result.lab=await measurePreview(url,{})
    }else result.untested.push('Browser','Visual comparison','Lab performance')
  }
  if(result.visual){
    const e=result.evidence
    e.preview={total:result.visual.runs.length,completed:result.visual.runs.filter(r=>!r.error&&!r.skipped).length}
    e.confidence=result.visual.partial?'limited':'source and sampled preview'
    if(e.status!=='BLOCKED'&&(result.visual.partial||e.status==='UNTESTED'))e.status='PARTIAL'
    if(result.visual.runs.some(r=>r.steps?.some(s=>s.status==='FAIL')))e.status='BLOCKED'
    if(result.visual.matches||result.visual.changes)e.compliance='review preview findings'
  }
  const incomplete=result.browser?.incomplete||result.visual?.partial||result.lab?.partial||result.performance?.partial
  const review=result.findings.length||result.visual?.changes||result.visual?.matches||result.browser?.open||result.lab?.findings.length||result.performance?.findings.length||result.usability?.findings.length
  process.exitCode=incomplete?2:result.blockers||review?1:0
  if(dir)save(join(result.visual?dir:folder(),'report.json'),result)
  if(structured||!short)return print(result)
  console.log(command+' · static score '+(result.staticScore??'UNTESTED')+'/100 · '+result.blockers+' blockers · '+result.findings.length+' matches · '+(incomplete?'INCOMPLETE':review?'REVIEW':'sampled'))
  for(const f of result.findings.slice(0,5))console.log(f.path+':'+f.line,f.rule,f.fix)
  console.log(result.next,result.limits)
}
