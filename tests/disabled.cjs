const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const dir='../dist/.gogh/references/'
;(async()=>{
 const {contrast}=await import('../scripts/contrast.mjs')
 const browser=await chromium.launch({channel:'chrome'})
 try{
 const p=await browser.newPage({offline:true,hasTouch:true})
 await p.setContent('<style>button:disabled{opacity:.5;pointer-events:none;background:red;border:1px solid red;animation:pulse 1s infinite}svg{opacity:.5}</style><main></main>')
 for(const file of ['neutral','surface-colors','text-colors','borders'])await p.addStyleTag({path:require.resolve(dir+file+'.css')})
 await p.addStyleTag({content:require('node:fs').readFileSync(require.resolve(dir+'interactions.css.template'),'utf8')})
 const variants=['default','outline','secondary','ghost','destructive','link']
 const surfaces=['page','card','secondary','tertiary','hover','selected']
 for(const theme of ['light','dark']){
 const result=await p.evaluate(({theme,variants,surfaces})=>{
   document.documentElement.dataset.theme=theme
   const main=document.querySelector('main')
   main.innerHTML=''
   window.clicks=0
   const hex=c=>'#'+c.match(/\d+/g).map(n=>(+n).toString(16).padStart(2,'0')).join('')
   return surfaces.flatMap(surface=>{
    const wrap=main.appendChild(document.createElement('div'))
    wrap.dataset.goghSurfaceColor=surface
    wrap.style.backgroundColor='var(--surface-'+surface+')'
    return variants.map(variant=>{
      const b=wrap.appendChild(document.createElement('button'))
      b.disabled=true
      b.dataset.goghVariant=variant
      b.dataset.goghControl=variant
      b.onclick=()=>window.clicks++
      b.innerHTML='<svg width="16" height="16" stroke="currentColor"></svg>Save'
      const s=getComputedStyle(b),ic=getComputedStyle(b.firstChild)
      const clear=s.backgroundColor==='rgba(0, 0, 0, 0)'
      return {variant,surface,clear,bg:hex(clear?getComputedStyle(wrap).backgroundColor:s.backgroundColor),fg:hex(s.color),styles:[s.opacity,ic.opacity,ic.stroke===s.color,s.cursor,s.animationName,s.transitionDuration,hex(s.borderColor)]}
    })
   })
 },{theme,variants,surfaces})
 for(const x of result){
   assert.equal(x.clear,['ghost','link'].includes(x.variant))
   if(!x.clear)assert.deepEqual([x.bg,x.fg],theme==='light'?['#fafafa','#737373']:['#262626','#a3a3a3'])
   assert.ok(contrast(x.fg,x.bg).meets4_5,JSON.stringify(x))
   assert.deepEqual(x.styles,['1','1',true,'not-allowed','none','0s',theme==='light'?'#e5e5e5':'#404040'])
 }
 const button=p.locator('button').first()
 await button.tap({force:true})
 await button.click({force:true})
 assert.equal(await p.evaluate(()=>window.clicks),0)
 console.log(theme,result.length,'OK')
 }
 }finally{await browser.close()}
})()
