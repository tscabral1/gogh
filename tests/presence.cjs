const {chromium}=require('playwright')
const assert=require('node:assert/strict')
;(async()=>{
 const {avatarPresence}=await import('../dist/.gogh/scripts/avatar.mjs')
 const b=await chromium.launch({channel:'chrome'})
 try{
 const p=await b.newPage({offline:true})
 const dims={dense:[24,24,24],comment:[32,32,32],nav:[32,36,36],list:[40,40,40],card:[48,48,48],profile:[80,96,96],edit:[96,120,120]}
 const sizes={24:8,32:10,36:10,40:12,48:12,80:16,96:18,120:20}
 await p.setContent('<main style="--presence-surface:var(--surface-card)">'+Object.keys(dims).map(r=>'<span data-gogh-person="'+r+'"><span data-gogh-avatar="'+r+'">A</span></span>').join('')+'</main>')
 for(const file of ['neutral','surface-colors','text-colors','semantic-colors','radius','typography','avatars'])await p.addStyleTag({path:require.resolve('../dist/.gogh/references/'+file+'.css')})
 await p.addScriptTag({content:avatarPresence.toString()})
 const render=patch=>p.evaluate(patch=>{
   for(const el of document.querySelectorAll('[data-gogh-person]')){
     el.querySelector('[data-presence]')?.remove()
     const data=avatarPresence({enabled:true,permitted:true,status:'online',...patch})
     if(!data)continue
     const dot=document.createElement('span')
     dot.dataset.presence=data.status
     dot.setAttribute('role','img');dot.setAttribute('aria-label',data.label)
     el.append(dot)
   }
 },patch)
 await render({})
 for(const theme of ['light','dark']){
 await p.evaluate(t=>document.documentElement.dataset.theme=t,theme)
 for(const width of [320,768,1024]){
   await p.setViewportSize({width,height:800})
   const index=width<768?0:width<1024?1:2
   const vals=await p.locator('[data-presence]').evaluateAll(els=>els.map(e=>{
     const s=getComputedStyle(e),a=e.parentElement.getBoundingClientRect(),d=e.getBoundingClientRect()
     return [e.parentElement.dataset.goghPerson,a.width,d.width,d.height,d.right-a.right,d.bottom-a.bottom,s.borderWidth,s.borderColor,getComputedStyle(e,'::before').backgroundColor]
   }))
   assert.equal(vals.length,7)
   for(const [role,...actual] of vals){
    const size=dims[role][index],outer=sizes[size]+4
    assert.deepEqual(actual,[size,outer,outer,2,2,'2px',theme==='light'?'rgb(255, 255, 255)':'rgb(23, 23, 23)',theme==='light'?'rgb(22, 101, 52)':'rgb(134, 239, 172)'])
   }
 }
 console.log(theme,'OK')
 }
 assert.equal(await p.getByRole('img',{name:'Online'}).count(),7)
 for(const patch of [{permitted:false},{overlapping:true},{status:null}]){
   await render(patch)
   assert.equal(await p.getByRole('img').count(),0)
   assert.equal(await p.locator('[data-presence]').count(),0)
 }
 }finally{await b.close()}
})()
