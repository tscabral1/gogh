const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const sizes={
  'button-sm':[40,36,32],button:[48,44,40],'button-lg':[56,52,48],
  input:[48,44,40],select:[48,44,40],search:[48,44,40],
  checkbox:[20,20,18],radio:[20,20,18],'action-icon':[20,20,20],'menu-item':[48,44,40]
}
;(async()=>{
  const browser=await chromium.launch({channel:'chrome'})
  try {
    for(const mode of ['mouse','touch','hybrid']){
      const page=await browser.newPage({offline:true,hasTouch:mode==='touch'})
      await page.setContent(`<style>body{display:flex;align-items:start;gap:8px}button{padding:0;border:0}span{display:block;width:20px;min-height:var(--gogh-size-button-sm)}</style>
        <button class="gogh-target" onclick="this.textContent='OK'"><span>A</span></button>
        <label class="gogh-target"><input type="checkbox">B</label>
        <label class="gogh-target"><input type="radio">C</label>`)
      await page.addStyleTag({path:require.resolve('../dist/.gogh/references/controls.css')})
      if(mode==='hybrid') await page.evaluate(()=>document.documentElement.setAttribute('data-gogh-touch',''))
      const min=mode==='mouse'?44:48
      for(const width of [375,767,768,1023,1024,1440]){
        await page.setViewportSize({width,height:800})
        const data=await page.evaluate(keys=>{
          const css=getComputedStyle(document.documentElement)
          return {sizes:keys.map(k=>parseInt(css.getPropertyValue('--gogh-size-'+k))),
            boxes:[...document.querySelectorAll('.gogh-target')].map(e=>e.getBoundingClientRect().toJSON())}
        },Object.keys(sizes))
        assert.deepEqual(data.sizes,Object.values(sizes).map(s=>s[width<768?0:width<1024?1:2]))
        for(const [i,b] of data.boxes.entries()){
          assert.equal(b.width,min)
          assert.equal(b.height,min)
          if(i) assert.ok(data.boxes[i-1].right<=b.left)
        }
      }
      await page.keyboard.press('Tab')
      assert.equal(await page.evaluate(()=>document.activeElement.localName),'button')
      await page.keyboard.press('Enter')
      assert.equal(await page.locator('button').innerText(),'OK')
      for(const label of await page.locator('label').all()){
        const p={position:{x:min-2,y:min-2}}
        if(mode==='touch') await label.tap(p)
        else await label.click(p)
        assert.ok(await label.locator('input').isChecked())
      }
      console.log(mode,min,'OK')
      await page.close()
    }
  } finally {await browser.close()}
})()
