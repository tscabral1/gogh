// Read one explicitly supplied page in clean, temporary contexts.
import {createRequire} from 'node:module'
import {join} from 'node:path'
import {lookup} from 'node:dns/promises'
import {get} from 'node:https'
import {measuredProperties,extractRendered} from './extract.mjs'

const loopback=new Set(['localhost','127.0.0.1','[::1]'])
export function publicAddress(ip){
  const [a,b,c]=ip.split('.').map(Number)
  return /^\d+\.\d+\.\d+\.\d+$/.test(ip)&&a>0&&a<224&&![10,127].includes(a)&&
    !(a===100&&b>=64&&b<=127)&&!(a===169&&b===254)&&!(a===172&&b>=16&&b<=31)&&
    !(a===192&&(b===168||b===0||b===88&&c===99))&&!(a===198&&(b===18||b===19||b===51&&c===100))&&
    !(a===203&&b===0&&c===113)
}
export function referenceTarget(address){
  const url=new URL(address),local=loopback.has(url.hostname)
  if(url.username||url.password||!['https:','http:'].includes(url.protocol)||
    !local&&(url.protocol!=='https:'||url.port||url.hostname.includes(':')||!url.hostname.includes('.')||/\.local\.?$/i.test(url.hostname)))
    throw Error('Use a public HTTPS address on port 443 or a trusted loopback HTTP preview without credentials.')
  return {url,local}
}
// Pin each approved public hostname to a validated address. Do not forward cookies or follow redirects.
async function publicFile(url,addresses){
  if(!addresses.has(url.hostname)){
    if(addresses.size>=12)throw Error('Origin limit')
    addresses.set(url.hostname,lookup(url.hostname,{family:4}).then(({address})=>{
      if(!publicAddress(address))throw Error('Nonpublic host')
      return address
    }))
  }
  const ip=await addresses.get(url.hostname)
  return new Promise((resolve,reject)=>{
    const req=get(url,{agent:false,family:4,lookup:(_,opts,cb)=>cb(null,ip,4),
      headers:{accept:'*/*','user-agent':'Gogh design reference viewer'}},res=>{
      const chunks=[]
      let bytes=0
      if(res.statusCode!==200){res.resume();reject(Error('HTTP '+res.statusCode));return}
      res.on('data',chunk=>{
        bytes+=chunk.length
        if(bytes>4*1024*1024)res.destroy(Error('Resource too large'))
        else chunks.push(chunk)
      })
      res.on('error',reject)
      res.on('end',()=>{
        const headers={}
        for(const key of ['content-type','content-security-policy','access-control-allow-origin','content-encoding','x-content-type-options']){
          if(typeof res.headers[key]==='string')headers[key]=res.headers[key]
        }
        resolve({status:200,headers,body:Buffer.concat(chunks)})
      })
    })
    const timer=setTimeout(()=>req.destroy(Error('Resource timeout')),10000)
    req.on('close',()=>clearTimeout(timer))
    req.on('error',reject)
  })
}

function measure({properties,selector}){
  const notes=new Set(),entries=new Map()
  const container=selector?document.querySelector(selector):document.body
  if(!container)throw Error('No matching container.')
  function take(k,v,role,i){
    if(!v||v.length>512||/^(?:none|normal|auto|0px|0s|rgba\(0, 0, 0, 0\))$/.test(v)&&!k.startsWith('font-')&&k!=='letter-spacing'&&k!=='line-height')return
    const key=JSON.stringify([k,v,role])
    if(entries.has(key))entries.get(key)[4]++
    else if(entries.size<3000)entries.set(key,[k,v,role,i,1])
    else notes.add('Unique observation limit reached.')
  }
  const style=getComputedStyle(document.documentElement)
  for(let i=0;i<Math.min(style.length,3000);i++)if(style[i].startsWith('--'))take(style[i],style.getPropertyValue(style[i]),':root',0)
  function media(sheet){
    try{
      for(const rule of sheet.cssRules){
        if(rule.media?.mediaText)take('media',rule.media.mediaText,'declared',0)
        if(rule.cssRules)media(rule)
      }
    }catch{notes.add('Some stylesheet conditions were unavailable.')}
  }
  for(const sheet of document.styleSheets)media(sheet)
  const walker=document.createTreeWalker(container,NodeFilter.SHOW_ELEMENT)
  let elements=0,index=0
  for(let node=container;node;node=walker.nextNode()){
    if(++index>2500||elements>=500){notes.add('Element sample limit reached.');break}
    const rect=node.getBoundingClientRect()
    if(!rect.width||!rect.height)continue
    const cs=getComputedStyle(node)
    if(cs.visibility!=='visible'||cs.opacity==='0')continue
    elements++
    const role=node.localName
    take('element',role,'rendered',index)
    const text=node.matches('input,select,textarea,button,label,h1,h2,h3,h4,h5,h6,p,a,body')||[...node.childNodes].some(n=>n.nodeType===3&&n.textContent.trim())
    if(text)take('type-sample',[cs.fontFamily,cs.fontSize,'weight '+cs.fontWeight,'line '+cs.lineHeight,'tracking '+cs.letterSpacing].join(' · '),role,index)
    for(const key of properties){
      if(!text&&/^(font-|letter-|line-|text-|color$)/.test(key))continue
      if(!node.closest('svg')&&/^(fill|stroke)$/.test(key))continue
      if(key==='background'||key==='transition'||key==='animation'||key==='transition-property'&&cs.transitionDuration==='0s'||key.startsWith('transition-')&&cs.transitionDuration==='0s'||key.startsWith('animation-')&&cs.animationName==='none')continue
      if(/^border/.test(key)&&!key.includes('radius')&&cs.borderStyle==='none')continue
      if(key==='outline-color'&&cs.outlineStyle==='none')continue
      take(key,cs.getPropertyValue(key),role,index)
    }
  }
  if(!elements)notes.add('No visible elements in the sample.')
  if([...document.fonts].some(font=>font.status==='error'))notes.add('Some font faces failed to load.')
  return {observations:[...entries.values()],notes:[...notes],elements}
}

