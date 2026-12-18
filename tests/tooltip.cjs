const {chromium}=require('playwright')
const assert=require('node:assert/strict')
;(async()=>{
 const {tooltipTiming}=await import('../dist/.gogh/scripts/tooltip.mjs')
 const b=await chromium.launch({channel:'chrome'})
 try{
 const p=await b.newPage({offline:true,viewport:{width:320,height:480}})
 await p.setContent('<button aria-label="Save" aria-describedby="tip" style="position:absolute;top:120px;left:80px;width:100px;height:48px">Save</button><div role="tooltip" id="tip" data-gogh-tooltip data-side="top" style="position:absolute;bottom:368px;left:80px">Save changes</div>')
 for(const f of ['neutral','typography','spacing','radius','shadows','surfaces','motion','tooltip'])await p.addStyleTag({path:require.resolve('../dist/.gogh/references/'+f+'.css')})
 await p.addScriptTag({content:tooltipTiming.toString()})
 await p.evaluate(()=>{
 const trigger=document.querySelector('button'),el=document.querySelector('#tip')
 const tip=tooltipTiming(open=>el.toggleAttribute('data-open',open))
 trigger.onmouseenter=tip.enter;trigger.onmouseleave=tip.exit
 trigger.onfocus=tip.focus;trigger.onblur=tip.blur
 el.onmouseenter=tip.enterTip;el.onmouseleave=tip.exitTip
 document.onkeydown=e=>{if(e.key==='Escape'&&tip.escape())e.stopPropagation()}
 })
 const el=p.locator('#tip')
 for(const theme of ['light','dark']){
 await p.evaluate(t=>document.documentElement.dataset.theme=t,theme)
 const styles=await el.evaluate(e=>{
 const s=getComputedStyle(e)
 return [s.fontSize,s.fontWeight,s.lineHeight,s.padding,s.borderRadius,s.maxInlineSize,s.transitionDuration,s.color,s.backgroundColor]})
 const colors=['rgb(250, 250, 250)','rgb(23, 23, 23)']
 assert.deepEqual(styles,['12px','500','18px','4px 8px','4px','280px','0.15s, 0s',...(theme==='light'?colors:colors.reverse())])
 await p.mouse.move(110,140)
 await el.waitFor({state:'visible',timeout:2000})
 await p.mouse.move(110,116)
 await p.waitForTimeout(350)
 assert.equal(await el.getAttribute('data-open'),'')
 await p.mouse.move(110,100)
 await p.waitForTimeout(350)
 assert.equal(await el.getAttribute('data-open'),'')
 await p.keyboard.press('Escape')
 await el.waitFor({state:'hidden',timeout:1500})
 await p.mouse.move(10,10)
 console.log(theme,'OK')
 }
 await p.emulateMedia({reducedMotion:'reduce'})
 await p.keyboard.press('Tab')
 assert.equal(await el.getAttribute('data-open'),'')
 assert.equal(await el.evaluate(e=>getComputedStyle(e).transitionDuration),'0s, 0s')
 await p.keyboard.press('Escape')
 assert.ok(await p.getByRole('button',{name:'Save'}).evaluate(e=>e===document.activeElement))
 }finally{await b.close()}
})()
