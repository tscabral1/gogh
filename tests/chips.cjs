const {chromium}=require('playwright')
const assert=require('node:assert/strict')
;(async()=>{
 const {chipLayout}=await import('../dist/.gogh/scripts/selection.mjs')
 const b=await chromium.launch({channel:'chrome'})
 try{
 const p=await b.newPage({offline:true})
 await p.setContent('<div class="gogh-chips" style="height:40px"></div><div id="choices"></div>')
 for(const name of ['typography','neutral','surface-colors','text-colors','spacing','radius','controls','chips'])await p.addStyleTag({path:require.resolve('../dist/.gogh/references/'+name+'.css')})
 await p.addScriptTag({content:chipLayout.toString()})
 await p.evaluate(()=>{
   const row=document.querySelector('.gogh-chips')
   const names=['São Tomé and Príncipe','Portugal','Japan','Chile','Peru','Argentina']
   for(const name of names){
    const label=document.createElement('label')
    label.className='gogh-target'
    label.style.display='block'
    label.innerHTML='<input type="checkbox" checked>'+name
    choices.append(label)
   }
   window.render=()=>{
    row.replaceChildren()
    const chips=names.filter((_,i)=>choices.children[i].firstChild.checked).map(name=>{
     const chip=document.createElement('span')
     chip.className='gogh-chip';chip.textContent=name;row.append(chip)
     return chip
    })
    const summary=document.createElement('span')
    summary.style.flex='none'
    row.append(summary)
    const result=chipLayout({width:innerWidth,available:row.clientWidth,widths:chips.map(x=>x.getBoundingClientRect().width),measureSummary:s=>{summary.textContent=s;return summary.getBoundingClientRect().width}})
    chips.slice(result.visible).forEach(x=>x.remove())
    summary.textContent=result.summary
    if(!result.summary)summary.remove()
   }
   choices.onchange=render
 })
 for(const [width,max] of [[320,1],[768,2],[1024,3]]){
   await p.setViewportSize({width,height:700})
   await p.evaluate(()=>render())
   assert.equal(await p.locator('.gogh-chip').count(),max)
   assert.equal((await p.locator('.gogh-chip').first().boundingBox()).height,24)
 }
 await p.evaluate(()=>{document.querySelector('.gogh-chips').style.width='45px';render()})
 assert.equal(await p.locator('.gogh-chips').innerText(),'+6')
 await p.getByRole('checkbox').first().press('Space')
 assert.equal(await p.locator('.gogh-chips').innerText(),'+5')
 console.log('Chips and removal via OK list')
 }finally{await b.close()}
})()
