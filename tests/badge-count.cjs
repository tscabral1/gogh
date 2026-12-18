const {chromium}=require('playwright')
const assert=require('node:assert/strict')
;(async()=>{
 const {badgeCount}=await import('../dist/.gogh/scripts/badge-count.mjs')
 const {contrast}=await import('../scripts/contrast.mjs')
 const b=await chromium.launch({channel:'chrome'})
 try{
 const p=await b.newPage({offline:true})
 await p.setContent('<button style="width:48px;height:48px;--count-surface:var(--surface-card)" data-gogh-count-host="overlay">N</button><span data-gogh-count-host="inline"></span>')
 for(const f of ['neutral','surface-colors','text-colors','primary','semantic-colors','spacing','typography','badges'])await p.addStyleTag({path:require.resolve('../dist/.gogh/references/'+f+'.css')})
 const font=require('fs').readFileSync(require.resolve('../dist/.gogh/assets/fonts/plus-jakarta-sans-latin-wght-normal.woff2'),'base64')
 await p.addStyleTag({content:'@font-face{font-family:"Plus Jakarta Sans";src:url(data:font/woff2;base64,'+font+') format("woff2");font-weight:400 700}'})
 await p.evaluate(()=>document.fonts.load('600 11px "Plus Jakarta Sans"'))
 for(const theme of ['light','dark']){
 await p.evaluate(t=>document.documentElement.dataset.theme=t,theme)
 let initial
 for(const context of ['unread','cart','neutral']){
 for(const n of [0,1,9,10,99,100,143,null]){
 const count=badgeCount(n,{confirmedNews:true,needsDot:true})
 const result=await p.evaluate(({count,context})=>{
 const hex=c=>'#'+c.match(/\d+/g).map(x=>(+x).toString(16).padStart(2,'0')).join('')
 return [...document.querySelectorAll('[data-gogh-count-host]')].map(h=>{
 h.querySelector('[data-gogh-count]')?.remove()
 h.setAttribute('aria-label',count?.total?'Notifications: '+count.total:count?'New notifications':'Notifications')
 let badge
 if(count){
 const e=document.createElement('span')
 e.dataset.goghCount=count.shape;e.dataset.context=context;e.textContent=count.text;e.setAttribute('aria-hidden','true')
 h.append(e)
 const s=getComputedStyle(e)
 badge=[e.offsetWidth,e.offsetHeight,s.fontSize,s.fontWeight,hex(s.color),hex(s.backgroundColor),getComputedStyle(e,'::before').borderTopWidth,e.tabIndex]
 }
 return {host:[h.offsetWidth,h.offsetHeight],badge}
 })
 },{count,context})
 const sizes=result.map(x=>x.host)
 initial??=sizes
 assert.deepEqual(sizes,initial)
 if(!count)continue
 for(const [i,{badge}] of result.entries()){
 const [w,h,font,weight,fg,bg,border,tab]=badge
 assert.equal(border,i?'0px':'2px')
 assert.equal(tab,-1)
 if(n===null){assert.deepEqual([w,h],[8,8]);assert.equal(fg,bg);continue}
 assert.deepEqual([font,weight],['11px','600'])
 assert.ok(contrast(fg,bg).meets4_5)
 assert.ok(w>=18&&h>=18)
 if(n<10)assert.equal(w,h)
 }
 if(n===143){
 assert.equal(await p.getByRole('button',{name:'Notifications: 143',exact:true}).count(),1)
 assert.equal(await p.locator('button span').innerText(),'99+')
 }
 }
 }
 console.log(theme,'OK')
 }
 }finally{await b.close()}
})()
