const {chromium}=require('playwright')
const assert=require('node:assert/strict')
;(async()=>{
 const {popoverStep}=await import('../dist/.gogh/scripts/popover.mjs')
 const b=await chromium.launch({channel:'chrome'})
 try{
 const p=await b.newPage({offline:true})
 await p.setContent('<button id="trigger">Edit</button><div hidden data-gogh-surface="popover" data-gogh-general><section><h2 data-popover-title>Edit name</h2><input aria-label="Name"></section><section>Help</section><button hidden>Discard</button></div><button id="other">Other</button>')
 for(const f of ['neutral','typography','spacing','surface-colors','text-colors','surfaces','borders','radius','shadows','motion','popover'])await p.addStyleTag({path:require.resolve('../dist/.gogh/references/'+f+'.css')})
 await p.addScriptTag({content:popoverStep.toString()})
 await p.evaluate(()=>{
 const box=document.querySelector('div'),field=box.querySelector('input'),discard=box.querySelector('button')
 let state='closed'
 function act(action){
  state=popoverStep(state,action)
  box.hidden=state==='closed'
  discard.hidden=state!=='confirm'
  field.hidden=state==='confirm'
  if(box.hidden){
   if(action!=='outside')trigger.focus()
  }else if(state==='confirm')discard.focus()
  else field.focus()
 }
 trigger.onclick=()=>act('trigger')
 field.oninput=()=>{state=popoverStep(state,'edit')}
 discard.onclick=()=>act('discard')
 document.onkeydown=e=>{if(e.key==='Escape'&&!box.hidden)act('Escape')}
 other.onclick=()=>act('outside')
 })
 for(const theme of ['light','dark']){
 await p.evaluate(t=>document.documentElement.dataset.theme=t,theme)
 await p.focus('#trigger')
 await p.keyboard.press('Enter')
 const box=p.locator('div')
 assert.deepEqual(await box.evaluate(e=>{const s=getComputedStyle(e);return [s.width,s.padding,s.borderRadius,s.transitionProperty,s.transitionDuration]}),['280px','16px','8px','opacity','0.2s'])
 await p.keyboard.press('Tab')
 assert.equal(await p.evaluate(()=>document.activeElement.id),'other')
 await p.click('#other')
 assert.ok(await box.isHidden())
 assert.equal(await p.evaluate(()=>document.activeElement.id),'other')
 await p.click('#trigger')
 await p.fill('input','Draft')
 await p.keyboard.press('Escape')
 assert.ok(await p.getByText('Discard').isVisible())
 await p.keyboard.press('Escape')
 assert.equal(await p.inputValue('input'),'Draft')
 await p.click('#trigger')
 await p.getByText('Discard').click()
 assert.equal(await p.evaluate(()=>document.activeElement.id),'trigger')
 console.log(theme,'OK')
 }
 }finally{await b.close()}
})()
