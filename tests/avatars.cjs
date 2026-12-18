const {chromium}=require('playwright')
const assert=require('node:assert/strict')
;(async()=>{
 const {avatarContent}=await import('../dist/.gogh/scripts/avatar.mjs')
 const b=await chromium.launch({channel:'chrome'})
 try{
 const p=await b.newPage({offline:true})
 const scale={24:[10,14],32:[12,16],36:[14,18],40:[14,20],48:[16,24],80:[28,40],96:[32,48],120:[40,60]}
 const dims={dense:[24,24,24],comment:[32,32,32],nav:[32,36,36],list:[40,40,40],card:[48,48,48],profile:[80,96,96],edit:[96,120,120]}
 await p.setContent(Object.keys(dims).map(role=>'<span data-gogh-avatar="'+role+'">MC</span>').join('')+'<span data-gogh-avatar="list" data-organization><img alt=""></span>')
 for(const file of ['neutral','surface-colors','text-colors','radius','typography','avatars'])await p.addStyleTag({path:require.resolve('../dist/.gogh/references/'+file+'.css')})
 for(const theme of ['light','dark']){
 await p.evaluate(t=>document.documentElement.dataset.theme=t,theme)
 for(const width of [320,767,768,1023,1024,1440]){
 await p.setViewportSize({width,height:800})
 const index=width<768?0:width<1024?1:2
 const checks=await p.locator('[data-gogh-avatar]:not([data-organization])').evaluateAll(els=>els.map(el=>{
   const s=getComputedStyle(el)
   const text=[s.fontSize,s.lineHeight,s.letterSpacing,s.textShadow]
   const svg=document.createElementNS('http://www.w3.org/2000/svg','svg')
   svg.setAttribute('data-avatar-user','')
   svg.setAttribute('stroke-width','2')
   el.replaceChildren(svg)
   const r=svg.getBoundingClientRect(),a=el.getBoundingClientRect(),style=getComputedStyle(svg)
   const result=[a.width,...text,r.width,r.height,r.x-a.x,r.y-a.y,style.color,style.strokeWidth]
   el.textContent='MC'
   return result
 }))
 for(const [size,...actual] of checks){
   const [font,icon]=scale[size],inset=(size-icon)/2
   assert.deepEqual(actual,[font+'px',font+'px','normal','none',icon,icon,inset,inset,theme==='light'?'rgb(64, 64, 64)':'rgb(212, 212, 212)','2px'])
 }
 const results=await p.locator('[data-gogh-avatar]').evaluateAll(els=>els.map(e=>{
 const s=getComputedStyle(e)
 return [e.dataset.goghAvatar,e.offsetWidth,e.offsetHeight,s.borderRadius,s.fontWeight,s.backgroundColor]
 }))
 for(const [i,[role,w,h,r,weight,bg]] of results.entries()){
 const size=dims[role][index]
 assert.deepEqual([w,h,r,weight,bg],[size,size,i===7?'6px':'50%','500',theme==='light'?'rgb(245, 245, 245)':'rgb(38, 38, 38)'])
 }
 }
 console.log(theme,'OK')
 }
 assert.equal(await p.locator('img').evaluate(e=>getComputedStyle(e).objectFit),'cover')
 await p.addScriptTag({content:avatarContent.toString()})
 const result=await p.evaluate(()=>new Promise(resolve=>{
 const el=document.querySelector('[data-gogh-avatar="profile"]'),img=new Image()
 const user={photo:'data:image/png;base64,AAAA',name:'Marina Costa'}
 img.onerror=()=>{el.textContent=avatarContent({...user,failed:true}).text;resolve([el.textContent,el.offsetWidth])}
 el.replaceChildren(img);img.src=avatarContent(user).src
 }))
 assert.deepEqual(result,['MC',96])
 }finally{await b.close()}
})()
