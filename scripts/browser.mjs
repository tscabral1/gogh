// Optional local browser pass. Load dependencies only on request.
import {createRequire} from 'node:module'
import {join} from 'node:path'
import {readFileSync} from 'node:fs'
import {compile} from './engine.mjs'

const requireProject=createRequire(join(process.cwd(),'package.json'))
const widths=[320,375,390,430,768,1024,1280,1440,1920]
function checkPage({fonts,touch}){
  const issues=[],root=document.documentElement
  const controls='button,a[href],input:not([type=hidden]),select,textarea,[role=button],[tabindex="0"]'
  function flag(rule,element,detail,status='REVIEW'){
    const target=element.id?'#'+CSS.escape(element.id):element.localName+':nth-child('+(element.parentElement?[...element.parentElement.children].indexOf(element)+1:1)+')'
    if(issues.length<250) issues.push({rule,target,detail,status})
  }
  if(root.scrollWidth>root.clientWidth+1) flag('overflow',root,root.scrollWidth+'px content in '+root.clientWidth+'px viewport','FAIL')
  const active=[...document.querySelectorAll(controls)]
  for(const el of active){
    const r=el.getBoundingClientRect(),style=getComputedStyle(el)
    if(!r.width||!r.height||style.visibility==='hidden'||el.matches(':disabled')) continue
    const min=touch?48:44
    if(r.width<min-.5||r.height<min-.5) flag('target',el,Math.round(r.width)+' × '+Math.round(r.height)+'px. Check '+min+'px hit area, labels and control exceptions.')
    if(r.right>innerWidth+1||r.left< -1) flag('outside',el,'Check horizontal reachability.')
    const x=r.left+r.width/2,y=r.top+r.height/2
    if(x>=0&&x<innerWidth&&y>=0&&y<innerHeight){
      const top=document.elementFromPoint(x,y)
      if(top&&top!==el&&!el.contains(top)&&!top.contains(el)) flag('covered',el,'Center covered by '+top.localName+'. Verify modal or sticky layers.')
    }
  }
  for(const el of document.querySelectorAll('p,h1,h2,h3,h4,h5,h6,label,button,li,th,td,span')){
    if(!el.clientWidth) continue
    const s=getComputedStyle(el)
    if((el.scrollWidth>el.clientWidth+1&&['clip','hidden'].includes(s.overflowX))||(el.scrollHeight>el.clientHeight+1&&['clip','hidden'].includes(s.overflowY)))
      flag('clipping',el,'Check truncation and access to full text.')
  }
  for(const img of document.images) if(img.complete&&!img.naturalWidth) flag('image',img,'Image failed to load.')
  if(fonts?.length){
    const expected=fonts[1]||fonts[0], actual=getComputedStyle(document.body).fontFamily.split(',')[0].replace(/["']/g,'').trim()
    if(expected.toLowerCase()!==actual.toLowerCase()) flag('font',document.body,'Computed '+actual+', expected '+expected+'.')
    else if(!document.fonts.check('16px "'+expected+'"')||[...document.fonts].some(f=>f.status==='error')) flag('font-load',document.body,'Check font loading and fallbacks.')
  }
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){
    for(const a of document.getAnimations()){
      if(a.effect?.target&&a.playState==='running'&&a.effect.getComputedTiming().endTime>250)
        flag('reduced-motion',a.effect.target,'Review ongoing animation with reduced motion enabled.')
    }
  }
  return {issues,controls:active.length,theme:getComputedStyle(document.body).backgroundColor}
}

// Extract only rendered interface copy from an explicitly selected local preview.
function visibleCopy(){
  const items=[],ignore='script,style,noscript,code,pre,svg,textarea,[contenteditable],[hidden],[aria-hidden=true]'
  let size=0,truncated=false
  function push(role,raw,context){
    const text=(raw||'').replace(/\s+/g,' ').trim()
    if(!text)return
    if(items.length>=1000||size+text.length>250000){truncated=true;return}
    items.push({role,text,context:context.slice(0,240)})
    size+=text.length
  }
  const targets='h1,h2,h3,h4,h5,h6,a,button,label,legend,p,blockquote,summary,figcaption,[role=button],[role=link]'
  for(const el of document.body.querySelectorAll('*')){
    if(truncated)break
    if(el.closest(ignore)||!el.getClientRects().length||getComputedStyle(el).visibility!=='visible')continue
    const role=el.getAttribute('role')||el.localName
    const context=[el,el.parentElement,el.parentElement?.parentElement].map(e=>e?.className||'').join(' ')
    const aria=el.getAttribute('aria-label')
    if(aria)push(role,aria,context)
    if(el.matches('input,textarea')){push('placeholder',el.getAttribute('placeholder'),context);continue}
    if(el.localName==='img'){
      push('alt',el.alt,context)
      if(/logo|client|partner|parceir|socios|customer/i.test(context))push('logo','Logo in a customer or partner section',context)
      continue
    }
    if(el.matches(targets)){
      if(!el.querySelector(ignore+','+targets))push(aria?'named-control':role,el.innerText,context)
      else for(const node of el.childNodes)if(node.nodeType===3)push(role,node.textContent,context)
    }else if(!el.closest(targets)){
      for(const node of el.childNodes)if(node.nodeType===3)push(role,node.textContent,context)
    }
  }
  return {items,truncated}
}

export async function browserAudit(address,state,{quick=false,folder,copyOnly=false,uxOnly=false}={}){
  const url=new URL(address)
  if(!['http:','https:'].includes(url.protocol)||!['localhost','127.0.0.1','[::1]'].includes(url.hostname)||url.username||url.password)
    throw Error('Use a trusted local HTTP preview on localhost or a loopback address.')
  let chromium,axeSource
  try{({chromium}=requireProject('playwright'))}catch{throw Error('Install Playwright locally for browser review. No browser checks ran.')}
  try{axeSource=readFileSync(requireProject.resolve('axe-core/axe.min.js'),'utf8')}catch{}
  const design=compile(state),runs=[],copyFiles=[]
  const browser=await chromium.launch({headless:true}).catch(()=>chromium.launch({channel:'chrome',headless:true}))
  try{
    const snapshot=copyOnly||uxOnly
    for(const width of snapshot?[390,1280]:quick?[320,1280]:widths) for(const theme of snapshot?['light']:['light','dark']){
      const touch=width<1024
      const ctx=await browser.newContext({viewport:{width,height:900},colorScheme:theme,hasTouch:touch,isMobile:touch,
        reducedMotion:theme==='dark'?'reduce':'no-preference',serviceWorkers:'block',acceptDownloads:false})
      const page=await ctx.newPage()
      page.setDefaultTimeout(10000)
      let blocked=0
      const run={width,theme,touch,reducedMotion:theme==='dark',issues:[],axe:'UNTESTED',keyboard:'UNTESTED',layout:'UNTESTED',resize:'UNTESTED'}
      runs.push(run)
      try{
        await ctx.route('**/*',r=>{
          const u=new URL(r.request().url())
          if(u.origin===url.origin&&['GET','HEAD'].includes(r.request().method())) return r.continue()
          blocked++
          return r.abort()
        })
        if(ctx.routeWebSocket) await ctx.routeWebSocket('**/*',socket=>socket.close())
        const response=await page.goto(url.href,{waitUntil:'load',timeout:20000})
        if(!response?.ok()||new URL(page.url()).origin!==url.origin) throw Error('Local page did not load correctly.')
        await page.evaluate(()=>Promise.race([document.fonts.ready,new Promise(r=>setTimeout(r,3000))]))
        if(uxOnly){
          const {text,truncated}=await page.evaluate(()=>{
            const rows=[]
            for(const el of document.querySelectorAll('input,textarea,select,button,a')){
              if(!el.getClientRects().length||getComputedStyle(el).visibility!=='visible'||el.checkVisibility&&!el.checkVisibility({opacityProperty:true}))continue
              if(rows.length===1000)return {text:rows.join('\n'),truncated:true}
              const attrs=[]
              for(const key of ['type','target','disabled','aria-invalid','aria-describedby','aria-errormessage','aria-label','aria-labelledby','aria-busy','aria-disabled','id','placeholder','autocomplete','autofocus','tabindex','href']){
                if(!el.hasAttribute(key))continue
                const raw=el.getAttribute(key)
                const value=['type','target','autocomplete','tabindex','aria-invalid','aria-disabled','aria-busy'].includes(key)?raw.replace(/[^\w -]/g,'').slice(0,64):key==='href'&&raw==='#'?'#':raw?'present':''
                attrs.push(key+'="'+value+'"')
              }
              rows.push('<'+el.localName+' '+attrs.join(' ')+'>')
            }
            return {text:rows.join('\n'),truncated:false}
          })
          copyFiles.push({path:'preview-'+width+'px.html',text,preview:true})
          run.truncated=truncated||!text
          continue
        }
        if(copyOnly){
          const {items,truncated}=await page.evaluate(visibleCopy)
          copyFiles.push({path:'preview-'+width+'px',text:items.map(x=>x.text).join('\n'),rendered:items})
          run.truncated=truncated
          continue
        }
        const result=await page.evaluate(checkPage,{fonts:design.fonts,touch})
        run.issues=result.issues
        run.background=result.theme
        run.layout=run.issues.some(f=>f.status==='FAIL')?'FAIL':run.issues.length?'REVIEW':'PASS'
        if(folder){
          run.screenshot=width+'-'+theme+'.png'
          await page.screenshot({path:join(folder,run.screenshot),fullPage:true,animations:'disabled',timeout:15000})
        }
        if(axeSource){
          try{
            await page.evaluate(axeSource)
            const analysis=await page.evaluate(async()=>{
              const data=await window.axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa','best-practice']}})
              return {passes:data.passes.length,issues:['violations','incomplete'].flatMap(kind=>data[kind].flatMap(row=>row.nodes.map(node=>({
                rule:'axe/'+row.id,target:node.target.join(' '),detail:row.help,help:row.helpUrl,impact:node.impact,
                status:kind==='violations'?'FAIL':'REVIEW'
              }))))}
            })
            run.axe=analysis.issues.some(i=>i.status==='FAIL')?'FAIL':analysis.issues.length?'REVIEW':'PASS'
            run.axePassedRules=analysis.passes
            run.issues.push(...analysis.issues)
          }catch(e){run.axeError=e.message.slice(0,240)}
        }
        if(result.controls){
          run.keyboard='PASS'
          for(let i=0;i<Math.min(result.controls,10);i++){
            await page.keyboard.press('Tab')
            const problem=await page.evaluate(()=>{
              const el=document.activeElement
              if(!el||el===document.body) return 'Check tab order and reachability.'
              const s=getComputedStyle(el),r=el.getBoundingClientRect()
              if(r.bottom<=0||r.top>=innerHeight) return 'Focused control outside viewport.'
              if(parseFloat(s.outlineWidth)<2||s.outlineStyle!=='solid'||parseFloat(s.outlineOffset)<2) return 'Verify the 2px focus outline, offset and accessible alternatives.'
              return ''
            })
            if(problem){
              run.keyboard='REVIEW'
              run.issues.push({rule:'keyboard',target:'Tab '+(i+1),detail:problem,status:'REVIEW'})
              break
            }
          }
        }
        await page.addStyleTag({content:'html {font-size:200% !important}'})
        const resize=await page.evaluate(checkPage,{touch})
        const textIssues=resize.issues.filter(i=>['clipping','overflow'].includes(i.rule))
        run.resize=textIssues.length?'REVIEW':'PASS'
        run.issues.push(...textIssues.map(i=>({...i,rule:'resize/'+i.rule,status:'REVIEW'})))
      }catch(e){run.error=e.message.slice(0,300)}
      finally{run.blockedRequests=blocked;await ctx.close()}
    }
  }finally{await browser.close()}
  if(copyOnly||uxOnly){
    if(!copyFiles.length)throw Error('No preview loaded. Check the local URL or review source files.')
    return {files:copyFiles,partial:runs.some(r=>r.error||r.blockedRequests||r.truncated)}
  }
  const incomplete=runs.some(r=>r.error||r.axe==='UNTESTED'||r.blockedRequests)
  return {scope:design.scope,notes:design.notes,runs,incomplete,open:runs.reduce((n,r)=>n+r.issues.length,0),
    limits:'Local snapshots only. Blocked resources can affect results. Verify actual theme, focus order, dialogs, screen readers, full zoom and all flows manually. No conformance claim.'}
}

// Isolate measurements from screenshots, focus tests, accessibility scans and text resizing.
function coverageRows(entries){
  return entries.filter(entry=>/^https?:/.test(entry.url)&&(entry.source||entry.text)?.length).map(entry=>{
    // V8 reports nested functions and branches. The innermost count wins.
    if(entry.functions){
      const totalUnits=entry.source.length,stack=[]
      let cursor=0,used=0
      function advance(stop){
        if(stack.at(-1)?.count>0)used+=stop-cursor
        cursor=stop
      }
      const blocks=entry.functions.flatMap(fn=>fn.ranges).sort((a,b)=>a.startOffset-b.startOffset||b.endOffset-a.endOffset)
      for(const block of blocks){
        while(stack.length&&stack.at(-1).endOffset<=block.startOffset){
          advance(stack.at(-1).endOffset)
          stack.pop()
        }
        advance(block.startOffset)
        stack.push(block)
      }
      while(stack.length){
        advance(stack.at(-1).endOffset)
        stack.pop()
      }
      return {path:new URL(entry.url).pathname.slice(0,240),totalUnits,unusedUnits:totalUnits-used}
    }
    let end=0,used=0
    for(const range of [...entry.ranges].sort((a,b)=>a.start-b.start)){
      const stop=Math.min(range.end,entry.text.length)
      used+=Math.max(0,stop-Math.max(end,range.start))
      end=Math.max(end,stop)
    }
    return {path:new URL(entry.url).pathname.slice(0,240),totalUnits:entry.text.length,unusedUnits:entry.text.length-used}
  }).sort((a,b)=>b.unusedUnits-a.unusedUnits)
}

export async function measurePreview(address,{slow=false,budget,coverage=false}={}){
  const {startPerformance,summarizePerformance,performanceBudget}=await import('./performance.mjs')
  performanceBudget(budget)
  const url=new URL(address)
  if(!['http:','https:'].includes(url.protocol)||!['localhost','127.0.0.1','[::1]'].includes(url.hostname)||url.username||url.password)
    throw Error('Use a trusted local HTTP preview on a loopback address.')
  let chromium
  try{({chromium}=requireProject('playwright'))}catch{throw Error('Install Playwright locally or review source files offline. No measurements ran.')}
  const browser=await chromium.launch({headless:true}).catch(()=>chromium.launch({channel:'chrome',headless:true}))
  const samples=[]
  let startup=null
  try{
    for(const width of [390,1280])for(const network of ['local',...(slow?['limited']:[]),...(coverage&&width===1280?['coverage']:[])] ){
      const mobile=width===390
      const ctx=await browser.newContext({viewport:{width,height:900},isMobile:mobile,hasTouch:mobile,
        colorScheme:'light',deviceScaleFactor:mobile?2:1,serviceWorkers:'block',acceptDownloads:false})
      const run={width,network,blocked:0,failures:0}
      samples.push(run)
      try{
        const page=await ctx.newPage()
        await ctx.route('**/*',route=>{
          const request=route.request(),target=new URL(request.url())
          if(target.origin===url.origin&&['GET','HEAD'].includes(request.method()))return route.continue()
          run.blocked++
          return route.abort()
        })
        if(ctx.routeWebSocket)await ctx.routeWebSocket('**/*',socket=>socket.close())
        page.on('response',r=>{if(r.status()>=400)run.failures++})
        page.on('requestfailed',r=>{if(new URL(r.url()).origin===url.origin)run.failures++})
        const session=await ctx.newCDPSession(page)
        await session.send('Network.enable')
        await session.send('Network.setCacheDisabled',{cacheDisabled:true})
        if(network==='limited'){
          const profile={latency:150,downloadThroughput:200000,uploadThroughput:93750}
          run.networkProfile=profile
          try{
            await session.send('Network.emulateNetworkConditionsByRule',{offline:false,matchedNetworkConditions:[{urlPattern:'',...profile}]})
          }catch{
            await session.send('Network.emulateNetworkConditions',{offline:false,...profile})
          }
        }
        if(network==='coverage'){
          await page.coverage.startJSCoverage()
          await page.coverage.startCSSCoverage()
        }else await page.addInitScript(startPerformance)
        const response=await page.goto(url.href,{waitUntil:'load',timeout:25000})
        if(!response?.ok()||new URL(page.url()).origin!==url.origin)throw Error('Preview unavailable')
        run.fontTimeout=!await page.evaluate(()=>Promise.race([document.fonts.ready.then(()=>true),new Promise(r=>setTimeout(()=>r(false),3000))]))
        await page.waitForTimeout(1300)
        if(network==='coverage'){
          const [js,css]=await Promise.all([page.coverage.stopJSCoverage(),page.coverage.stopCSSCoverage()])
          startup={scripts:coverageRows(js),styles:coverageRows(css),partial:Boolean(run.blocked||run.failures||run.fontTimeout)}
          samples.pop()
          continue
        }
        const data=await page.evaluate(()=>window.__goghPerfSample())
        Object.assign(run,data)
      }catch{
        run.error='UNTESTED — Could not complete this page load. Check the preview, browser support and request timing.'
      }finally{await ctx.close()}
    }
  }finally{await browser.close()}
  const report=summarizePerformance(samples,budget)
  if(coverage){
    report.coverage=startup
    if(!startup||startup.partial){
      report.partial=true
      report.notes.push('Startup coverage incomplete. Verify the local preview and browser support.')
    }
    if(startup)for(const [group,rows] of [['script',startup.scripts],['style',startup.styles]]){
      for(const item of rows){
        if(item.unusedUnits>=50000&&item.unusedUnits>=item.totalUnits/2)
          report.findings.push({path:item.path,line:null,priority:'P2',status:'REVIEW',rule:'startup-'+group,detail:item.unusedUnits+' source units not used during the desktop sample.',fix:'Exercise user flows, themes and responsive states before deferring or removing code.'})
      }
    }
    report.notes.push('Coverage uses a separate desktop load. Unused UTF-16 source units do not measure transferred bytes or prove dead code.')
  }
  return report
}
