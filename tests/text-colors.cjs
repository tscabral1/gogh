const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const dir='../dist/.gogh/references/'
const contexts=['page','card','header','sidebar','modal','dropdown','input','secondary','tertiary','hover','selected']
const roles=['heading','body','secondary','helper','label','placeholder','link','disabled']
const expected={light:['171717','171717','404040','525252','262626','737373','171717','737373'],
  dark:['fafafa','fafafa','d4d4d4','a3a3a3','e5e5e5','a3a3a3','fafafa','a3a3a3']}
;(async()=>{
  const {contrast}=await import('../scripts/contrast.mjs')
  const browser=await chromium.launch({channel:'chrome'})
  try{
    const p=await browser.newPage({offline:true})
    await p.setContent('<div data-gogh-surface-color="selected"><section>'+
      roles.map(role=>role==='placeholder'?'<input data-gogh-placeholder placeholder="Name">':'<span data-gogh-text="'+role+'">Test</span>').join('')+
      '</section></div><p><a data-gogh-link="inline" href="#">Text</a></p><nav><a data-gogh-link="nav" href="#">Page</a></nav>')
    for (const file of ['neutral','surface-colors','text-colors']) await p.addStyleTag({path:require.resolve(dir+file+'.css')})
    for (const theme of ['light','dark']){
      let min=21
      for(const context of contexts){
        const [bg,...colors]=await p.evaluate(({theme,context})=>{
          document.documentElement.dataset.theme=theme
          const section=document.querySelector('section')
          section.dataset.goghSurfaceColor=context
          section.style.backgroundColor='var(--surface-'+context+')'
          const hex=v=>'#'+v.match(/\d+/g).map(n=>(+n).toString(16).padStart(2,'0')).join('')
          return [hex(getComputedStyle(section).backgroundColor),...[...section.children].map(el=>hex(getComputedStyle(el,el.matches('input')?'::placeholder':null).color))]
        },{theme,context})
        colors.forEach((color,i)=>{
          let target='#'+expected[theme][i]
          if(contrast(target,bg).ratio<4.5) target=theme==='light'?'#525252':'#d4d4d4'
          assert.equal(color,target)
          const result=contrast(color,bg)
          assert.ok(result.meets4_5)
          min=Math.min(result.ratio,min)
        })
      }
      console.log(theme,'88 pairs, minimum',min)
    }
    const line=selector=>p.locator(selector).evaluate(el=>getComputedStyle(el).textDecorationLine)
    assert.equal(await line('p a'),'underline')
    assert.equal(await line('nav a'),'none')
    await p.hover('nav a')
    assert.equal(await line('nav a'),'underline')
    console.log('Links OK')
  }finally{await browser.close()}
})()
