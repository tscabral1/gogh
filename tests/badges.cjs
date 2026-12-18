const {chromium}=require('playwright')
const assert=require('node:assert/strict')
;(async()=>{
 const {contrast}=await import('../scripts/contrast.mjs')
 const b=await chromium.launch({channel:'chrome'})
 try{
 const p=await b.newPage({offline:true})
 const sizes={sm:[20,6,11,12],md:[24,8,12,14],lg:[28,12,14,16]}
 const roles=['neutral','outline','success','error','warning','info']
 await p.setContent('<main style="background:var(--surface-card)">'+Object.keys(sizes).flatMap(size=>roles.map(role=>'<span data-gogh-badge="'+role+'" '+(size==='md'?'':'data-size="'+size+'"')+'><svg aria-hidden="true"></svg>Example</span>')).join('')+'</main>')
 for(const file of ['neutral','surface-colors','text-colors','semantic-colors','radius','borders','spacing','typography','badges'])await p.addStyleTag({path:require.resolve('../dist/.gogh/references/'+file+'.css')})
 for(const theme of ['light','dark']){
  await p.evaluate(t=>document.documentElement.dataset.theme=t,theme)
  const data=await p.locator('span').evaluateAll(items=>items.map(el=>{
    const s=getComputedStyle(el),hex=c=>'#'+c.match(/\d+/g).map(n=>(+n).toString(16).padStart(2,'0')).join('')
    const bg=s.backgroundColor==='rgba(0, 0, 0, 0)'?getComputedStyle(el.parentElement).backgroundColor:s.backgroundColor
    return {size:el.dataset.size||'md',role:el.dataset.goghBadge,fg:hex(s.color),bg:hex(bg),dims:[s.minHeight,s.paddingLeft,s.fontSize,getComputedStyle(el.firstChild).width].map(parseFloat),other:[s.fontWeight,s.borderRadius,s.borderWidth,s.boxShadow,s.animationName,el.tabIndex]}
  }))
  assert.equal(data.length,18)
  for(const v of data){
    assert.deepEqual(v.dims,sizes[v.size])
    assert.deepEqual(v.other,['500','4px',v.role==='outline'?'1px':'0px','none','none',-1])
    assert.ok(contrast(v.fg,v.bg).meets4_5)
  }
  console.log(theme,data.length,'OK')
 }
 }finally{await b.close()}
})()
