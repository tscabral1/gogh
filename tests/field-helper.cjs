const fs=require('node:fs')
const {chromium}=require('playwright')
const assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{
  const p=await b.newPage({offline:true,viewport:{width:320,height:600}})
  await p.setContent('<label for="pwd">Password</label><input style="display:block" type="password" id="pwd" aria-describedby="hint"><p class="gogh-field-helper" id="hint">Use at least eight characters, including a number and an uppercase letter.</p>')
  for(const file of ['neutral','text-colors','typography','spacing'])await p.addStyleTag({path:require.resolve('../dist/.gogh/references/'+file+'.css')})
  const font=fs.readFileSync(require.resolve('../dist/.gogh/assets/fonts/plus-jakarta-sans-latin-wght-normal.woff2'),'base64')
  await p.addStyleTag({content:'@font-face{font-family:"Plus Jakarta Sans";src:url(data:font/woff2;base64,'+font+') format("woff2");font-weight:400 700}'})
  assert.equal(await p.evaluate(async()=> (await document.fonts.load('400 12px "Plus Jakarta Sans"')).length),1)
  for(const theme of ['light','dark']){
   await p.evaluate(t=>document.documentElement.dataset.theme=t,theme)
   const field=p.locator('#pwd'),help=p.locator('#hint')
   const check=async error=>{
    const r=await help.evaluate(el=>{
     const s=getComputedStyle(el)
     return [s.fontSize,s.fontWeight,s.lineHeight,s.textAlign,s.color,el.getBoundingClientRect().top-el.previousElementSibling.getBoundingClientRect().bottom,el.clientHeight>=36,el.scrollWidth<=el.clientWidth]
    })
    assert.deepEqual(r,['12px','400','18px','start',theme==='light'?'rgb(82, 82, 82)':'rgb(163, 163, 163)',4,true,true])
    assert.equal(await field.getAttribute('aria-describedby'),error?'hint err':'hint')
   }
   await check(false)
   await field.focus()
   await check(false)
   await field.evaluate(el=>{
    el.nextElementSibling.insertAdjacentHTML('afterend','<p id="err">Include a number.</p>')
    el.setAttribute('aria-describedby','hint err')
   })
   await check(true)
   await field.evaluate(el=>{
    document.querySelector('#err').remove()
    el.setAttribute('aria-describedby','hint')
    el.blur()
   })
   await check(false)
   console.log(theme,'OK')
  }
 }finally{await b.close()}
})()
