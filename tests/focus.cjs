const {chromium}=require('playwright')
const assert=require('node:assert/strict')
;(async()=>{
  const browser=await chromium.launch({channel:'chrome'})
  try {
    const page=await browser.newPage({offline:true})
    await page.setContent(`<style>body{padding:12px}button,input{margin:8px;border-radius:6px}</style>
      <button id="open" onclick="document.querySelector('dialog').showModal()">Open</button>
      <button disabled>Disabled</button><input id="field">
      <button id="action">Save</button>
      <dialog><form method="dialog"><button id="close">Close</button></form></dialog>`)
    await page.addStyleTag({path:require.resolve('../dist/.gogh/references/controls.css')})
    const check=async (id,visible=true)=>{
      const [actual,width,offset,style,color]=await page.evaluate(()=>{
        const e=document.activeElement,s=getComputedStyle(e)
        return [e.id,s.outlineWidth,s.outlineOffset,s.outlineStyle,s.outlineColor]
      })
      assert.equal(actual,id)
      if(!visible) return assert.equal(style,'none')
      assert.deepEqual([width,offset,style],['2px','2px','solid'])
      assert.notEqual(color,'rgba(0, 0, 0, 0)')
    }
    for(const width of [375,768,1440]){
      await page.setViewportSize({width,height:800})
      await page.click('#action')
      await check('action',false)
      await page.click('#field')
      await page.keyboard.type('Gogh')
      await check('field')
      await page.keyboard.press('Shift+Tab')
      await check('open')
      await page.keyboard.press('Enter')
      await check('close')
      await page.keyboard.press('Escape')
      await check('open')
      await page.keyboard.press('Tab')
      await check('field')
      console.log(width,'OK')
    }
  } finally {await browser.close()}
})()
