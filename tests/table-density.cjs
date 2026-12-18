const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const {pathToFileURL}=require('node:url')
;(async()=>{
  const browser=await chromium.launch({channel:'chrome'})
  try{
    const page=await browser.newPage({offline:true})
    await page.goto(pathToFileURL(require.resolve('./fonts.html')).href)
    for(const f of ['neutral','surface-colors','text-colors','spacing','controls','borders','radius','table'])
      await page.addStyleTag({path:require.resolve('../dist/.gogh/references/'+f+'.css')})
    const digits=await page.evaluate(async()=>{
      document.documentElement.dataset.theme='light'
      document.body.innerHTML='<main><div data-gogh-table="contained"><table><thead><tr><th>Name</th><th data-column="money">Value</th></tr></thead><tbody><tr><th scope="row">Ana</th><td data-column="money">$22.00</td></tr><tr><td colspan="2"><button class="gogh-target">View</button></td></tr><tr><td colspan="2">Text<span data-cell-detail>Description</span></td></tr></tbody></table></div></main>'
      const loaded=await document.fonts.load('400 14px "Plus Jakarta Sans"','123')
      if(!loaded.length) throw Error('Font not loaded')
      const sample=document.createElement('span')
      sample.style.cssText='font:400 14px "Plus Jakarta Sans";font-variant-numeric:tabular-nums'
      document.body.append(sample)
      const widths=Array.from('0123456789',d=>{
        sample.textContent=d.repeat(10)
        return sample.getBoundingClientRect().width
      })
      sample.remove()
      return widths
    })
    console.log('Widths of ten repetitions per digit',digits)
    for(const width of [320,767,768,1023,1024,1440]){
      await page.setViewportSize({width,height:800})
      const index=width<768?0:width<1024?1:2
      for(const [density,heights,pads] of [
        ['compact',[48,44,40],[8,12,12]],['balanced',[56,52,48],[12,16,16]],
        ['spacious',[64,60,56],[16,20,24]],['',[56,52,48],[12,16,16]]]){
        const result=await page.evaluate(d=>{
          const q=s=>document.querySelector(s)
          q('main').dataset.goghDensity=d
          const css=s=>getComputedStyle(q(s))
          const tr=[...document.querySelectorAll('tr')]
          q('[data-cell-detail]').textContent='Long description '.repeat(100)
          return {heights:tr.map(r=>r.getBoundingClientRect().height),
            pad:css('td').paddingLeft,align:css('td').textAlign,header:css('th[data-column]').textAlign,
            fonts:['thead th','tbody th','td','[data-cell-detail]'].map(s=>css(s).fontWeight+'/'+css(s).fontSize),
            target:q('button').offsetHeight, numeric:css('td').fontVariantNumeric}
        },density)
        const h=heights[index]
        assert.deepEqual(result.heights.slice(0,2),[h,h])
        assert.ok(result.heights[2]>=Math.max(h,result.target))
        assert.ok(result.heights[3]>h)
        assert.equal(result.pad,pads[index]+'px')
        assert.equal(result.align,'end')
        assert.equal(result.header,result.align)
        assert.deepEqual(result.fonts,['600/14px','500/14px','400/14px','400/12px'])
        assert.equal(result.numeric,'tabular-nums')
      }
      console.log(width,'OK')
    }
  }finally{await browser.close()}
})()
