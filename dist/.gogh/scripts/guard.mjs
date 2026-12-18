// Git snapshots only. Do not import application code or read unstaged design records.
import {spawnSync} from 'node:child_process'
import {lstatSync,mkdirSync,writeFileSync} from 'node:fs'
import {audit,record,compile} from './engine.mjs'

const defaultState='.gogh/project/decisions.json'
const info=p=>lstatSync(p,{throwIfNoEntry:false})
const decode=b=>new TextDecoder('utf-8',{fatal:true,ignoreBOM:true}).decode(b)
function git(args,input,optional=false){
  const result=spawnSync('git',['--no-replace-objects',...args],{input,maxBuffer:24*1024*1024,timeout:60000,windowsHide:true})
  if(optional&&result.status===1)return null
  if(result.error||result.status!==0)throw Error('Git snapshot unavailable. Check the repository root, fetched history, index and batch size.')
  return result.stdout
}
function revision(ref,optional=false){
  if(!/^[a-zA-Z0-9_][a-zA-Z0-9_./-]*$/.test(ref))throw Error('Choose a fetched commit ID, tag or branch name.')
  return git(['rev-parse','--verify','--quiet','--end-of-options',ref+'^{commit}'],undefined,optional)?.toString().trim()
}
function snapshot(ref){
  const files=new Map()
  if(!ref)return files
  const data=git(ref==='index'?['ls-files','--stage','-z']:['ls-tree','-r','-z',ref])
  for(const row of decode(data).split('\0')){
    if(!row)continue
    const tab=row.indexOf('\t'),path=row.slice(tab+1)
    const [mode,second,third]=row.slice(0,tab).split(' ')
    if(tab<0||files.has(path)||ref==='index'&&third!=='0')throw Error('Resolve index conflicts before reviewing.')
    files.set(path,{mode,id:ref==='index'?second:third})
  }
  return files
}
function readBatch(entries,limit=1048576){
  if(!entries.length)return []
  if(entries.length>500)throw Error('Split the review into groups of at most 500 files.')
  const request=entries.map(([,entry])=>{
    if(!/^100(644|755)$/.test(entry.mode))throw Error('Choose ordinary tracked files. A selected path is a symlink or submodule.')
    return entry.id+'\n'
  }).join('')
  const data=git(['cat-file','--batch'],request)
  let offset=0,total=0
  return entries.map(([path,entry])=>{
    const end=data.indexOf(10,offset)
    const [id,kind,raw]=data.toString('ascii',offset,end).split(' '),size=Number(raw)
    if(id!==entry.id||kind!=='blob'||!Number.isSafeInteger(size)||size<0||size>limit||(total+=size)>8388608)
      throw Error('Missing or oversized Git data. Review smaller groups of text files.')
    offset=end+1+size
    if(data[offset++]!==10)throw Error('Incomplete Git snapshot.')
    const text=decode(data.subarray(end+1,offset-1)).replace(/^\uFEFF/,'').replace(/\r\n/g,'\n')
    if(text.includes('\0')||/[\x00-\x1f\x7f]/.test(path))throw Error('Use UTF-8 text and ordinary file names.')
    return {path,text}
  })
}
function policy(files,path){
  if(!files.has(path))return record()
  try{
    const raw=JSON.parse(readBatch([[path,files.get(path)]],2097152)[0].text)
    if(raw.version!==1||!raw.answers)throw Error()
    return record(raw)
  }catch{throw Error('Invalid Git decision record. Verify the selected version, scope and approvals.')}
}
function select(path,paths){
  if(!/\.(?:html?|[cm]?[jt]sx?|vue|svelte|astro|css|scss|less)$/i.test(path))return false
  if(path.split('/').some(s=>s.startsWith('.')||['node_modules','dist','build','coverage','vendor'].includes(s)))return false
  return !paths.length||paths.some(p=>p===path||path.startsWith(p+'/'))
}
function compare(before,after,statePath,paths,full,strict){
  if(!after.has(statePath)&&(before.has(statePath)||statePath!==defaultState))throw Error('Selected decision record missing in the target snapshot.')
  const previous=policy(before,statePath),current=policy(after,statePath)
  const changed=before.get(statePath)?.id!==after.get(statePath)?.id
  const covers=p=>select(p,paths)
  for(const p of paths)if(![...before.keys(),...after.keys()].some(name=>select(name,[p])))throw Error('No supported tracked source matches a selected path.')
  const old=[...before].filter(([p,f])=>covers(p)&&(changed||after.get(p)?.id!==f.id))
  const next=[...after].filter(([p,f])=>covers(p)&&(changed||before.get(p)?.id!==f.id))
  // Pair exact moves once. Copies remain new, as do edits at a new path.
  const moves=new Map(),deleted=new Map()
  for(const [path,f] of old)if(!after.has(path)){
    if(!deleted.has(f.id))deleted.set(f.id,[])
    deleted.get(f.id).push(path)
  }
  for(const [path,f] of next)if(!before.has(path)){
    const prior=deleted.get(f.id)?.pop()
    if(prior)moves.set(path,prior)
  }
  const scan=(entries,state)=>entries.length?audit(readBatch(entries),state).findings:[]
  const prior=scan(old,previous),target=scan(next,current)
  const key=(f,path)=>JSON.stringify([path,f.priority,f.rule,f.evidence])
  const remaining=new Map()
  for(const f of prior)if(!f.accepted){
    const k=key(f,f.path)
    remaining.set(k,(remaining.get(k)||0)+1)
  }
  let existing=0,approved=0
  const findings=[]
  for(const f of target){
    if(f.accepted){approved++;continue}
    const k=key(f,moves.get(f.path)??f.path)
    if(remaining.get(k)){remaining.set(k,remaining.get(k)-1);existing++;continue}
    const blocking=strict||['P0','P1'].includes(f.priority)
    findings.push({path:f.path,line:f.line,column:f.column,priority:f.priority,rule:f.rule,blocking,fix:f.fix})
  }
  const design=compile(current)
  return {scope:current.scope,policy:design.enabled?'scoped':'general checks only',policyNotes:design.notes.length,recordChanged:changed&&!full,
    strict,files:next.length,existing,approved,blocking:findings.filter(f=>f.blocking).length,findings,
    limits:'Static checks in selected files only. Verify rendered states, shared tokens, accessibility and project decisions separately.'}
}
const workflow=`name: Gogh design review
on: [pull_request, push]
permissions:
  contents: read
jobs:
  design:
    runs-on: ubuntu-latest
    timeout-minutes: 10
    steps:
      - uses: actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1 # v7.0.1
        with:
          fetch-depth: 0
          persist-credentials: false
      - name: Check design regressions
        env:
          BASE: \${{ github.event.pull_request.base.sha || github.event.before }}
        run: |
          if [[ "$BASE" =~ ^0+$ ]]; then
            node .gogh/scripts/gogh.mjs guard --all --annotations
          else
            node .gogh/scripts/gogh.mjs guard --base "$BASE" --annotations
          fi
`
function setup(hook){
  if(hook){
    if(git(['config','--get','core.hooksPath'],undefined,true)!==null||!info('.git')?.isDirectory()||git(['rev-parse','--git-dir']).toString().trim()!=='.git')
      throw Error('Keep the existing hook setup. Add the staged guard command to your project hook manually.')
  }
  const folders=hook?['.git','.git/hooks']:['.github','.github/workflows']
  for(const folder of folders){
    if(!info(folder))mkdirSync(folder)
    if(!info(folder).isDirectory()||info(folder).isSymbolicLink())throw Error('Choose ordinary project folders.')
  }
  const path=hook?'.git/hooks/pre-commit':'.github/workflows/gogh.yml'
  const body=hook?'#!/bin/sh\n# Gogh project design review\nexec node .gogh/scripts/gogh.mjs guard --staged --short\n':workflow
  if(info(path))throw Error('Existing file preserved. Integrate the guard command manually.')
  writeFileSync(path,body,{flag:'wx',mode:0o755})
  console.log('Created '+path+'. Review it before use.')
  if(!hook)console.log('Track the workflow and the installed Gogh runtime in Git. Review the decision record for private data before tracking it. Without it only general checks run.')
}
export function guard(args){
  if(git(['rev-parse','--is-inside-work-tree']).toString().trim()!=='true'||git(['rev-parse','--show-prefix']).toString().trim())throw Error('Run the guard at the Git project root.')
  if(args.length===1&&['--install-hook','--github'].includes(args[0]))return setup(args[0]==='--install-hook')
  let mode,ref,statePath,strict=false,json=false,short=false,sarif=false,annotations=false
  const paths=[]
  function value(){
    const v=args.shift()
    if(!v||v.startsWith('-'))throw Error('Missing guard option value.')
    return v
  }
  function clean(p){
    const name=p.replaceAll('\\','/').replace(/^\.\/|\/$/g,'')
    if(!name||name.includes(':')||name.split('/').some(s=>!s||s==='..'||s==='.')||/[\x00-\x1f]/.test(name))throw Error('Use project-relative paths.')
    return name
  }
  while(args.length){
    const flag=args.shift()
    if(['--staged','--base','--all'].includes(flag)){
      if(mode)throw Error('Choose one guard mode.')
      mode=flag
      if(flag==='--base')ref=revision(value())
    }else if(flag==='--state')statePath=clean(value())
    else if(flag==='--strict')strict=true
    else if(flag==='--json')json=true
    else if(flag==='--sarif')sarif=true
    else if(flag==='--annotations')annotations=true
    else if(flag==='--short')short=true
    else if(flag.startsWith('-'))throw Error('Unknown guard option.')
    else paths.push(clean(flag))
  }
  if(!mode||[short,json,sarif,annotations].filter(Boolean).length>1||statePath&&!statePath.endsWith('.json'))throw Error('Choose guard --staged, --base REF or --all and one output format.')
  const head=revision('HEAD',mode==='--staged')
  if(!head&&git(['rev-parse','--verify','--quiet','HEAD'],undefined,true))throw Error('Invalid HEAD.')
  const old=snapshot(mode==='--base'?ref:mode==='--staged'?head:null)
  const next=snapshot(mode==='--staged'?'index':head)
  if(statePath&&!next.has(statePath))throw Error('The explicitly selected decision record is missing in Git.')
  const report=compare(old,next,statePath??defaultState,paths,mode==='--all'||!head,strict)
  const result={mode:mode.slice(2),...report}
  if(sarif){
    const results=result.findings.map(f=>({ruleId:f.rule,level:f.blocking?'error':'warning',message:{text:f.fix},
      locations:[{physicalLocation:{artifactLocation:{uri:f.path.split('/').map(encodeURIComponent).join('/')},region:{startLine:f.line,startColumn:f.column}}}]}))
    console.log(JSON.stringify({version:'2.1.0',runs:[{tool:{driver:{name:'Gogh',rules:[...new Set(results.map(f=>f.ruleId))].map(id=>({id}))}},results}]},null,2))
  }else if(annotations){
    const escape=s=>s.replaceAll('%','%25').replaceAll('\n','%0A').replaceAll('\r','%0D').replaceAll(':','%3A').replaceAll(',','%2C')
    for(const f of result.findings)console.log('::'+(f.blocking?'error':'warning')+' file='+escape(f.path)+',line='+f.line+',col='+f.column+',title='+escape(f.rule)+'::'+escape(f.fix))
    console.log('Gogh checked '+result.files+' files with '+result.blocking+' blockers.')
  }else if(json)console.log(JSON.stringify(result,null,2))
  else{
    const rows=['Gogh '+result.mode+' | '+result.policy+' | '+result.files+' files | '+result.blocking+' blocking | '+(result.findings.length-result.blocking)+' review | '+result.existing+' existing | '+result.approved+' approved']
    if(result.policyNotes)rows.push('Check the project plan for '+result.policyNotes+' policy note(s).')
    if(result.recordChanged)rows.push('Decision record changed. Verify the new policy and exceptions before merging.')
    for(const f of result.findings.slice(0,short?5:undefined))
      rows.push((f.blocking?'BLOCK ':'REVIEW ')+f.priority+' '+f.rule+' '+f.path+':'+f.line+':'+f.column+' '+f.fix)
    if(short&&result.findings.length>5)rows.push('Run without --short to see all findings.')
    rows.push(result.limits)
    for(const row of rows)console.log(row.replace(/[\x00-\x1f\x7f]/g,' ').replaceAll('##[','# #['))
  }
  process.exitCode=result.blocking?1:0
}
