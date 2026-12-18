const assert=require('node:assert/strict')
const {chromium}=require('playwright')
;(async()=>{
 const {counter}=await import('../dist/.gogh/scripts/counter.mjs')
 const b=await chromium.launch({channel:'chrome'})
 try{
 const p=await b.newPage({offline:true,viewport:{width:320,height:600}})
 await p.setContent('<html data-theme="light"><form><label for="f">Text</label><textarea id="f" aria-describedby="hint" style="display:block"></textarea><div class="gogh-feedback"><p id="hint" class="gogh-field-helper">Up to 10 characters</p><span class="gogh-counter" aria-hidden="true"></span></div><button>Send</button></form><textarea id="source">12345678901</textarea></html>')
 for(const f of ['neutral','semantic-colors','text-colors','spacing','typography','counter'])await p.addStyleTag({path:require.resolve('../dist/.gogh/references/'+f+'.css')})
 await p.addScriptTag({content:counter.toString()})
 await p.evaluate(()=>{
   const f=document.querySelector('#f'), el=document.querySelector('span')
   window.sent=false
   const update=()=>{
     const c=counter({used:f.value.length,limit:10,mandatory:true,kind:'technical'})
     el.textContent=c.text
     el.dataset.visible=c.visible
     el.dataset.tone=c.tone
     return c
   }
   f.oninput=update
   f.form.onsubmit=e=>{e.preventDefault();window.sent=!update().blocked}
   update()
 })
 const f=p.locator('#f'),meter=p.locator('span')
 for(const theme of ['light','dark']){
   await p.evaluate(t=>{document.documentElement.dataset.theme=t;window.sent=false},theme)
   await f.fill('1234567')
   const top=(await p.locator('button').boundingBox()).y
   assert.equal(await meter.isVisible(),false)
   await f.fill('12345678')
   assert.equal(await meter.isVisible(),true)
   await p.locator('#source').selectText()
   await p.keyboard.press('Control+c')
   await f.focus()
   await p.keyboard.press('Control+a')
   await p.keyboard.press('Control+v')
   assert.equal(await f.inputValue(),'12345678901')
   assert.equal(await meter.innerText(),'11 / 10')
   await p.click('button')
   assert.equal(await p.evaluate(()=>window.sent),false)
   await f.focus()
   await p.keyboard.press('End')
   await p.keyboard.press('Backspace')
   assert.equal(await meter.innerText(),'10 / 10')
   assert.equal(await meter.getAttribute('data-tone'),'warning')
   assert.equal((await p.locator('button').boundingBox()).y,top)
   await p.click('button')
   assert.equal(await p.evaluate(()=>window.sent),true)
   console.log(theme,'OK')
 }
 }finally{await b.close()}
})()
