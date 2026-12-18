const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const groups=[
  ['primary','secondary','ghost','input','select','textarea','card','header','sidebar','table','badge','avatar'],
  ['tooltip'],['dropdown','popover','toast'],['modal','drawer','sheet']
]
;(async()=>{
  const browser=await chromium.launch({channel:'chrome'})
  try {
    const p=await browser.newPage({offline:true})
    await p.setContent(groups.flat().map(k=>'<button data-gogh-shadow="'+k+'">'+k+'</button>').join(''))
    for(const css of ['controls','shadows']) await p.addStyleTag({path:require.resolve('../dist/.gogh/references/'+css+'.css')})
    for(const [theme,alphas] of Object.entries({light:[4,6,8,12],dark:[12,16,20,24]})){
      await p.evaluate(t=>document.documentElement.dataset.theme=t,theme)
      const expected=await p.evaluate(a=>{
        const probe=document.body.appendChild(document.createElement('div'))
        const samples=['0 1px 2px','0 2px 4px','0 4px 12px','0 8px 24px'].map((offset,i)=>{
          probe.style.boxShadow=offset+' rgba(0,0,0,'+a[i]/100+')'
          return getComputedStyle(probe).boxShadow
        })
        probe.style.boxShadow='var(--shadow-xs)'
        if(getComputedStyle(probe).boxShadow!==samples[0]) throw Error('shadow-xs')
        probe.remove()
        return ['none',...samples.slice(1)]
      },alphas)
      for(const [i,group] of groups.entries()) for(const role of group){
        const el=p.locator('[data-gogh-shadow="'+role+'"]')
        const shadow=()=>el.evaluate(e=>getComputedStyle(e).boxShadow)
        assert.equal(await shadow(),expected[i])
        await el.hover()
        assert.equal(await shadow(),expected[i])
        await p.mouse.down()
        assert.equal(await shadow(),expected[i])
        await p.mouse.up()
        await p.mouse.move(0,0)
        await el.focus()
        assert.equal(await shadow(),expected[i])
      }
      console.log(theme,'OK')
    }
  } finally { await browser.close() }
})()
