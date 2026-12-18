const assert=require('node:assert/strict')
const {chromium}=require('playwright')
;(async()=>{
 const {bindSwitch}=await import('../dist/.gogh/scripts/switch.mjs')
 const {contrast}=await import('../scripts/contrast.mjs')
 const b=await chromium.launch({channel:'chrome'})
 try {
 for(const [width,touch] of [[320,true],[768,true],[1024,false],[1200,true]]){
 const p=await b.newPage({offline:true,hasTouch:touch,viewport:{width,height:600},reducedMotion:'reduce'})
 await p.setContent('<label class="gogh-switch gogh-target"><span>Alerts</span><input type="checkbox" role="switch"></label><div role="alert"></div>')
 for(const name of ['neutral','surface-colors','typography','spacing','motion','controls','switch'])await p.addStyleTag({path:require.resolve('../dist/.gogh/references/'+name+'.css')})
 await p.addScriptTag({content:bindSwitch.toString()})
 await p.evaluate(()=>bindSwitch(document.querySelector('input'),()=>new Promise((resolve,reject)=>{window.finish=resolve;window.fail=reject}),()=>document.querySelector('[role=alert]').textContent='Error saving'))
 const sw=p.getByRole('switch',{name:'Alerts'})
 const label=p.locator('label')
 assert.ok((await label.boundingBox()).height>=(touch?48:44))
 const desktop=width>=1024
 const size=desktop?18:20
 const state=()=>sw.evaluate(e=>{
  const s=getComputedStyle(e),before=getComputedStyle(e,'::before')
  const hex=c=>'#'+c.match(/\d+/g).map(n=>(+n).toString(16).padStart(2,'0')).join('').toUpperCase()
  return [e.offsetWidth,e.offsetHeight,parseFloat(before.width),hex(s.backgroundColor),hex(before.backgroundColor),new DOMMatrix(before.transform).m41]
 })
 for(const theme of ['light','dark']){
  const light=theme==='light'
  await p.evaluate(t=>{document.documentElement.dataset.theme=t;document.querySelector('[role=alert]').textContent=''},theme)
  const check=async(on,track,thumb,enabled=true)=>{
   assert.deepEqual(await state(),[desktop?40:44,desktop?22:24,size,track,thumb,on?size:0])
   if(enabled)assert.ok(contrast(track,thumb).meets3)
  }
  await check(false,'#737373',light?'#FFFFFF':'#0A0A0A')
  if(touch)await p.locator('span').tap();else await p.locator('span').click()
  await check(true,light?'#171717':'#FAFAFA',light?'#FFFFFF':'#171717')
  await p.evaluate(()=>window.finish())
  await sw.press('Space')
  assert.ok(!(await sw.isChecked()))
  await p.evaluate(()=>window.fail())
  assert.equal(await p.getByRole('alert').textContent(),'Error saving')
  assert.ok(await sw.isChecked())
  await sw.evaluate(e=>e.disabled=true)
  await check(true,light?'#E5E5E5':'#404040',light?'#A3A3A3':'#737373',false)
  await sw.evaluate(e=>e.disabled=false)
  await sw.press('Space');await p.evaluate(()=>window.finish())
 }
 await p.emulateMedia({reducedMotion:'no-preference'})
 assert.equal(await sw.evaluate(e=>getComputedStyle(e,'::before').transitionDuration),'0.15s')
 console.log(width,'OK')
 await p.close()
 }
 }finally{await b.close()}
})()
