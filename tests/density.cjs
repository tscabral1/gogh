const { chromium } = require('playwright')
const assert = require('node:assert/strict')
const dir = '../dist/.gogh/references/'
const density = require(dir+'density.json')
const spacing = require(dir+'spacing.json')
;(async()=>{
  const browser=await chromium.launch({channel:'chrome'})
  try {
    const page=await browser.newPage({offline:true})
    for (const file of ['spacing.css','density.css']) {
      await page.addStyleTag({path:require.resolve(dir+file)})
    }
    for (const width of [320,767,768,1023,1024,1440]) {
      await page.setViewportSize({width,height:900})
      const prefix='gogh-'+(width<768?'mobile':width<1024?'tablet':'desktop')+'-'
      const expected={}
      for (const [key,value] of Object.entries(density)) {
        if(key.startsWith(prefix)) expected[key.replace(prefix,'--gogh-')]=parseFloat(spacing[value.slice(6,-1)])*16+'px'
      }
      const got=await page.evaluate(keys=>{
        const el=document.body.appendChild(document.createElement('div'))
        return Object.fromEntries(keys.map(k=>{
          el.style.paddingLeft='var('+k+')'
          return [k,getComputedStyle(el).paddingLeft]
        }))
      },Object.keys(expected))
      assert.equal(Object.keys(got).length,30)
      assert.deepEqual(got,expected)
      console.log(width,'OK')
    }
  } finally { await browser.close() }
})()
