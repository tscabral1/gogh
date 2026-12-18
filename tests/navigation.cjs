const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const expected={
  header:[56,64,72], 'app-header':[56,56,64],sidebar:[0,0,256],
  'sidebar-collapsed':[0,0,72],bottom:[64,0,0],item:[48,44,40],
  icon:[20,20,20],hamburger:[24,24,0],
  'tab-height':[48,44,40],'tab-font':[14,14,14],'tab-weight':[500,500,500],
  'tab-indicator':[2,2,2],'tab-padding':[12,16,16],'tab-gap':[4,8,8],
  'crumb-font':[14,14,14],'crumb-weight':[400,400,400],'crumb-current':[500,500,500],
  'crumb-gap':[8,8,8],'crumb-separator':[16,16,16]
}
;(async()=>{
  const browser=await chromium.launch({channel:'chrome'})
  try {
    for(const hasTouch of [false,true]){
      const p=await browser.newPage({offline:true,hasTouch})
      await p.setContent('<style>button{display:block;padding:0;border:none}span{display:block;height:var(--gogh-nav-item)}</style><button class="gogh-target"><span>Profile</span></button><button class="gogh-target"><span>Home</span></button>')
      for(const file of ['controls','navigation']) await p.addStyleTag({path:require.resolve('../dist/.gogh/references/'+file+'.css')})
      for(const width of [320,767,768,1023,1024,1440,390]){
        await p.setViewportSize({width,height:800})
        const i=width<768?0:width<1024?1:2
        const got=await p.evaluate(keys=>{
          const css=getComputedStyle(document.documentElement)
          const [a,b]=Array.from(document.querySelectorAll('button'),e=>e.getBoundingClientRect())
          return {sizes:keys.map(k=>{
            const value=css.getPropertyValue('--gogh-nav-'+k).trim()
            return parseFloat(value)*(value.endsWith('rem')?parseFloat(css.fontSize):1)||0
          }),
            height:a.height,gap:b.top-a.bottom}
        },Object.keys(expected))
        assert.deepEqual(got.sizes,Object.values(expected).map(v=>v[i]))
        assert.equal(got.height,Math.max(expected.item[i],hasTouch?48:44))
        assert.ok(got.gap>=0)
      }
      console.log({hasTouch},'OK')
      await p.close()
    }
  }finally{await browser.close()}
})()
