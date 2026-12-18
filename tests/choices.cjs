const assert=require('node:assert/strict')
const {chromium}=require('playwright')
const check=require('../research/icons.json')[0].glyphs.find(g=>g[0]==='check')[3]
;(async()=>{
 const browser=await chromium.launch({channel:'chrome'})
 try {
 for(const [width,touch] of [[320,true],[768,true],[1024,false],[1200,true]]){
 const page=await browser.newPage({offline:true,hasTouch:touch,viewport:{width,height:600},reducedMotion:'reduce'})
 await page.setContent(`<div class="gogh-choices">
 <label class="gogh-choice"><input type="checkbox" aria-describedby="help"><svg aria-hidden="true" data-check viewBox="0 0 24 24">${check}</svg><svg aria-hidden="true" data-mixed viewBox="0 0 24 24"><path stroke="currentColor" stroke-width="2" d="M5 12h14"/></svg><span>Notifications</span><small class="gogh-field-helper" id="help">Receive by email</small></label>
 <label class="gogh-choice"><input type="radio" name="a"><span>A</span></label>
 <label class="gogh-choice"><input type="radio" name="a"><span>B</span></label>
 </div>`)
 for(const file of ['neutral','spacing','surface-colors','text-colors','borders','radius','motion','typography','controls','choices'])await page.addStyleTag({path:require.resolve('../dist/.gogh/references/'+file+'.css')})
 const box=page.getByRole('checkbox'),r=page.getByRole('radio').first(),txt=page.getByText('Notifications')
 const style=(loc,key)=>loc.evaluate((e,k)=>getComputedStyle(e)[k],key)
 for(const theme of ['light','dark']){
 await page.evaluate(t=>document.documentElement.dataset.theme=t,theme)
 const light=theme==='light'
 const size=width<1024?20:18
 for(const item of [box,r]){
 const rect=await item.boundingBox()
 assert.equal(rect.width,size)
 assert.equal(rect.height,size)
 assert.ok((await item.locator('..').boundingBox()).height>=(touch?48:44))
 }
 assert.equal((await txt.boundingBox()).x-(await box.boundingBox()).x,size+8)
 assert.equal((await txt.boundingBox()).x,(await page.locator('#help').boundingBox()).x)
 assert.equal(await style(box,'backgroundColor'),light?'rgb(255, 255, 255)':'rgb(23, 23, 23)')
 if(touch)await txt.tap();else await txt.click()
 assert.ok(await box.isChecked())
 assert.equal(await style(box,'backgroundColor'),light?'rgb(23, 23, 23)':'rgb(250, 250, 250)')
 assert.equal((await page.locator('[data-check]').boundingBox()).width,14)
 await box.evaluate(e=>e.indeterminate=true)
 assert.ok(await page.locator('[data-mixed]').isVisible())
 assert.ok(!(await page.locator('[data-check]').isVisible()))
 await box.evaluate(e=>{e.indeterminate=false;e.disabled=true})
 assert.equal(await style(box,'backgroundColor'),light?'rgb(245, 245, 245)':'rgb(38, 38, 38)')
 assert.ok(await page.locator('[data-check]').isVisible())
 await box.evaluate(e=>e.disabled=false)
 await box.focus()
 assert.ok(await box.evaluate(e=>document.activeElement===e))
 await page.keyboard.press('Space')
 assert.ok(!(await box.isChecked()))
 await r.press('Space')
 assert.ok(await r.isChecked())
 assert.equal(await r.evaluate(e=>getComputedStyle(e,'::before').width),'8px')
 await r.press('ArrowRight')
 assert.ok(await page.getByRole('radio').last().isChecked())
 }
 console.log(width,touch,'OK')
 await page.close()
 }
 }finally{await browser.close()}
})()
