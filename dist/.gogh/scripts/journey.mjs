export const devices={phone:[390,844,true],tablet:[768,1024,true],landscape:[844,390,true],hybrid:[1280,800,true],desktop:[1440,900,false]}
export async function replay(page,steps,run,digest,mask){
  run.steps=[]
  page.setDefaultTimeout(3000)
  try{
    for(const {action,selector,value} of steps){
      const item={action,status:'UNTESTED'}
      run.steps.push(item)
      const target=selector?page.locator(selector):null
      if(action==='back')await page.goBack()
      else if(action==='forward')await page.goForward()
      else if(action==='press'&&!target)await page.keyboard.press(value)
      else if(action==='url')await page.waitForURL(url=>url.pathname===value)
      else if(action==='upload')await target.setInputFiles({name:'fixture.txt',mimeType:'text/plain',buffer:Buffer.from('fixture')})
      else if(['click','hover','focus','check','uncheck','blur'].includes(action))await target[action]()
      else if(['press','fill','selectOption'].includes(action))await target[action](value)
      else if(['visible','hidden'].includes(action))await target.waitFor({state:action})
      else if(action==='text'?await target.innerText()!==value:
        action==='value'?await target.inputValue()!==value:
        action==='focused'?!await target.evaluate(el=>el===document.activeElement):
        action==='invalid'?!await target.evaluate(el=>el.matches(':invalid,[aria-invalid=true]')):true)throw Error('Unmet assertion.')
      if(action==='focused'){
        const visible=await target.evaluate(el=>{const r=el.getBoundingClientRect();return el.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))})
        if(!visible)run.findings.push({rule:'focus-obscured',target:'Step '+run.steps.length,detail:'Focused center obscured.',fix:'Check scrolling and overlays.',status:'REVIEW'})
      }
      item.status='PASS'
      item.state=await page.evaluate(()=>Array.from(document.querySelectorAll('dialog,[aria-expanded],input,select,[aria-selected],button')).slice(0,80).map(el=>[el.tagName,el===document.activeElement,el.disabled,el.checked,el.open,el.getAttribute('aria-expanded'),el.getAttribute('aria-selected'),!!el.getClientRects().length]))
      item.sha256=digest(await page.screenshot({animations:'disabled',mask:mask.map(s=>page.locator(s))}))
    }
  }catch(error){
    const item=run.steps.at(-1)
    if(item&&['text','value','focused','invalid','url','visible','hidden'].includes(item.action)){
      item.status='FAIL'
      run.findings.push({rule:'journey-assertion',target:'Step '+run.steps.length,detail:'Expected state not observed.',fix:'Check the fixture and reproduce this interaction.',status:'FAIL'})
    }
    throw error
  }finally{page.setDefaultTimeout(9000)}
}
export function motionReview(){
  const timings=[],issues=[]
  for(const el of Array.from(document.querySelectorAll('body *')).slice(0,1000)){
    const s=getComputedStyle(el)
    const ms=v=>Math.max(...v.split(',').map(x=>parseFloat(x)*(x.endsWith('ms')?1:1000)))
    const duration=Math.max(ms(s.transitionDuration),ms(s.animationDuration))
    if(duration<=0)continue
    const index=timings.length
    timings.push({tag:el.localName,duration,transition:s.transitionProperty,easing:s.transitionTimingFunction,animationCurve:s.animationTimingFunction,iterations:s.animationIterationCount,origin:s.transformOrigin})
    if(duration>500||s.animationIterationCount==='infinite'||(matchMedia('(prefers-reduced-motion: reduce)').matches&&duration>100&&/transform|all|translate/.test(s.transitionProperty)))
      issues.push({rule:'motion-review',target:'Motion '+(index+1),detail:'Check duration, repetition and reduced motion.',fix:'Verify functional need and the approved motion policy.',status:'REVIEW'})
  }
  return {timings,issues,active:document.getAnimations().length,truncated:document.querySelectorAll('body *').length>1000}
}
export const criteria={'focus-obscured':'2.4.11',focus:'2.4.7',overflow:'1.4.10',contrast:'1.4.3',target:'2.5.8',alt:'1.1.1',label:'3.3.2',keyboard:'2.1.1',tabindex:'2.4.3',zoom:'1.4.4','heading-order':'1.3.1','motion-review':'2.2.2'}
export function spacingReview(){
  const style=document.createElement('style')
  const boxes=()=>new Set(Array.from(document.querySelectorAll('p,h1,h2,h3,label,button,li,summary,a')).slice(0,500).filter(el=>{
    const s=getComputedStyle(el)
    return el.clientWidth&&((el.scrollWidth>el.clientWidth+1&&/hidden|clip/.test(s.overflowX))||(el.scrollHeight>el.clientHeight+1&&/hidden|clip/.test(s.overflowY)))
  }))
  const before=boxes()
  style.textContent='*{line-height:1.5!important;letter-spacing:.12em!important;word-spacing:.16em!important;transition:none!important}p{margin-bottom:2em!important}'
  document.head.append(style)
  try{
    return [...boxes()].filter(el=>!before.has(el)).map(el=>({rule:'text-spacing',target:el.localName,detail:'Additional clipping with increased text spacing.',fix:'Check flexible heights and wrapping under WCAG 1.4.12.',status:'REVIEW'}))
  }finally{style.remove()}
}
export function accessibleReview(){
  const issues=[]
  for(const el of Array.from(document.querySelectorAll('[aria-labelledby],[aria-describedby],[aria-controls],button,a[href],input,select,textarea,[role=button]')).slice(0,600)){
    const add=(rule,detail,fix)=>issues.push({rule,target:el.localName,detail,fix,status:'REVIEW'})
    for(const name of ['aria-labelledby','aria-describedby','aria-controls']){
      if(el.hasAttribute(name)&&el.getAttribute(name).trim().split(/\s+/).some(id=>!document.getElementById(id)))add('aria-reference','Missing reference for '+name,'Restore the referenced element.')
    }
    if(!el.getClientRects().length)continue
    if(el.matches('[role=button]:not(button,input)')&&el.tabIndex<0)add('keyboard','Custom button outside the tab order.','Verify keyboard access or use a button.')
    if(el.matches('button,a[href],[role=button],input,select,textarea')&&!(el.innerText?.trim()||el.labels?.length||el.getAttribute('aria-label')||el.getAttribute('aria-labelledby')||el.title||el.querySelector('img[alt]')||el.matches('input[type=submit],input[type=reset]')))add('name','No obvious accessible name.','Inspect the accessibility tree and supply a meaningful name.')
  }
  return issues
}
Object.assign(criteria,{'positive-tabindex':'2.4.3','unnamed-button':'4.1.2','i18n-language':'3.1.1','unstyled-field':'3.3.2','link-purpose':'2.4.4','focus-obscured':'2.4.11','text-spacing':'1.4.12','aria-reference':'4.1.2',name:'4.1.2'})

