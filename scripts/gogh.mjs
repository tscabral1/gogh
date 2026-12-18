import {readFileSync,writeFileSync,renameSync,lstatSync,readdirSync,mkdirSync} from 'node:fs'
import {join,resolve,relative,isAbsolute,sep} from 'node:path'
import {binaryAsset,inspectPerformance,performanceBudget,performanceSummary} from './performance.mjs'
import {randomUUID} from 'node:crypto'
import {record,next,answer,plan,questionLine,audit,formatAudit,compile,repair} from './engine.mjs'

import {extraCommands,runExtra} from './workbench.mjs'
const args=process.argv.slice(2)
const command=args.shift()||'help'
const usage=`Run from the project root.
node .gogh/scripts/gogh.mjs lite [--task TASK]
node .gogh/scripts/gogh.mjs adapters --out DIR
node .gogh/scripts/gogh.mjs architecture src [--ast]
node .gogh/scripts/gogh.mjs create NAME [--target TARGET] [--type TYPE] --out DIR
  NAME button | login-form | data-table | dashboard | navigation | chart
  TARGET html | react | next | vue | svelte | astro | tailwind | shadcn
  TYPE line | bar | doughnut (required for chart)
node .gogh/scripts/gogh.mjs batch FILE.css ... [--apply --out BACKUP]
node .gogh/scripts/gogh.mjs restore BACKUP FILE.css ... [--apply]
Visual options: --engine chromium|firefox|webkit --device phone|tablet|landscape|hybrid|desktop --motion reduce|no-preference --journey FILE.json
node .gogh/scripts/gogh.mjs visual URL [--quick] [--out DIR] [--baseline DIR] [--mask SELECTOR] [--diff-only]
node .gogh/scripts/gogh.mjs approve RUN --reason "Reviewed" --out DIR
node .gogh/scripts/gogh.mjs stress URL [--quick] [--out DIR]
node .gogh/scripts/gogh.mjs inspect URL (--selector SELECTOR | --live --out DIR) [--property PROPERTY --token NAME] [--apply FILE.css]
node .gogh/scripts/gogh.mjs verify src [--url URL] [--short] [--out DIR]
node .gogh/scripts/gogh.mjs (critique|polish|simplify|harden|normalize|clarify|adapt|optimize|align|stack) src
node .gogh/scripts/gogh.mjs (export|hooks) --out DIR
node .gogh/scripts/gogh.mjs benchmark [RESPONSES.json] [--out DIR]
node .gogh/scripts/gogh.mjs locales en.json pt.json [--short]
node .gogh/scripts/gogh.mjs stack src [--upstream upstream]
node .gogh/scripts/gogh.mjs industry [ID] | rules
node .gogh/scripts/gogh.mjs extract src package.json [--topic typography] [--out observations]
node .gogh/scripts/gogh.mjs extract https://example.org/ [--selector main] [--quick] [--json]
node .gogh/scripts/gogh.mjs catalog [ID] [--out example.html]
node .gogh/scripts/gogh.mjs next
node .gogh/scripts/gogh.mjs answer KEY "VALUE"
node .gogh/scripts/gogh.mjs plan
node .gogh/scripts/gogh.mjs guard (--staged | --base REF | --all) [--state PATH] [--strict] [--short|--json|--sarif|--annotations] [PATH...]
node .gogh/scripts/gogh.mjs guard --install-hook
node .gogh/scripts/gogh.mjs guard --github
node .gogh/scripts/gogh.mjs audit src index.html [--json]
node .gogh/scripts/gogh.mjs ux src [--task "Save a draft"] [--short|--json] [--out evidence]
node .gogh/scripts/gogh.mjs ux http://localhost:3000
node .gogh/scripts/gogh.mjs performance src public [--budget limits.json] [--short|--json]
node .gogh/scripts/gogh.mjs performance http://localhost:3000 [--slow] [--coverage] [--out evidence]
node .gogh/scripts/gogh.mjs content http://localhost:3000 --short
node .gogh/scripts/gogh.mjs content src copy.json [--lang auto|en|pt|es|neutral] [--short|--json]
node .gogh/scripts/gogh.mjs generate [--out project-design]
node .gogh/scripts/gogh.mjs browser http://localhost:3000 [--quick] [--out evidence]
node .gogh/scripts/gogh.mjs repair tokens.css [--apply] [--url http://localhost:3000] [--json]
Options before paths or answers: --state relative.json | --existing | --scope "Area" | --no-icons`
const stat=p=>lstatSync(p,{throwIfNoEntry:false})
function local(path){
  const rel=relative(process.cwd(),resolve(path))
  if(isAbsolute(path)||isAbsolute(rel)||rel.split(sep).includes('..')||path.includes(':')) throw Error('Use project-relative paths.')
  let part='.'
  for(const entry of rel.split(sep)){
    part=join(part,entry)
    if(stat(part)?.isSymbolicLink()) throw Error('Symlink skipped. Choose ordinary project files.')
  }
  return part
}
function collect(paths){
  const files=[],visited=new Set()
  let bytes=0
  function visit(path){
    if(visited.has(path)) return
    visited.add(path)
    const info=stat(path)
    if(!info||info.isSymbolicLink()) throw Error('Missing file or symbolic link: '+path)
    if(info.isDirectory()){
      for(const entry of readdirSync(path,{withFileTypes:true}).sort((a,b)=>a.name<b.name?-1:1)){
        if(entry.name.startsWith('.')||['node_modules','dist','build','coverage','vendor'].includes(entry.name)) continue
        if(command==='content'&&entry.isFile()&&(/^(?:package(?:-lock)?|tsconfig|manifest|tokens|decisions|observations|review|design-system)\.json$/i.test(entry.name)||/\.(?:css|less|scss|map)$/i.test(entry.name)))continue
        if(entry.isDirectory()||(command==='performance'&&binaryAsset(entry.name))||(command==='content'&&/\.(?:mdx?|txt|markdown|json)$/i.test(entry.name))||(command==='extract'&&entry.name==='package.json')||/\.(?:html?|[cm]?[jt]sx?|vue|svelte|astro|css|scss|less)$/i.test(entry.name)) visit(join(path,entry.name))
      }
    }else{
      if(command==='performance'&&info.isFile()&&(binaryAsset(path)||info.size>1048576)){
        if(files.length>=500)throw Error('Choose no more than 500 files.')
        files.push({path:path.split(sep).join('/'),bytes:info.size})
        return
      }
      if(!info.isFile()||info.size>1048576||(bytes+=info.size)>8388608||files.length>=500) throw Error('Choose smaller source files or batches.')
      files.push({path:path.split(sep).join('/'),bytes:info.size,text:readFileSync(path,'utf8')})
    }
  }
  paths.map(local).forEach(visit)
  return files
}
async function run(){
  if(['help','--help'].includes(command)||args.includes('--help')) return console.log(usage)
  if(command==='guard')return (await import('./guard.mjs')).guard(args)
  if(command==='catalog'){
    const {catalog,excerpt,examplePage}=await import('./catalog.mjs')
    if(!args.length)return console.log(catalog.map(c=>c.group+' / '+c.id+' — '+c.title).join('\n'))
    const [id,flag,path]=args
    if(args.length===1)return console.log(excerpt(id))
    if(args.length!==3||flag!=='--out'||!path.endsWith('.html'))throw Error(usage)
    const destination=local(path)
    writeFileSync(destination,examplePage(id),{flag:'wx'})
    return console.log('Default reference saved to '+destination+'. Reconcile it with the active project before reuse.')
  }
  let statePath='.gogh/project/decisions.json',existing=false,scope,noIcons=false
  while(['--existing','--scope','--state','--no-icons'].includes(args[0])){
    const flag=args.shift()
    if(flag==='--existing') existing=true
    else if(flag==='--scope') scope=args.shift()||''
    else if(flag==='--no-icons') noIcons=true
    else if(flag==='--state') statePath=args.shift()||''
    else throw Error(usage)
  }
  if(!/\.json$/i.test(statePath)) throw Error('Use a dedicated JSON record.')
  const file=local(statePath), info=stat(file)
  if(!info&&statePath!=='.gogh/project/decisions.json'&&[...extraCommands,'audit','generate','browser','repair','plan','extract','content','performance','ux'].includes(command)) throw Error('The selected decision record does not exist.')
  if(info&&(!info.isFile()||info.size>2097152)) throw Error('Invalid record file.')
  const raw=info?readFileSync(file,'utf8'):null
  const stored=info?JSON.parse(raw):null
  if(info&&(!stored?.answers||stored.version!==1)) throw Error('Choose a dedicated Gogh record with version and answers.')
  const state=record(info?stored:{existing,scope,answers:noIcons?{icons:'not needed'}:{}})
  if(info&&((existing&&!state.existing)||(scope&&scope!==state.scope)||(noIcons&&state.answers.icons!=='not needed')))
    throw Error('Check the saved record and selected options.')
  const take=flag=>{
    const i=args.indexOf(flag)
    if(i<0)return false
    args.splice(i,1)
    return true
  }
  function output(defaultPath){
    const i=args.indexOf('--out')
    let path=defaultPath
    if(i>=0){
      if(!args[i+1]) throw Error('Specify an unused output folder.')
      path=args.splice(i,2)[1]
    }
    if(!path)return
    const folder=local(path)
    if(stat(folder))throw Error('Choose a new output folder to preserve existing files.')
    return folder
  }
  if(extraCommands.includes(command))return runExtra({command,args,local,collect,state,output,take})
  if(command==='ux'){
    const {uxReview,uxSummary}=await import('./ux.mjs')
    const short=take('--short'),json=take('--json'),folder=output()
    const i=args.indexOf('--task')
    const task=i<0?'':args.splice(i,2)[1]
    if(i>=0&&(!task?.trim()||task.startsWith('--'))||!args.length||short&&json||args.some(a=>a.startsWith('--')))throw Error(usage)
    const url=args.some(a=>/^https?:\/\//i.test(a))
    if(url&&args.length!==1)throw Error('Review one preview at a time.')
    const preview=url?await (await import('./browser.mjs')).browserAudit(args[0],state,{uxOnly:true}):null
    const files=preview?preview.files:collect(args)
    if(!files.length)throw Error('Choose files containing interface controls.')
    const review=uxReview(files,state.scope,{},task)
    if(preview?.partial)review.partial=true
    if(folder){
      mkdirSync(folder,{recursive:true})
      writeFileSync(join(folder,'ux.json'),JSON.stringify(review,null,2)+'\n',{flag:'wx'})
      writeFileSync(join(folder,'summary.md'),uxSummary(review)+'\n',{flag:'wx'})
    }
    console.log(json?JSON.stringify(review,null,2):uxSummary(review,short))
    process.exitCode=review.partial?2:review.findings.length?1:0
    return
  }
  if(command==='performance'){
    const short=take('--short'),json=take('--json'),slow=take('--slow'),coverage=take('--coverage'),folder=output()
    const index=args.indexOf('--budget')
    let budget=performanceBudget()
    if(index>=0){
      const name=args.splice(index,2)[1]
      if(!name||!name.endsWith('.json'))throw Error('Choose a performance budget JSON file.')
      const path=local(name),details=stat(path)
      if(!details?.isFile()||details.size>16384)throw Error('Use a small local budget file.')
      budget=performanceBudget(JSON.parse(readFileSync(path,'utf8')))
    }
    if(!args.length||short&&json||args.some(a=>a.startsWith('--')))throw Error(usage)
    const rendered=args.some(a=>/^https?:\/\//i.test(a))
    if(rendered&&args.length!==1||!rendered&&(slow||coverage))throw Error('Use --slow or --coverage with one local preview URL.')
    const review=rendered?await (await import('./browser.mjs')).measurePreview(args[0],{slow,budget,coverage}):inspectPerformance(collect(args),budget)
    review.scope=state.scope
    if(folder){
      mkdirSync(folder,{recursive:true})
      writeFileSync(join(folder,'performance.json'),JSON.stringify(review,null,2)+'\n',{flag:'wx'})
      writeFileSync(join(folder,'summary.md'),performanceSummary(review,true)+'\n',{flag:'wx'})
    }
    console.log(json?JSON.stringify(review,null,2):performanceSummary(review,short))
    process.exitCode=review.partial?2:review.findings.length?1:0
    return
  }
  if(command==='extract'){
    const {extractSource,extractionTopics,extractionSummary}=await import('./extract.mjs')
    const quick=take('--quick'),json=take('--json'),folder=output()
    function option(flag){
      const index=args.indexOf(flag)
      if(index<0)return
      if(!args[index+1]?.trim()||args[index+1].startsWith('--'))throw Error('Missing value for '+flag)
      return args.splice(index,2)[1]
    }
    const topic=option('--topic')||'all',selector=option('--selector')
    if(topic!=='all'&&!extractionTopics.includes(topic)) throw Error('Choose '+extractionTopics.join(', ')+'.')
    if(!args.length||args.some(s=>s.startsWith('--')))throw Error(usage)
    let evidence
    if(args.some(s=>/^https?:\/\//i.test(s))){
      if(args.length!==1)throw Error('Select one reference URL at a time.')
      const {extractPage}=await import('./reference-browser.mjs')
      evidence=await extractPage(args[0],state,{quick,selector})
    }else{
      if(quick||selector)throw Error('Use --quick and --selector with a URL only.')
      evidence=extractSource(collect(args),state)
    }
    const summary=extractionSummary(evidence,topic,topic==='all'?4:16)
    if(folder){
      mkdirSync(folder,{recursive:true})
      writeFileSync(join(folder,'observations.json'),JSON.stringify(evidence,null,2)+'\n',{flag:'wx'})
      writeFileSync(join(folder,'summary.md'),summary+'\n',{flag:'wx'})
    }
    const selected=topic==='all'?evidence.rows:evidence.rows.filter(r=>r.topic===topic)
    console.log(json?JSON.stringify({...evidence,rows:selected},null,2):summary)
    if(!selected.length)process.exitCode=1
    return
  }
  if(command==='generate'){
    const folder=output('.gogh/project/generated')
    if(args.length)throw Error(usage)
    const {css,tokens,...system}=compile(state)
    if(!system.ready||!css)throw Error(system.notes.join(' ')||'No approved tokens.')
    mkdirSync(folder,{recursive:true})
    for(const [name,body] of Object.entries({'design-system.json':system,'tokens.json':tokens,'tokens.css':css,'decisions.md':plan(state)})){
      writeFileSync(join(folder,name),typeof body==='string'?body:JSON.stringify(body,null,2)+'\n',{flag:'wx'})
    }
    console.log(folder,Object.keys(tokens).length+' tokens.',...system.notes)
    return
  }
  if(command==='browser'){
    const quick=take('--quick'),folder=output(),json=take('--json')
    if(args.length!==1)throw Error(usage)
    const {browserAudit}=await import('./browser.mjs')
    if(folder)mkdirSync(folder,{recursive:true})
    const result=await browserAudit(args[0],state,{quick,folder})
    const data=JSON.stringify(result,null,2)
    if(folder)writeFileSync(join(folder,'report.json'),data,{flag:'wx'})
    if(json) console.log(data)
    else {
      for(const row of result.runs){
        console.log(row.width,row.theme,'layout',row.layout,'keyboard',row.keyboard,'axe',row.axe,'resize',row.resize,'blocked',row.blockedRequests,row.error||row.axeError||'')
        for(const issue of row.issues) console.log(issue.status,issue.rule,issue.target,issue.detail)
      }
      console.log(result.limits)
    }
    process.exitCode=result.incomplete?2:result.open?1:0
    return
  }
  if(command==='repair'){
    const apply=take('--apply'),json=take('--json'),quick=take('--quick')
    const u=args.indexOf('--url')
    if(u>=0&&(!args[u+1]||!apply))throw Error('Use --url with --apply and a trusted local preview URL.')
    const address=u<0?null:args.splice(u,2)[1]
    if(args.length!==1||!stat(local(args[0]))?.isFile()) throw Error('Choose one local token file.')
    const files=collect(args),path=files[0].path
    const {source,...result}=repair(files,state)
    result.applied=false
    const render=address?(await import('./browser.mjs')).browserAudit:null
    if(render){
      result.browserBefore=await render(address,state,{quick})
      if(result.browserBefore.incomplete) throw Error('Incomplete browser baseline. No edits made. Run browser review separately.')
    }
    if(apply&&result.changes.length){
      if(readFileSync(path,'utf8')!==files[0].text||readFileSync(file,'utf8')!==raw) throw Error('Source or decisions changed. Repeat the preview.')
      if(files[0].text.includes('\uFFFD')||stat(local(path)).nlink!==1)throw Error('Use a single regular UTF-8 token file.')
      const backup=path+'.'+randomUUID()+'.bak'
      const temp=path+'.'+randomUUID()+'.tmp'
      writeFileSync(backup,files[0].text,{flag:'wx',mode:stat(path).mode})
      writeFileSync(temp,source,{flag:'wx',mode:stat(path).mode})
      renameSync(temp,path)
      result.after=audit(collect(args),state)
      result.applied=true
      result.backup=backup
      if(render){
        try{
          result.browserAfter=await render(address,state,{quick})
          const signature=(r,i)=>JSON.stringify([r.width,r.theme,i.status,i.rule,i.target,i.detail])
          const previous=new Set(result.browserBefore.runs.flatMap(r=>r.issues.map(i=>signature(r,i))))
          result.regressions=result.browserAfter.runs.flatMap(r=>r.issues.map(i=>signature(r,i))).filter(id=>!previous.has(id))
          if(result.browserAfter.incomplete||result.regressions.length) throw Error('The browser recheck was incomplete or found new issues.')
        }catch(error){
          if(readFileSync(path,'utf8')!==source)throw Error('File changed during browser review. Inspect backup '+backup)
          writeFileSync(temp,files[0].text,{flag:'wx',mode:stat(path).mode})
          renameSync(temp,path)
          throw Error(error.message+' Original restored. Backup '+backup)
        }
      }
    }
    if(json)console.log(JSON.stringify(result,null,2))
    else console.log(result.applied?'Applied. Backup '+result.backup:'Preview only. No changes written.',result.changes,formatAudit(result.after))
    const rendered=result.browserAfter||result.browserBefore
    if(rendered&&!json) console.log('Open browser matches',rendered.open,rendered.limits)
    if(rendered?.open||(result.applied?result.after:result.before).findings.some(f=>!f.accepted)) process.exitCode=1
    return
  }
  if(command==='audit'||command==='content'){
    const json=take('--json'),short=take('--short'),contentOnly=command==='content'
    const index=args.indexOf('--lang')
    const language=index<0?'auto':args.splice(index,2)[1]
    if(!language||short&&(!contentOnly||json)||args.some(a=>a.startsWith('--')))throw Error(usage)
    const url=contentOnly&&args.length===1&&/^https?:\/\//i.test(args[0])
    const preview=url?await (await import('./browser.mjs')).browserAudit(args[0],state,{copyOnly:true}):null
    const report=audit(preview?preview.files:collect(args),state,{contentOnly,language})
    if(preview?.partial){
      const warning='Partial preview. Check unavailable resources and sample limits.'
      report.notes.push(warning)
      report.content.notes.push(warning)
    }
    const {shortCopyReport}=await import('./content.mjs')
    console.log(json?JSON.stringify(report,null,2):short?shortCopyReport(report):formatAudit(report))
    if(preview?.partial||contentOnly&&!report.content.fragments)process.exitCode=2
    else if(report.findings.some(f=>!f.accepted)) process.exitCode=1
    return
  }
  if(command==='answer'&&args.length===2){
    const updated=answer(state,...args)
    compile(updated)
    if(statePath==='.gogh/project/decisions.json') mkdirSync('.gogh/project',{recursive:true})
    const payload=JSON.stringify(updated,null,2)+'\n'
    if(info){
      if(readFileSync(file,'utf8')!==raw) throw Error('Record changed. Read it again.')
      const temp=file+'.'+randomUUID()
      writeFileSync(temp,payload,{flag:'wx'})
      renameSync(temp,file)
    }else writeFileSync(file,payload,{flag:'wx'})
    return console.log(questionLine(next(updated)))
  }
  if(args.length) throw Error(usage)
  if(command==='next') return console.log(questionLine(next(state)))
  if(command==='plan') return console.log(plan(state))
  throw Error(usage)
}
try{await run()}catch(error){console.error(error.message);process.exitCode=2}
