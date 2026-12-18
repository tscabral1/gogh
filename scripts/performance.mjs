// Local review thresholds. These never override project styling or authorize edits.
export const performanceDefaults=Object.freeze({
  imageBytes:512*1024,fontBytes:128*1024,scriptBytes:300*1024,styleBytes:100*1024,
  pageBytes:2*1024*1024,listItems:100,lcpMs:2500,cls:0.1
})
export function performanceBudget(values={}){
  if(!values||typeof values!=='object'||Array.isArray(values))throw Error('Use a flat performance budget object.')
  for(const [key,value] of Object.entries(values)){
    if(!Object.hasOwn(performanceDefaults,key)||!Number.isFinite(value)||value<0||key!=='cls'&&!Number.isSafeInteger(value))
      throw Error('Invalid performance limit: '+key)
  }
  return {...performanceDefaults,...values}
}
export function assetType(path){
  const name=path.split(/[?#]/)[0]
  if(/\.(?:png|jpe?g|webp|avif|gif|svg|bmp|ico)$/i.test(name))return 'image'
  if(/\.(?:woff2?|otf|ttf|eot)$/i.test(name))return 'font'
  if(/\.(?:mp4|mov|webm|wav|mp3|ogg)$/i.test(name))return 'media'
  if(/\.(?:[cm]?[jt]sx?)$/i.test(name))return 'script'
  if(/\.(?:css|scss|less)$/i.test(name))return 'style'
  if(/\.(?:html?|astro|svelte|vue)$/i.test(name))return 'document'
  return 'other'
}
export function binaryAsset(path){
  return ['image','font','media'].includes(assetType(path))
}
const perfAdvice={
  image:'Check rendered dimensions, responsive sources and compression at the required quality.',
  font:'Check language coverage and licensed subsets. Keep the approved family, weights and fallback behavior.',
  script:'Inspect the production bundle and unused code. Split optional routes or features only where safe.',
  style:'Inspect production CSS for unused rules. Retain dynamic states, focus styles and both themes.'
}
const perfLimits='Lab or source evidence only. Confirm the production build and real user data. No field Core Web Vitals or INP verdict.'
function performanceAttrs(tag){
  const attrs=new Map()
  for(const m of tag.matchAll(/\s+([:\w-]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|(\{[^}]*\})|([^\s>]+)))?/g)){
    const name=m[1].toLowerCase()
    if(!attrs.has(name))attrs.set(name,m[2]??m[3]??m[4]??m[5]??'')
  }
  return attrs
}
// Line evidence uses short descriptions, never the full tag, source URL or inline data.
export function performanceSignals(text,path,budget,emit){
  const src=text.replace(/<!--[\s\S]*?-->|\/\*[\s\S]*?\*\/|^[ \t]*\/\/[^\n]*/gm,s=>s.replace(/[^\r\n]/g,' '))
  const seen=new Set(),libraries=new Set()
  const match=(index,rule,detail,fix)=>emit(index,rule,detail,fix)
  for(const m of src.matchAll(/<(img|link|script|video)\b(?:[^>"']|"[^"]*"|'[^']*')*>/gi)){
    const tag=m[0],type=m[1].toLowerCase()
    const attrs=performanceAttrs(tag)
    const has=k=>attrs.has(k)&&!/^\{(?:false|null|undefined)\}$/.test(attrs.get(k))
    const value=k=>(attrs.get(k)||'').trim().toLowerCase()
    const resource=attrs.get(type==='link'?'href':'src')
    const rel=value('rel'),high=value('fetchpriority')==='high'||has('priority')
    if(type==='img'){
      if(!has('width')||!has('height')||!value('width')||!value('height'))match(m.index,'size','Image without both dimensions','Reserve the rendered aspect ratio with dimensions or verified CSS.')
      if(value('loading')==='lazy'&&high)match(m.index,'priority-conflict','Lazy image with high priority','Use eager loading for the confirmed primary image. Defer only noncritical media.')
      if(has('srcset')&&/\d+w\b/.test(value('srcset'))&&!has('sizes'))match(m.index,'image-sizes','Width descriptors without sizes','Set sizes to match the responsive layout.')
    }
    if(type==='script'&&resource&&(!value('type')||/javascript|ecmascript/.test(value('type')))&&!has('defer')&&!has('async')&&!has('nomodule'))
      match(m.index,'blocking-script','Classic external script without async or defer','Check parser blocking and dependency order before changing delivery.')
    if(type==='video'&&value('preload')==='auto'&&!has('autoplay'))match(m.index,'media-preload','Full video preload requested','Check whether metadata or a poster is sufficient until playback.')
    if(type==='link'&&rel==='preload'&&value('as')==='font'&&!has('crossorigin'))
      match(m.index,'font-preload','Font preload without crossorigin','Match the font request mode so the browser can reuse the preload.')
    if(resource&&!/[{}]/.test(resource)&&(type==='script'||type==='link'&&['stylesheet','preload'].includes(rel))){
      const k=JSON.stringify([type,rel,value('as'),value('media'),value('type'),has('nomodule'),resource])
      if(seen.has(k))match(m.index,'duplicate-reference','Repeated '+(rel||type)+' reference','Verify repeated tags, bundle imports and actual network requests before removing anything.')
      const library=type==='script'&&resource.split(/[?#]/)[0].split('/').pop().match(/^(react-dom|react|vue|jquery|lodash|echarts|chart(?:\.js)?|d3|bootstrap|lucide)(?:[.-](?:\d[\d.]*|production|bundle|global|umd|min))*\.js$/i)?.[1]?.toLowerCase()
      if(library&&libraries.has(library)&&!seen.has(k)&&!has('nomodule'))
        match(m.index,'library-candidate','Multiple script names match '+library,'Verify versions, module fallbacks and bundle contents before deduplicating.')
      if(library&&!has('nomodule'))libraries.add(library)
      seen.add(k)
    }
  }
  for(const m of src.matchAll(/@font-face\s*\{([^{}]*)\}/gi)){
    const definition=m[1].trim().replace(/\s+/g,' ')
    if(seen.has(definition))match(m.index,'duplicate-font','Identical font-face declarations','Check face ranges and media conditions. Keep required languages and weights.')
    seen.add(definition)
  }
  for(const m of src.matchAll(/@font-face\s*\{([^{}]*)\}/gi))if(!/\bfont-display\s*:/i.test(m[1]))
    match(m.index,'font-display','Font face without an explicit loading strategy','Check text visibility, fallback metrics and the approved font-loading policy.')
  for(const m of src.matchAll(/@import\s+(?:url\(|["'])/gi))match(m.index,'css-import','Stylesheet import','Check the delivered CSS for a serial request chain. Build-time imports may already be resolved.')
  for(const m of src.matchAll(/\btransition(?:-property)?\s*:\s*([^;{}]+)/gi)){
    if(/(?:^|[,\s])(?:width|height|left|top|right|bottom|padding|margin|font-size|gap)(?:[-\w]*)(?:\s|,|$)/i.test(m[1]))
      match(m.index,'layout-transition','Transition may trigger layout','Profile the animation. Preserve approved states, layout and reduced motion.')
  }
  for(const m of src.matchAll(/@keyframes\s+[\w-]+\s*\{((?:[^{}]|\{[^{}]*\})*)\}/gi))
    if(/\b(?:width|height|top|left|right|bottom|margin|padding|gap|font-size)\s*:/i.test(m[1]))match(m.index,'layout-animation','Keyframes change layout properties','Measure layout cost and avoid unnecessary animation.')
  for(const m of src.matchAll(/data:(?:image|font)\/[\w.+-]+;base64,[a-z0-9+/=]{10924,}/gi))
    match(m.index,'inline-asset','Large embedded image or font','Check independent caching and the offline requirement before externalizing an asset.')
  for(const m of src.matchAll(/<(ul|ol|tbody)\b[^>]*>([\s\S]*?)<\/\1\s*>/gi)){
    const count=(m[2].match(m[1].toLowerCase()==='tbody'?/<tr\b/gi:/<li\b/gi)||[]).length
    if(count>budget.listItems)match(m.index,'long-list',count+' static items','Measure list rendering. Consider the approved pagination pattern and preserve keyboard navigation.')
  }
}
function perfFinding(path,rule,detail,fix,line=null){
  return {path,line,rule,detail,fix,priority:'P2',status:'REVIEW'}
}
function assetCheck(findings,path,type,bytes,budget){
  const threshold=budget[type+'Bytes']
  if(threshold!==undefined&&bytes>threshold){
    if(findings.length>=1000)throw Error('Narrow the selection to review fewer findings.')
    findings.push(perfFinding(path,'large-'+type,bytes+' bytes exceeds '+threshold,perfAdvice[type]))
  }
}
export function inspectPerformance(files,settings={}){
  const budget=performanceBudget(settings)
  if(!Array.isArray(files)||!files.length||files.length>500)throw Error('Choose 1 to 500 source files or assets.')
  const findings=[],inventory=[],notes=[],paths=new Set()
  const repeated=new Map()
  let totalBytes=0,sourceBytes=0,partial=false
  for(const file of files){
    const {path,text}=file,type=assetType(path)
    if(!path||/[\r\n]/.test(path)||paths.has(path)||type==='other')throw Error('Choose supported files with unique paths.')
    paths.add(path)
    const bytes=file.bytes??(typeof text==='string'?new TextEncoder().encode(text).length:NaN)
    if(!Number.isSafeInteger(bytes)||bytes<0)throw Error('Missing file size.')
    totalBytes+=bytes
    const read=!binaryAsset(path)&&typeof text==='string'&&bytes<=1048576&&!text.includes('\0')
    inventory.push({path,type,bytes,inspection:read?'source':'size only'})
    assetCheck(findings,path,type,bytes,budget)
    if(!read){
      if(!binaryAsset(path)){partial=true;notes.push('Source not inspected: '+path)}
      continue
    }
    if((sourceBytes+=bytes)>8388608)throw Error('Split text sources into batches of up to 8 MiB.')
    if(['script','style'].includes(type)&&text.trim()){
      if(repeated.has(text))findings.push(perfFinding(path,'duplicate-source','Identical source in '+repeated.get(text),'Confirm both files ship on the same route. Keep only required copies.'))
      else repeated.set(text,path)
    }
    const lines=[0]
    for(const m of text.matchAll(/\n/g))lines.push(m.index+1)
    performanceSignals(text,path,budget,(index,rule,detail,fix)=>{
      if(findings.length>=1000)throw Error('Narrow the selection to review fewer findings.')
      let lo=0,hi=lines.length
      while(lo+1<hi){const mid=(lo+hi)>>1;if(lines[mid]<=index)lo=mid;else hi=mid}
      findings.push(perfFinding(path,rule,detail,fix,lo+1))
    })
  }
  if(findings.length>1000)throw Error('Narrow the selection to review fewer findings.')
  inventory.sort((a,b)=>b.bytes-a.bytes||a.path.localeCompare(b.path))
  findings.sort((a,b)=>a.path.localeCompare(b.path)||a.line-b.line)
  return {mode:'files',budget,inventory,totalBytes,findings,partial,notes,
    limits:'Raw file sizes are not page transfer sizes. Network timing, stability and execution remain untested. '+perfLimits}
}

// Installed before navigation. Keep only aggregate observations, never page text.
export function startPerformance(){
  performance.setResourceTimingBufferSize(3000)
  const values={lcpMs:null,cls:null,longTasks:null,longTaskMs:null,largestTag:null,largestLazy:false,overflow:false}
  performance.addEventListener('resourcetimingbufferfull',()=>{values.overflow=true})
  let first=-Infinity,last=-Infinity,sum=0
  const observers=[]
  function watch(type,process){
    if(!PerformanceObserver.supportedEntryTypes.includes(type))return false
    const observer=new PerformanceObserver(list=>list.getEntries().forEach(process))
    observer.observe({type,buffered:true})
    observers.push([observer,process])
    return true
  }
  watch('largest-contentful-paint',entry=>{
    values.lcpMs=Math.round(entry.startTime)
    values.largestTag=entry.element?.localName||null
    values.largestLazy=entry.element?.loading==='lazy'
  })
  if(watch('layout-shift',entry=>{
    if(entry.hadRecentInput)return
    if(entry.startTime-last>=1000||entry.startTime-first>=5000){first=entry.startTime;sum=0}
    last=entry.startTime
    sum+=entry.value
    values.cls=Math.max(values.cls,sum)
  }))values.cls=0
  if(watch('longtask',entry=>{values.longTasks++;values.longTaskMs+=Math.round(entry.duration)})){
    values.longTasks=0
    values.longTaskMs=0
  }
  window.__goghPerfSample=()=>{
    for(const [observer,process] of observers)observer.takeRecords().forEach(process)
    const nav=performance.getEntriesByType('navigation')[0]
    const paint=performance.getEntriesByName('first-contentful-paint')[0]
    const resources=[nav,...performance.getEntriesByType('resource')].filter(Boolean)
    const assets=resources.filter(r=>/^https?:/i.test(r.name)).map(r=>({
      path:new URL(r.name).pathname.slice(0,240),initiator:r.initiatorType,bytes:r.transferSize,encoded:r.encodedBodySize,decoded:r.decodedBodySize,
      durationMs:Math.round(r.duration),blocking:r.renderBlockingStatus==='blocking'
    }))
    const images=[...document.images].map((img,index)=>{
      const box=img.getBoundingClientRect()
      return {index:index+1,width:Math.round(box.width),intrinsic:img.naturalWidth,lazy:img.loading==='lazy',
        visible:box.top<innerHeight&&box.bottom>0&&box.width>0&&box.height>0,loaded:img.complete&&img.naturalWidth>0}
    })
    const lists=[...document.querySelectorAll('ol,ul,tbody')].map(n=>n.children.length)
    return {...values,assets,images,maxItems:lists.reduce((a,b)=>Math.max(a,b),0),nodes:document.getElementsByTagName('*').length,
      devicePixelRatio,observedMs:Math.round(performance.now()),fonts:[...document.fonts].filter(f=>f.status==='loaded').length,
      ttfbMs:nav?.responseStart?Math.round(nav.responseStart):null,fcpMs:paint?Math.round(paint.startTime):null,
      loadMs:nav?.loadEventEnd?Math.round(nav.loadEventEnd):null,inpMs:null}
  }
}

export function summarizePerformance(samples,settings={}){
  const budget=performanceBudget(settings),findings=[],notes=[]
  let partial=false
  for(const run of samples){
    const id=run.width+'px / '+run.network
    const flag=(rule,detail,fix)=>findings.push(perfFinding(id,rule,detail,fix))
    if(run.error){partial=true;notes.push(id+' — '+run.error);continue}
    if(run.blocked||run.failures||run.overflow||run.fontTimeout){
      partial=true
      notes.push(id+' — '+run.blocked+' blocked requests, '+run.failures+' failed responses. Check resource limits and font loading.')
    }
    run.transferBytes=run.assets.reduce((total,a)=>total+a.bytes,0)
    run.requests=run.assets.length
    run.assets.sort((a,b)=>b.bytes-a.bytes)
    for(const a of run.assets){
      const type=assetType(a.path)
      assetCheck(findings,id+' '+a.path,type==='other'?({img:'image',script:'script',css:'style',link:'other'})[a.initiator]||type:type,a.encoded,budget)
    }
    if(run.assets.some(a=>a.bytes===0))notes.push(id+' — Some transfer sizes are zero. Check caching and timing access.')
    if(run.assets.some(a=>a.blocking&&a.initiator==='script'))flag('blocking-script','Render-blocking script reported by Chromium.','Review the script dependency order and critical rendering path.')
    if(run.transferBytes>budget.pageBytes)flag('page-transfer',run.transferBytes+' observed bytes exceeds '+budget.pageBytes,'Inspect the largest requests and verify compressed production delivery.')
    if(run.lcpMs===null||run.cls===null||run.fcpMs===null){partial=true;notes.push(id+' — One or more paint or layout metrics are UNTESTED.')}
    if(run.lcpMs!==null&&run.lcpMs>budget.lcpMs)flag('late-paint','LCP '+run.lcpMs+' ms exceeds '+budget.lcpMs+' ms. Element: '+(run.largestTag||'unknown'),'Check server response, resource discovery and render delay.')
    if(run.largestLazy)flag('lazy-lcp','The LCP element was lazy-loaded.','Verify the primary image and avoid delaying its request.')
    if(run.cls!==null&&run.cls>budget.cls)flag('layout-shift','Observed CLS '+run.cls.toFixed(4)+' exceeds '+budget.cls,'Reserve space for images and asynchronous content. Check font fallback metrics.')
    if(run.longTasks===null)notes.push(id+' — Long task observation UNTESTED.')
    if(run.longTasks>0)flag('long-tasks',run.longTasks+' long tasks totaling '+run.longTaskMs+' ms.','Profile main-thread work. Split expensive tasks without changing interaction behavior.')
    if(run.maxItems>budget.listItems)flag('long-list',run.maxItems+' children in a list or table body.','Check the approved pagination or incremental rendering pattern.')
    for(const image of run.images){
      if(image.visible&&image.lazy&&!run.largestLazy)flag('lazy-visible','Image '+image.index+' is lazy-loaded inside the initial viewport.','Confirm visibility and avoid delaying above-the-fold media.')
      if(image.visible&&!image.loaded)flag('visible-image','Image '+image.index+' was unavailable at sampling.','Verify its source, loading priority and reserved space.')
      if(image.width>0&&image.intrinsic>2*image.width*run.devicePixelRatio)
        flag('oversized-image','Image '+image.index+' is '+image.intrinsic+' CSS px intrinsic, displayed at '+image.width+' px.','Check responsive image selection, pixel density and zoom requirements.')
    }
  }
  if(!samples.length||samples.every(r=>r.error))partial=true
  return {mode:'browser',budget,samples,findings,notes,partial,
    limits:'Cold local snapshots through the sampling cutoff. Transfer sizes include estimated headers. Asset checks use encoded body sizes. INP is UNTESTED without real interactions. '+perfLimits}
}
export function performanceSummary(report,short=false){
  const display=(value,unit='')=>value==null?'UNTESTED':value+unit
  const lines=['# Performance review — '+report.mode+(report.scope?' / '+report.scope:''),report.findings.length+(report.findings.length===1?' item':' items')+' to review.'+(report.partial?' Partial inspection.':'')]
  if(report.mode==='files'){
    lines.push(report.inventory.length+' files, '+report.totalBytes+' bytes on disk.')
    for(const a of report.inventory.slice(0,short?3:10))lines.push('- '+a.path+' · '+a.bytes+' B · '+a.inspection)
  }else for(const r of report.samples){
    if(r.error)continue
    lines.push('## '+r.width+'px / '+r.network+' · '+r.observedMs+' ms observed',
      'TTFB '+display(r.ttfbMs,' ms')+' · FCP '+display(r.fcpMs,' ms')+' · LCP '+display(r.lcpMs,' ms')+' · CLS '+display(r.cls?.toFixed(4)),
      r.requests+' requests · '+r.transferBytes+' B transferred · '+display(r.longTasks)+' long tasks')
    if(!short)for(const a of r.assets.slice(0,5))lines.push('- '+a.path+' · '+a.bytes+' B · '+a.durationMs+' ms')
  }
  if(report.coverage){
    lines.push('## Desktop startup coverage')
    for(const kind of ['scripts','styles']){
      const entries=report.coverage[kind]
      lines.push(kind+' sampled: '+entries.length)
      for(const item of entries.slice(0,short?1:5))lines.push('- '+item.path+' · '+item.unusedUnits+' / '+item.totalUnits+' source units unused at startup')
    }
  }
  const shown=short?report.findings.slice(0,5):report.findings
  for(const f of shown)lines.push('REVIEW '+f.rule+' · '+f.path+(f.line?':'+f.line:'')+' · '+f.detail+'\n'+f.fix)
  if(shown.length<report.findings.length)lines.push('See the full report for the remaining matches.')
  lines.push(...report.notes.slice(0,short?4:report.notes.length))
  if(short&&report.notes.length>4)lines.push((report.notes.length-4)+' additional notes in the full report.')
  lines.push(report.limits)
  return lines.join('\n')
}
