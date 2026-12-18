import {readFileSync,writeFileSync,lstatSync,readdirSync,mkdirSync} from 'node:fs'
import {join,dirname,resolve} from 'node:path'
import {createRequire} from 'node:module'
import {audit,next,questionLine,repair,ruleIndex} from './engine.mjs'
import {criteria} from './journey.mjs'
import {fileURLToPath} from 'node:url'
export const projectCommands=['architecture','adapters','lite','batch','restore','create']
export function registry(design){
  const base={scope:design.scope,theme:'both',exception:'Require an explicit scoped approval.',method:'static',source:'engine.mjs',evidence:'path, line and column'}
  const rows=ruleIndex.map(r=>({...base,...r,wcag:criteria[r.rule],exception:r.accessibility?'Require accessibility review.':base.exception}))
  for(const rule of ['palette','density','spacing','radius','elevation','long-motion','utility-color','utility-conflict','target','contrast','heading-order','token','chart-library','icon-library']){
    if(!rows.some(x=>x.rule===rule))rows.push({...base,rule,source:rule.startsWith('utility')||['elevation','long-motion'].includes(rule)?'styles.mjs':'engine.mjs',method:'computed source',priority:rule==='token'?'P1':'review',wcag:criteria[rule]})
  }
  for(const [name,value] of Object.entries(design.tokens||{}))rows.push({...base,rule:'token:'+name,value,priority:'P1',theme:/^(light|dark)-/.exec(name)?.[1]||'both',method:'token comparison'})
  for(const [rule,wcag] of Object.entries(criteria))rows.push({...base,rule:'preview:'+rule,method:'rendered or manual review',source:'journey.mjs',wcag,priority:'review',evidence:'viewport, target and state',exception:'Require accessibility review.'})
  const dir=fileURLToPath(new URL('../references/',import.meta.url))
  for(const name of readdirSync(dir).sort().filter(x=>x.endsWith('.md'))){
    const headings=readFileSync(join(dir,name),'utf8').split('\n').filter(x=>/^#{1,3} /.test(x))
    headings.forEach((title,i)=>rows.push({...base,rule:'manual:'+name+':'+i,source:'references/'+name,title,method:'manual',priority:'review',evidence:'Record the reviewed section and outcome.'}))
  }
  return rows
}
export function evidence(base){
  const tested=base.structure.reduce((n,s)=>n+s.checked,0)
  const unknown=base.structure.reduce((n,s)=>n+(s.unknown??s.unresolved.length),0)
  const blockers=base.counts.P0+base.counts.P1
  const open=base.findings.filter(x=>!x.accepted)
  return {status:blockers?'BLOCKED':!tested&&!open.length?'UNTESTED':'PARTIAL',tested,unknown,
    styleCoverage:tested||unknown?Math.floor(100*Math.max(0,tested-unknown)/Math.max(tested,unknown)):null,
    confidence:!tested?'UNTESTED':unknown||base.policy!=='scoped'?'limited':'source only',
    compliance:open.length?'open findings':tested?'no sampled violations':'UNTESTED',
    untested:['manual review','assistive technology','unvisited states'],exceptions:base.findings.length-open.length}
}
async function architecture(files,hash,ast){
  const names=new Map(),bodies=new Map(),uses=new Map(),rows=[]
  const add=(map,key,path)=>map.set(key,[...map.get(key)||[],path])
  const require=createRequire(resolve('package.json'))
  for(const {path,text} of files){
    const row={path,components:[],imports:[],utilityCalls:[],parser:'built-in',booleanProps:[],variants:[]}
    rows.push(row)
    for(const m of text.matchAll(/(?:function|class|const)\s+([A-Z]\w*)\b/g)){add(names,m[1],path);row.components.push(m[1])}
    for(const m of text.matchAll(/<([A-Z]\w*)\b/g))add(uses,m[1],path)
    for(const m of text.matchAll(/\bimport\b[^;'"]*['"]([^'"]+)['"]/g))row.imports.push(m[1])
    for(const m of text.matchAll(/(\w+)\??:\s*boolean\b/g))row.booleanProps.push(m[1])
    for(const m of text.matchAll(/\b(cva|cn|clsx|twMerge)\s*\(/g))row.utilityCalls.push(m[1])
    for(const m of text.matchAll(/\b(variants|compoundVariants|defaultVariants)\s*:/g))row.variants.push(m[1])
    if(text.trim().length>30)add(bodies,hash(text.replace(/\s+/g,' ').trim()),path)
    if(ast){
      try{
        if(/\.css$/.test(path)){
          const tree=require('postcss').parse(text,{from:path})
          row.declarations=0
          tree.walkDecls(()=>row.declarations++)
          row.parser='postcss'
        }else if(/\.[cm]?[jt]sx?$/.test(path)){
          const ts=require('typescript'),tree=ts.createSourceFile(path,text,ts.ScriptTarget.Latest,true)
          row.parser='typescript'
          row.syntaxErrors=tree.parseDiagnostics.length
          row.jsx=0
          function visit(node){
            if(ts.isJsxOpeningElement(node)||ts.isJsxSelfClosingElement(node))row.jsx++
            ts.forEachChild(node,visit)
          }
          visit(tree)
        }else if(/\.html?$/.test(path)){
          const doc=require('parse5').parse(text)
          row.parser='parse5'
          row.elements=0
          function walk(n){if(n.tagName)row.elements++;n.childNodes?.forEach(walk)}
          walk(doc)
        }else if(/\.scss$/.test(path)){
          const tree=require('postcss-scss').parse(text)
          row.parser='postcss-scss'
          row.declarations=0
          tree.walkDecls(()=>row.declarations++)
        }else if(/\.vue$/.test(path)){
          const result=require('@vue/compiler-sfc').parse(text,{filename:path})
          row.parser='@vue/compiler-sfc'
          row.syntaxErrors=result.errors.length
          row.styleBlocks=result.descriptor.styles.length
        }else if(/\.svelte$/.test(path)){
          const tree=require('svelte/compiler').parse(text)
          row.parser='svelte/compiler'
          row.styleBlocks=Number(!!tree.css)
        }else if(/\.astro$/.test(path)){
          const result=await require('@astrojs/compiler').parse(text)
          row.parser='@astrojs/compiler'
          row.syntaxErrors=result.diagnostics.length
        }else row.fallback='Embedded styles and literal classes only.'
      }catch{row.fallback='PARTIAL · Parser unavailable or source invalid.'}
    }
    if(row.booleanProps.length>=4)row.review='Check whether mutually exclusive states need a variant.'
  }
  return {rows,components:[...names].map(([name,paths])=>({name,paths,duplicate:paths.length>1,uses:uses.get(name)||[]})),similarFiles:[...bodies.values()].filter(a=>a.length>1),limits:'Review reuse candidates before merging. Imports, types and dynamic classes can change runtime behavior.'}
}
function batch(ctx){
  const {args,command,collect,local,read,save,folder,state,hash,take,print}=ctx
  const restore=command==='restore',apply=take('--apply')
  if(!args.length||args.slice(restore?1:0).some(a=>a.startsWith('--')||!a.endsWith('.css'))||restore&&args.length<2)throw Error('Select individual CSS sheets. For restore, give the backup folder first.')
  const backup=restore?args.shift():null
  const files=collect(args)
  if(files.length!==args.length)throw Error('Choose unique files.')
  const entries=files.map(file=>{
    const {path,text}=file,info=lstatSync(local(path))
    if(info.nlink!==1||!info.isFile()||!args.some(a=>resolve(a)===resolve(path))||hash(text)!==hash(readFileSync(local(path))))throw Error('Select ordinary UTF-8 files.')
    const id=hash(path)
    let source,changes
    if(restore){
      const data=JSON.parse(read(backup+'/'+id+'.json'))
      if(data.path!==path||data.after!==hash(text)||hash(data.original)!==data.before||!/^(\s*:root\s*\{\s*(?:--[a-z][a-z0-9-]*\s*:\s*[^;{}]+;\s*)+\}\s*)$/.test(data.original))throw Error('Backup mismatch or sheet changed.')
      source=data.original
    }else ({source,changes}=repair([file],state))
    return {id,path,original:text,source,changes,before:hash(text),after:hash(source)}
  })
  const before=audit(files,state),after=audit(entries.map(e=>({path:e.path,text:e.source})),state)
  if(apply){
    if(!restore){
      const dir=folder()
      for(const {source,...record} of entries)save(join(dir,record.id+'.json'),record)
    }
    const done=[]
    try{
      for(const e of entries){
        if(hash(readFileSync(local(e.path)))!==e.before)throw Error('File changed during review.')
        done.push(e)
        writeFileSync(local(e.path),e.source)
      }
      const checked=collect(args)
      if(checked.some((f,i)=>hash(f.text)!==entries[i].after)||JSON.stringify(audit(checked,state).counts)!==JSON.stringify(after.counts))throw Error('Post-write verification failed.')
    }catch(error){for(const e of done)writeFileSync(local(e.path),e.original);throw error}
  }
  print({apply,before:before.counts,after:after.counts,files:entries.map(({path,changes,before,after})=>({path,changes,before,after}))})
}
export async function projectTool(ctx){
  const {args,command,option,design,check,state,collect,save,folder,take,print,hash}=ctx
  if(command==='batch'||command==='restore')return batch(ctx)
  if(command==='create')return (await import('./create.mjs')).create(ctx)
  if(command==='architecture'){
    const ast=take('--ast')
    if(!args.length||args.some(x=>x.startsWith('--')))throw Error('Choose source files.')
    const files=collect(args)
    return print({...await architecture(files,hash,ast),styles:audit(files,state).structure})
  }
  if(command==='lite'){
    const task=option('--task','current area')
    check(0)
    const current=next(state)
    return print({task,scope:design.scope,next:current?questionLine(current):design.answers.migration==='preserve'?'Preserve the existing design. Apply no new defaults.':design.notes.length?design.notes:'Read the relevant guide. Implement one approved change, then verify it.',resume:state,stop:!!current||!design.ready||!!design.notes.length})
  }
  check(0)
  const dir=folder()
  const targets={codex:'AGENTS.md',claude:'CLAUDE.md',gemini:'GEMINI.md',cursor:'.cursor/rules/gogh.mdc',copilot:'.github/copilot-instructions.md',windsurf:'.windsurf/rules/gogh.md',cline:'.clinerules/gogh.md',roo:'.roo/rules/gogh.md',opencode:'AGENTS.md'}
  for(const [agent,file] of Object.entries(targets)){
    const path=join(dir,agent,file)
    mkdirSync(dirname(path),{recursive:true})
    save(path,(agent==='cursor'?'---\nalwaysApply: true\n---\n':agent==='windsurf'?'---\ntrigger: always_on\n---\n':'')+'# Gogh\n\nFor web UI work in this project, read .gogh/SKILL.md and resume the scoped decision record. Run node .gogh/scripts/gogh.mjs lite when available. Ask only the next unanswered question in US English. Wait for approval. Preserve existing libraries and WCAG 2.2 AA. Verify changed files and disclose untested behavior. Install globally only on explicit request.\n')
  }
  print(targets)
}