export async function extractPage(address,state={},options={}){
  const {url,local}=referenceTarget(address)
  const requireProject=createRequire(join(process.cwd(),'package.json'))
  let chromium
  try{({chromium}=requireProject('playwright'))}catch{throw Error('Install Playwright locally or analyze saved CSS and HTML with the offline helper.')}
  const launch={headless:true,chromiumSandbox:true,args:['--disable-background-networking','--disable-quic','--force-webrtc-ip-handling-policy=disable_non_proxied_udp']}
  const browser=await chromium.launch(launch).catch(()=>chromium.launch({...launch,channel:'chrome'}))
  const samples=[],cache=new Map(),addresses=new Map()
  let total=0
  try{
    for(const width of options.quick?[390]:[390,768,1024,1440]){
      for(const theme of options.quick?['light']:['light','dark']){
        const ctx=await browser.newContext({viewport:{width,height:900},colorScheme:theme,hasTouch:width<1024,isMobile:width<1024,
          serviceWorkers:'block',acceptDownloads:false})
        try{
          let blocked=0,failed=0
          if(ctx.routeWebSocket)await ctx.routeWebSocket('**/*',socket=>socket.close())
          await ctx.route('**/*',async route=>{
            const req=route.request(),target=new URL(req.url()),kind=req.resourceType()
            const reject=()=>{blocked++;return route.abort()}
            if(target.username||target.password||req.method()!=='GET'||!['document','stylesheet','font','script','image'].includes(kind))return reject()
            if(kind==='document'&&(target.origin!==url.origin||target.pathname!==url.pathname||target.search!==url.search||req.frame().parentFrame()))return reject()
            if(local)return target.origin===url.origin?route.continue():reject()
            if(target.origin!==url.origin&&!['stylesheet','font'].includes(kind))return reject()
            try{
              if(referenceTarget(target).local||cache.size>=160&&!cache.has(target.href)||total>32*1024*1024)return reject()
              if(!cache.has(target.href))cache.set(target.href,publicFile(target,addresses).then(file=>{
                total+=file.body.length
                if(total>32*1024*1024)throw Error('Resource budget')
                return file
              }))
              await route.fulfill(await cache.get(target.href))
            }catch{failed++;await route.abort().catch(()=>{})}
          })
          let timer
          const timeout=new Promise((_,reject)=>{
            timer=setTimeout(()=>reject(Error('Browser tab creation timed out. Check the local Chromium environment or analyze saved files.')),12000)
          })
          const page=await Promise.race([ctx.newPage(),timeout]).finally(()=>clearTimeout(timer))
          const response=await page.goto(url.href,{waitUntil:'load',timeout:25000}).catch(()=>null)
          if(!response?.ok()||new URL(page.url()).origin!==url.origin)throw Error('Reference unavailable. Check the final URL, access and redirects, or supply saved files.')
          const loaded=await page.evaluate(()=>Promise.race([document.fonts.ready.then(()=>true),new Promise(r=>setTimeout(()=>r(false),3500))]))
          const data=await page.evaluate(measure,{properties:measuredProperties,selector:options.selector}).catch(()=>{throw Error('Could not measure the page. Verify the CSS selector and the visible page.')})
          if(!loaded)data.notes.push('Font loading timed out.')
          if(blocked||failed)data.notes.push(blocked+' blocked requests, '+failed+' unavailable resources. Verify the rendering.')
          samples.push({...data,url:url.origin+url.pathname,view:width+'px '+theme})
        }finally{await ctx.close().catch(()=>{})}
      }
    }
  }finally{await browser.close()}
  return extractRendered(samples,state)
}
