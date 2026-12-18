const {chromium}=require('playwright')
const assert=require('node:assert/strict')
;(async()=>{
 const {avatarGroup}=await import('../dist/.gogh/scripts/avatar.mjs')
 const browser=await chromium.launch({channel:'chrome'})
 try{
 for(const [width,touch] of [[320,true],[768,true],[1024,false],[1200,true]]){
  const p=await browser.newPage({offline:true,hasTouch:touch,viewport:{width,height:700}})
  const {visible,summary}=avatarGroup(['A','B','C','D','E','F'],width)
  const items=[...visible,summary].map(x=>'<span data-gogh-avatar="group">'+x+'</span>')
  await p.setContent('<main style="background:var(--surface-card);--avatar-group-surface:var(--surface-card)"><div data-gogh-avatar-group="info">'+items.join('')+'</div><div data-gogh-avatar-group="actions">'+items.map(s=>'<button class="gogh-target">'+s+'</button>').join('')+'</div><div data-gogh-avatar-group="info">'+items[0]+'</div></main>')
  for(const file of ['neutral','surface-colors','text-colors','controls','radius','typography','avatars'])await p.addStyleTag({path:require.resolve('../dist/.gogh/references/'+file+'.css')})
  for(const theme of ['light','dark']){
   await p.evaluate(t=>document.documentElement.dataset.theme=t,theme)
   const group=p.locator('[data-gogh-avatar-group=info]').first()
   const geometry=()=>group.locator('span').evaluateAll(els=>els.map(e=>{
    const s=getComputedStyle(e)
    return [e.offsetLeft-els[0].offsetLeft,e.offsetWidth,e.offsetHeight,s.borderWidth,s.borderColor,s.fontSize,s.fontWeight,s.boxShadow]
   }))
   const before=await geometry()
   for(const [i,row] of before.entries())assert.deepEqual(row,[i*24,32,32,'2px',theme==='light'?'rgb(255, 255, 255)':'rgb(23, 23, 23)','12px','500','none'])
   await group.hover()
   assert.deepEqual(await geometry(),before)
   assert.equal(await p.locator('main>div:last-child span').evaluate(e=>getComputedStyle(e).borderWidth),'0px')
   const buttons=await p.getByRole('button').evaluateAll(els=>els.map(e=>[e.offsetLeft,e.offsetWidth,e.offsetHeight,getComputedStyle(e.firstElementChild).borderWidth]))
   const min=touch?48:44
   buttons.forEach(([x,w,h,b],i)=>{
    assert.ok(w>=min&&h>=min)
    assert.equal(b,'0px')
    if(i)assert.ok(x>=buttons[i-1][0]+buttons[i-1][1])
   })
  }
  console.log(width,touch,'OK')
  await p.close()
 }
 }finally{await browser.close()}
})()
