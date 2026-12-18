import {createRequire} from 'node:module'
import {join} from 'node:path'
import {readFileSync,writeFileSync,statSync} from 'node:fs'
import {createHash} from 'node:crypto'
const runtime=createRequire(join(process.cwd(),'package.json'))
const digest=data=>createHash('sha256').update(data).digest('hex')
const save=(path,data)=>writeFileSync(path,data,{flag:'wx'})
export const stressCases=['long','rtl','empty','many','numbers','errors','images','offline','slow','contrast','zoom']
function simulate(mode){
  const all=s=>[...document.querySelectorAll(s)].slice(0,150)
  const text='Internationalisierung und Barrierefreiheit · Jonathan Alexander Montgomery · '+ 'W'.repeat(58)
  let changes=0
  if(mode==='rtl'){document.documentElement.dir='rtl';changes++}
  if(mode==='zoom'){document.documentElement.style.fontSize='200%';changes++}
  if(['rtl','long','numbers'].includes(mode)){
    for(const el of all(mode==='numbers'?'td,dd,output,[data-amount]':'h1,h2,h3,p,button,label,li,th,td,a')){
      const node=[...el.childNodes].find(n=>n.nodeType===3&&n.textContent.trim())
      if(node){node.textContent=mode==='numbers'?['0','−12,345,678.90','€ 999.999.999,99','—'][changes%4]:mode==='rtl'?'تأكيد المعلومات الشخصية وتفاصيل الدفع':text;changes++}
    }
  }
  if(['empty','many'].includes(mode))for(const list of all('tbody,ul,ol').slice(0,4)){
    const first=list.firstElementChild
    if(!first)continue
    if(mode==='empty')list.replaceChildren()
    else if(first.querySelectorAll('*').length<50&&!first.querySelector('script,iframe,object,embed'))for(let i=0;i<100;i++)list.append(first.cloneNode(true))
    else continue
    changes++
  }
  if(mode==='errors')for(const el of all('input:not([type=hidden]),textarea,select')){
    const message=document.createElement('p')
    message.textContent=text
    el.after(message);el.setAttribute('aria-invalid','true');changes++
  }
  if(mode==='images')for(const el of all('img')){
    el.removeAttribute('srcset');el.src='data:image/png;base64,AA==';changes++
  }
  return changes
}
function measure({fonts,colors,radii,spacing}){
  const findings=[],actions=[],groups=new Map(),parents=new Set(),samples=[]
  const round=Math.round
  const nodes=document.querySelectorAll('body *')
  let examined=0,truncated=nodes.length>6000
  function locator(el){
    const parts=[]
    while(el&&el!==document.body){
      let i=1
      for(let n=el.previousElementSibling;n;n=n.previousElementSibling)i++
      parts.unshift(':nth-child('+i+')');el=el.parentElement
    }
    return 'body>'+parts.join('>')
  }
  function flag(rule,el,detail,fix){
    if(findings.length>=250){truncated=true;return}
    const b=el.getBoundingClientRect()
    findings.push({rule,target:locator(el),rect:[b.x+scrollX,b.y+scrollY,b.width,b.height].map(round),detail,fix,status:'REVIEW'})
  }
  if(document.documentElement.scrollWidth>innerWidth+1)flag('overflow',document.body,'Page extends beyond viewport.','Locate the widest child and verify reflow.')
  const visible=el=>el.getClientRects().length&&(!el.checkVisibility||el.checkVisibility({opacityProperty:true,visibilityProperty:true}))
  const paint=document.createElement('canvas').getContext('2d',{willReadFrequently:true})
  function hex(value){
    if(!paint||!CSS.supports('color',value))return
    paint.clearRect(0,0,1,1)
    paint.fillStyle='transparent'
    paint.fillStyle=value
    paint.fillRect(0,0,1,1)
    const data=paint.getImageData(0,0,1,1).data
    if(data[3]===255)return '#'+Array.from(data.slice(0,3),c=>c.toString(16).padStart(2,'0')).join('')
  }
  const cache=new Map()
  function toHex(s){
    if(!cache.has(s))cache.set(s,hex(s))
    return cache.get(s)
  }
  const allowed=new Set(colors.map(x=>x.toLowerCase().replace(/^#(.)(.)(.)$/,'#$1$1$2$2$3$3')))
  for(let i=0;i<Math.min(6000,nodes.length);i++){
    const el=nodes[i]
    if(!visible(el)||el.closest('svg,script,style,template'))continue
    const b=el.getBoundingClientRect(),s=getComputedStyle(el),tag=el.localName
    if(!b.width||!b.height||b.width<=1&&b.height<=1)continue
    const text=[...el.childNodes].some(n=>n.nodeType===3&&n.textContent.trim())
    const action=el.matches('button,a[href],input,textarea,select,[role=button]')
    const box=action||text||el.matches('section,main,article,form,nav,dialog')
    if(!box)continue
    examined++
    if(action){
      const key=el.getAttribute('data-gogh-action')||el.id
      const label=el.getAttribute('aria-label')||el.textContent.trim()
      if(key||label)actions.push([tag,key||label])
      if(el.parentElement)parents.add(el.parentElement)
    }
    if(allowed.size){
      for(const prop of ['backgroundColor','borderTopColor']){
        if(prop==='borderTopColor'&&!parseFloat(s.borderTopWidth))continue
        const color=toHex(s[prop])
        if(color&&!allowed.has(color))flag('surface-color',el,prop+' '+color,'Verify theme roles and the approved palette.')
      }
    }
    if(s.boxShadow!=='none'&&[...s.boxShadow.matchAll(/(-?[\d.]+)px/g)].some(m=>Math.abs(+m[1])>32))
      flag('elevation',el,s.boxShadow.slice(0,140),'Check the approved shadow and elevation role.')
    if(/gradient\(/.test(s.backgroundImage))flag('gradient',el,'Rendered gradient.','Check explicit authorization for this scope.')
    if(text||action){
      if(parseFloat(s.fontSize)<12)flag('small-type',el,s.fontSize,'Check the approved text role and readable size.')
      const family=s.fontFamily.split(',')[0].trim().replace(/["']/g,'')
      if(fonts.length&&!fonts.some(f=>f.toLowerCase()===family.toLowerCase())&&!el.closest('pre,code,kbd,samp'))flag('family',el,'Unexpected computed font family.','Verify the approved type role and font loading.')
      const color=toHex(s.color)
      if(color&&allowed.size&&!allowed.has(color))flag('text-color',el,color,'Verify the text role, theme, contrast and approved palette.')
      if((el.scrollWidth>el.clientWidth+1&&/hidden|clip/.test(s.overflowX)||el.scrollHeight>el.clientHeight+1&&/hidden|clip/.test(s.overflowY))&&el.clientWidth)
        flag('clipped',el,'Text extends past the visible box.','Verify wrapping and access to full content.')
    }
    if((b.right<=0||b.left>=innerWidth)&&!el.closest('[inert],[aria-hidden=true]'))flag('off-screen',el,'Outside viewport horizontally.','Check intentional carousel and navigation states.')
    if(action){
      const radius=parseFloat(s.borderTopLeftRadius)
      if(radii.length&&radius&&!radii.includes(radius)&&radius<Math.min(b.width,b.height)/2)flag('radius',el,s.borderTopLeftRadius,'Compare with approved component radii.')
      if(spacing.length&&[s.paddingTop,s.paddingInlineStart].some(x=>parseFloat(x)>0&&!spacing.includes(parseFloat(x))))flag('padding',el,s.padding,'Verify component padding and touch area.')
    }
    if(el.matches('article,section,li')&&(s.boxShadow!=='none'||parseFloat(s.borderTopWidth)>0)){
      const key=el.parentElement
      if(!groups.has(key))groups.set(key,[])
      groups.get(key).push(el)
    }
    if(el.matches('main,section,article')&&Math.max(parseFloat(s.paddingTop),parseFloat(s.paddingBottom))>innerHeight*.4)
      flag('large-space',el,s.padding,'Check intentional whitespace at this height.')
    if(samples.length<200)samples.push({target:locator(el),tag,rect:[b.x+scrollX,b.y+scrollY,b.width,b.height].map(round),role:el.getAttribute('role')||tag,fontSize:s.fontSize,color:s.color,background:s.backgroundColor,border:s.borderTopColor,shadow:s.boxShadow.slice(0,128),weight:s.fontWeight,height:s.lineHeight,tracking:s.letterSpacing,transform:s.transform,opacity:s.opacity,filter:s.filter,radius:s.borderRadius,padding:s.padding})
  }
  for(const [el,items] of groups)if(items.length>=6)flag('repeated-panels',el,items.length+' framed siblings.','Check whether grouping helps scanning or repeats decoration.')
  for(const parent of parents){
    const items=[...parent.children].filter(n=>n.matches('button,a[href],input,select')&&visible(n)).slice(0,24)
    if(items.length<2)continue
    const boxes=items.map(n=>n.getBoundingClientRect()).sort((a,b)=>a.left-b.left)
    if(boxes.some(r=>Math.abs(r.top-boxes[0].top)>10))continue
    const spread=xs=>Math.max(...xs)-Math.min(...xs)
    if(spread(boxes.map(r=>r.top+r.height/2))>2)flag('alignment',parent,'Control centers differ by more than 2px.','Review optical alignment and baselines.')
    if(spread(boxes.map(r=>r.height))>4)flag('control-size',parent,'Neighboring heights vary by more than 4px.','Confirm these controls use the same density.')
    const gaps=boxes.slice(1).map((b,i)=>b.left-boxes[i].right)
    if(gaps.length>=2&&spread(gaps)>3)flag('gap',parent,'Adjacent gaps differ by more than 3px.','Check intentional grouping against the spacing scale.')
  }
  return {examined,truncated,findings,samples,actions}
}
function diffPixels({before,after,tolerance}){
  return Promise.all([before,after].map(src=>new Promise((ok,fail)=>{
    const image=new Image()
    image.onload=()=>ok(image);image.onerror=()=>fail(Error('Invalid PNG.'))
    image.src='data:image/png;base64,'+src
  }))).then(([a,b])=>{
    const canvas=document.createElement('canvas'),w=canvas.width=Math.max(a.width,b.width),h=canvas.height=Math.max(a.height,b.height)
    if(w*h>18000000)throw Error('Compare smaller pages.')
    const ctx=canvas.getContext('2d',{willReadFrequently:true})
    function pixels(img){ctx.clearRect(0,0,w,h);ctx.drawImage(img,0,0);return ctx.getImageData(0,0,w,h)}
    const prev=pixels(a).data,frame=pixels(b),now=frame.data
    let count=0,left=w,top=h,right=0,bottom=0
    const tiles=new Set()
    for(let i=0;i<prev.length;i+=4){
      const x=i/4%w,y=Math.floor(i/4/w)
      if((x<a.width&&y<a.height)!==(x<b.width&&y<b.height)||Math.max(...[0,1,2,3].map(k=>Math.abs(now[i+k]-prev[i+k])))>tolerance){
        count++;left=Math.min(left,x);top=Math.min(top,y);right=Math.max(right,x);bottom=Math.max(bottom,y)
        tiles.add(Math.floor(x/128)+','+Math.floor(y/128))
        now.set([230,0,70,255],i)
      }else now[i+3]=65
    }
    ctx.putImageData(frame,0,0)
    return {pixels:count,percent:count*100/(w*h),bounds:count?[left,top,right,bottom]:null,tiles:[...tiles],image:canvas.toDataURL().split(',')[1]}
  })
}

// Runs only on request in a disposable local preview. No host bindings are exposed.
export function pickLive(tokens){
  return new Promise(resolve=>{
    const host=document.createElement('div')
    host.style.cssText='position:fixed;inset:auto 12px 12px auto;max-width:calc(100vw - 24px);z-index:2147483647'
    const root=host.attachShadow({mode:'open'})
    root.innerHTML='<style>section{box-sizing:border-box;width:min(340px,calc(100vw - 24px));max-height:80vh;overflow:auto;padding:16px;background:white;color:#171717;border:1px solid #525252;border-radius:8px;font:14px/1.6 system-ui}select,button{padding:8px;max-width:100%;min-height:44px;color:inherit;background:white;border:1px solid #525252;border-radius:4px;font:inherit}select{display:block;width:100%;margin:4px 0 10px}button{cursor:pointer;margin:4px}button:disabled{opacity:.55}output{display:block;overflow-wrap:anywhere;margin:8px 0}p{margin:0 0 8px}</style><section aria-label="Gogh inspector"><p>Select a page element. Preview one saved token at a time.</p><label>Property<select id="property"></select></label><label>Approved token<select id="token"></select></label><output id="detail" aria-live="polite"></output><button id="preview" disabled>Try</button><button id="accept" disabled>Save proposal</button><button id="cancel">Cancel</button></section>'
    document.body.append(host)
    const get=id=>root.getElementById(id)
    let element,selector,original,proposal
    const properties=['color','background-color','border-radius','gap','padding','font-family','font-size','margin']
    for(const prop of properties)get('property').add(new Option(prop,prop))
    const tokenNames=Object.keys(tokens).sort()
    function clear(){
      if(element){
        if(original===null)element.removeAttribute('style')
        else element.setAttribute('style',original)
      }
      get('accept').disabled=true
      proposal=null
    }
    function describe(){
      clear()
      const prop=get('property').value
      get('token').replaceChildren()
      for(const key of tokenNames){
        const value=element?getComputedStyle(element).getPropertyValue('--'+key).trim():tokens[key]
        if(value&&CSS.supports(prop,value))get('token').add(new Option(key+' · '+value.slice(0,60),key))
      }
      if(!element)return
      get('preview').disabled=!get('token').length
      get('detail').textContent=selector+' · '+prop+' '+getComputedStyle(element).getPropertyValue(prop)+(get('token').length?'':' · No compatible variables loaded.')
      element.style.setProperty('outline','2px solid #d41456','important')
    }
    function select(event){
      if(event.composedPath().includes(host))return
      event.preventDefault();event.stopImmediatePropagation()
      clear()
      element=event.target
      original=element.getAttribute('style')
      const unique=[element.id&&'#'+element.id,...[...element.classList].map(c=>'.'+c)].find(s=>s&&/^[.#][a-zA-Z_][\w-]*$/.test(s)&&document.querySelectorAll(s).length===1)
      const path=[]
      if(!unique)for(let el=element;el&&el.parentElement;el=el.parentElement)path.unshift(':nth-child('+([...el.parentElement.children].indexOf(el)+1)+')')
      selector=unique||['html',...path].join(' > ')
      describe()
    }
    function finish(value){
      clear()
      window.removeEventListener('click',select,true)
      window.removeEventListener('keydown',escape,true)
      host.remove()
      resolve(value)
    }
    function escape(e){if(e.key==='Escape')finish(null)}
    window.addEventListener('click',select,true)
    window.addEventListener('keydown',escape,true)
    get('property').onchange=describe
    get('token').onchange=clear
    get('preview').onclick=()=>{
      clear()
      const prop=get('property').value,key=get('token').value
      const before=getComputedStyle(element).getPropertyValue(prop)
      element.style.setProperty(prop,'var(--'+key+')')
      requestAnimationFrame(()=>{
        if(!element.isConnected||get('property').value!==prop||get('token').value!==key)return
        const after=getComputedStyle(element).getPropertyValue(prop)
        get('detail').textContent=selector+' · '+before+' → '+after
        proposal={selector,prop,key,before,after}
        get('accept').disabled=before===after
      })
    }
    get('accept').onclick=()=>finish(proposal)
    get('cancel').onclick=()=>finish(null)
    describe()
  })
}

import {devices,replay,motionReview,accessibleReview,spacingReview,criteria} from './journey.mjs'
export async function visual(address,design,{dir,baseline,local,quick,stress,mask=[],threshold=0,tolerance=8,inspect,edit,live,engine="chromium",device,journey,motion="reduce"}){
  const url=new URL(address)
  if(!['localhost','127.0.0.1','[::1]'].includes(url.hostname)||!['http:','https:'].includes(url.protocol)||url.username||url.password)throw Error('Use a trusted local preview.')
  if(!['chromium','firefox','webkit'].includes(engine)||device&&!Object.hasOwn(devices,device)||!['reduce','no-preference'].includes(motion))throw Error('Unknown browser, device or motion preference.')
  if(journey&&(!Array.isArray(journey.steps)||!journey.steps.length||journey.steps.length>20||stress||inspect))throw Error('Supply 1 to 20 steps for visual or verify.')
  const profile=devices[device]
  const widths=profile?[profile[0]]:quick?[320,1280]:[320,375,390,430,768,1024,1280,1440,1920]
  const config={widths,engine,device,motion,journey:journey?digest(JSON.stringify(journey)):null,mask,route:digest(url.pathname+url.search+url.hash),scope:design.scope}
  function read(name){
    const path=local(baseline+'/'+name)
    if(statSync(path).size>24000000)throw Error('Oversized baseline.')
    return readFileSync(path)
  }
  const old=baseline?JSON.parse(read('visual.json')):null
  if(baseline&&(!old?.approved||old.partial||JSON.stringify(config)!==JSON.stringify(old.config)))throw Error('Use an approved baseline with matching route, widths, scope and masks.')
  let browser
  try{
    const driver=runtime('playwright')[engine]
    browser=await driver.launch({headless:!live}).catch(e=>{if(engine!=='chromium')throw e;return driver.launch({channel:'chrome',headless:!live})})
  }catch{throw Error('UNTESTED · Install Playwright and the requested browser locally: '+engine)}
  const report={config,approved:false,partial:false,threshold,tolerance,runs:[],policy:design.enabled?'scoped':'general',notes:design.notes}
  try{
    const blank=await browser.newPage()
    const matrix=inspect?[[1280,'light','inspect']]:widths.flatMap(width=>['light','dark'].map(theme=>[width,theme,'normal']))
    if(stress)for(const mode of stressCases)for(const width of profile?widths:[320,1280])matrix.push([width,'light',mode])
    for(const [width,theme,mode] of matrix){
      const id=width+'-'+theme+'-'+mode
      const ctx=await browser.newContext({viewport:{width,height:profile?.[1]||900},hasTouch:profile?.[2]??(width<768),locale:'en-US',timezoneId:'UTC',colorScheme:theme,
        forcedColors:mode==='contrast'?'active':'none',reducedMotion:motion,serviceWorkers:'block',acceptDownloads:false})
      const run={id,width,theme,mode,blocked:0,failed:0,findings:[]}
      report.runs.push(run)
      try{
        await ctx.route('**/*',route=>{
          const request=route.request()
          if(new URL(request.url()).origin===url.origin&&['GET','HEAD'].includes(request.method()))return route.continue()
          run.blocked++;return route.abort()
        })
        if(ctx.routeWebSocket)await ctx.routeWebSocket('**/*',s=>s.close())
        const page=await ctx.newPage()
        page.setDefaultTimeout(9000)
        await page.clock.setFixedTime(new Date('2025-01-15T12:00:00Z'))
        if(mode==='slow'){
          const cdp=await ctx.newCDPSession(page)
          await cdp.send('Network.enable')
          await cdp.send('Network.emulateNetworkConditions',{offline:false,latency:200,downloadThroughput:200000,uploadThroughput:90000})
        }
        page.on('response',r=>{if(r.status()>=400)run.failed++})
        page.on('requestfailed',r=>{if(new URL(r.url()).origin===url.origin)run.failed++})
        const response=await page.goto(url.href,{timeout:25000,waitUntil:'load'})
        if(!response?.ok()||new URL(page.url()).origin!==url.origin)throw Error('Preview failed.')
        await page.waitForTimeout(250)
        if(!await page.evaluate(()=>Promise.race([document.fonts.ready.then(()=>true),new Promise(r=>setTimeout(()=>r(false),4000))])))throw Error('Font timeout.')
        if(mode==='offline'){await ctx.setOffline(true);await page.waitForTimeout(300)}
        if(journey)await replay(page,journey.steps,run,digest,mask)
        const changes=await page.evaluate(simulate,mode)
        if(!changes&&['long','numbers','errors','images','empty','many'].includes(mode))run.skipped='No applicable fixture targets.'
        if(live){
          const pick=await page.evaluate(pickLive,design.tokens)
          if(!pick){run.skipped='Selection canceled.';continue}
          if(!/^(?:[.#][a-zA-Z_][\w-]*|html(?: > :nth-child\(\d+\))*)$/.test(pick.selector)||
            !['color','background-color','border-radius','gap','padding','font-family','font-size','margin'].includes(pick.prop)||
            !Object.hasOwn(design.tokens,pick.key)||!/^[a-z0-9-]+$/.test(pick.key))throw Error('Invalid selection.')
          inspect=pick.selector
          edit=inspect+' { '+pick.prop+': var(--'+pick.key+'); }'
          run.proposal=edit
          if(dir)save(join(dir,'proposal.css'),edit+'\n')
        }
        if(inspect){
          const target=page.locator(inspect)
          if(await target.count()!==1||!await target.isVisible())throw Error('Choose one visible element.')
          run.inspection=await target.evaluate(el=>Object.fromEntries(['color','background-color','border-radius','font-family','font-size','padding','gap','margin','box-shadow','line-height'].map(k=>[k,getComputedStyle(el).getPropertyValue(k)])))
          await target.evaluate(el=>el.style.outline='2px solid #d41456')
          if(edit){
            const match=edit.match(/\{ ([\w-]+): var\(--([\w-]+)\)/)
            if(!match||!await target.evaluate((el,[prop,key])=>{
              const value=getComputedStyle(el).getPropertyValue('--'+key).trim()
              return Boolean(value)&&CSS.supports(prop,value)
            },match.slice(1)))throw Error('Missing or incompatible token.')
            await page.addStyleTag({content:edit})
            run.after=await target.evaluate((el,keys)=>Object.fromEntries(keys.map(k=>[k,getComputedStyle(el).getPropertyValue(k)])),Object.keys(run.inspection))
          }
        }
        run.motion=await page.evaluate(motionReview)
        if(run.motion.active)run.motion.frameSample=await page.evaluate(()=>new Promise(resolve=>{
          const times=[]
          const finish=()=>resolve({frames:times.length,slowIntervals:times.slice(1).filter((t,i)=>t-times[i]>34).length})
          const tick=t=>{times.push(t);if(times.length<12)requestAnimationFrame(tick);else finish()}
          requestAnimationFrame(tick)
          setTimeout(finish,600)
        }))
        await page.evaluate(()=>Promise.all(document.getAnimations().map(a=>{try{a.finish()}catch{a.pause()}})))
        const measured=await page.evaluate(measure,{fonts:design.fonts||[],colors:design.colors||[],radii:design.radii||[],spacing:design.spacing||[]})
        const accessibility=await page.evaluate(accessibleReview)
        if(mode==='zoom'||mode==='normal')accessibility.push(...await page.evaluate(spacingReview))
        if(page.locator('body').ariaSnapshot)run.accessibilityTreeHash=digest(await page.locator('body').ariaSnapshot())
        measured.findings.push(...run.findings,...run.motion.issues,...accessibility)
        if(run.motion.truncated)report.partial=true
        const {actions,...rest}=measured
        Object.assign(run,rest,{actions:actions.map(x=>digest(JSON.stringify(x)))})
        if(!run.examined||run.blocked||run.failed||run.truncated)report.partial=true
        if(dir||baseline){
          const masks=mask.map(selector=>page.locator(selector))
          for(const m of masks)if(!await m.count())throw Error('Mask missing.')
          if(await page.evaluate(()=>document.documentElement.scrollWidth*document.documentElement.scrollHeight)>18000000)throw Error('Page too large.')
          const png=await page.screenshot({fullPage:true,animations:'disabled',mask:masks})
          if(dir)save(join(dir,id+'.png'),png)
          run.sha256=digest(png)
          if(old&&mode==='normal'){
            const before=read(id+'.png')
            if(old.runs.find(r=>r.id===id)?.sha256!==digest(before))throw Error('Baseline checksum failed.')
            const {image,...difference}=await blank.evaluate(diffPixels,{before:before.toString('base64'),after:png.toString('base64'),tolerance})
            if(dir)save(join(dir,id+'-before.png'),before)
            if(dir)save(join(dir,id+'-diff.png'),Buffer.from(image,'base64'))
            const past=old.runs.find(r=>r.id===id)
            const original=new Map(past.samples.map(s=>[s.target,s]))
            const semantic=[]
            for(const sample of run.samples){
              const prior=original.get(sample.target)
              const fields=prior?Object.keys(sample).filter(k=>JSON.stringify(prior[k])!==JSON.stringify(sample[k])):['added']
              if(fields.length)semantic.push({target:sample.target,fields})
              original.delete(sample.target)
            }
            for(const target of original.keys())semantic.push({target,fields:['removed']})
            const states=(run.steps||[]).flatMap((step,i)=>{
              const prev=past.steps?.[i]
              const behavior=JSON.stringify(prev?.state)!==JSON.stringify(step.state)
              return behavior||step.sha256!==prev?.sha256?[{step:i+1,behavior,pixels:step.sha256!==prev?.sha256}]:[]
            })
            run.diff={...difference,semantic,states,treeChanged:past.accessibilityTreeHash!==run.accessibilityTreeHash,changed:difference.percent>threshold||!!states.length}
          }
        }
      }catch(e){
        report.partial=true
        run.error='UNTESTED · '+(/^(?:Missing or incompatible token|Font timeout|Mask missing|Page too large|Baseline checksum failed|Preview failed|Choose one visible element)\.$/.test(e.message)?e.message:'Check page, selectors, timing and browser support.')
      }finally{
        if(run.failed||run.blocked)report.partial=true
        await ctx.close()
      }
    }
    for(const run of report.runs.filter(r=>r.mode==='normal'&&!r.error)){
      const wide=report.runs.find(r=>r.theme===run.theme&&r.width===1280&&r.mode==='normal')
      if(run.width>=768||!wide?.actions)continue
      for(const [index,key] of wide.actions.entries())if(!run.actions.includes(key))run.findings.push({rule:'missing-action',target:'Desktop control '+(index+1),detail:'No matching visible action.',fix:'Verify the mobile equivalent, including collapsed menus.',status:'REVIEW'})
    }
  }finally{await browser.close()}
  for(const run of report.runs){
    if(run.diff)run.diff.status=run.diff.changed?'REVIEW':'WITHIN TOLERANCE'
    for(const item of run.findings)item.wcag=criteria[item.rule]
    for(const item of run.findings)item.priority=['journey-assertion','missing-action','off-screen','clipped','overflow','small-type'].includes(item.rule)?'P1':'P2'
  }
  report.changes=report.runs.filter(r=>r.diff?.changed).length
  report.matches=report.runs.reduce((n,r)=>n+r.findings.length,0)
  if(dir){
    save(join(dir,'visual.json'),JSON.stringify(report,null,2))
    const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;')
    save(join(dir,'index.html'),'<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Gogh visual review</title><style>body{font:16px/1.6 system-ui;max-width:88rem;margin:auto;padding:1rem}img{max-width:100%;vertical-align:top}div{display:flex;gap:1rem}a{min-width:0;flex:1}li{overflow-wrap:anywhere}</style><h1>Gogh visual review</h1>'+report.runs.map(r=>'<section><h2>'+r.id+'</h2>'+esc(r.error||r.skipped||(r.diff?r.diff.percent.toFixed(3)+'% changed':'') )+'<div>'+(r.error?'':(r.diff?['-before','','-diff']:['']).map(x=>'<a href="'+r.id+x+'.png">'+(x||'Current')+'<img alt="'+r.id+'" src="'+r.id+x+'.png"></a>').join(''))+'</div><ul>'+r.findings.map(f=>'<li>'+esc([f.rule,f.target,f.rect,f.detail,f.fix].join(' · '))+'</li>').join('')+'</ul></section>').join(''))
  }
  return report
}

