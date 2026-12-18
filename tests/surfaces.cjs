const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const sizes={dialog:400,'modal-sm':480,'modal-md':640,'modal-lg':800,'modal-xl':960,drawer:400,'drawer-lg':560,popover:320,tooltip:280}
;(async()=>{
  const browser=await chromium.launch({channel:'chrome'})
  try{
    const p=await browser.newPage({offline:true})
    await p.setContent('<style>body{margin:0}div{height:1500px;margin:auto}</style>'+
      [...Object.keys(sizes),'sheet'].map(k=>'<div data-gogh-surface="'+k+'"></div>').join(''))
    await p.addStyleTag({path:require.resolve('../dist/.gogh/references/surfaces.css')})
    await p.addStyleTag({path:require.resolve('../dist/.gogh/references/radius.css')})
    const expected={button:'6px',input:'6px',select:'6px',textarea:'6px',checkbox:'4px',
      radio:'50%',switch:'12px',card:'8px',modal:'12px',sheet:'12px 12px 0px 0px',
      drawer:'0px',dropdown:'8px',popover:'8px',tooltip:'4px',toast:'8px',badge:'4px',
      tag:'4px',avatar:'50%',image:'8px','image-full':'0px',table:'0px',sidebar:'0px',
      header:'0px','menu-item':'4px',progress:'2px'}
    await p.evaluate(roles=>{
      for (const role of roles){
        const el=document.createElement('span')
        el.dataset.goghRadius=role
        el.style.cssText='display:block;width:24px;height:24px'
        if(role==='switch') el.style.cssText='display:block;width:44px;--gogh-switch-height:24px;height:var(--gogh-switch-height)'
        document.body.append(el)
      }
      const modal=document.querySelector('[data-gogh-radius=modal]')
      modal.style.padding='4px'
      modal.append(document.querySelector('[data-gogh-radius=card]'))
    },Object.keys(expected))
    for(const width of [320,390,767,768,1024,1440]){
      await p.setViewportSize({width,height:800})
      const boxes=await p.evaluate(()=>Object.fromEntries([...document.querySelectorAll('div')].map(e=>[e.dataset.goghSurface,[e.offsetWidth,e.offsetHeight]])))
      for(const [name,max] of Object.entries(sizes)){
        const centered=name==='dialog'||name.startsWith('modal-')
        assert.equal(boxes[name][0],Math.min(max,width-(centered&&width<768?32:0)))
        if(centered&&width<768) assert.equal(boxes[name][1],680)
      }
      if(width<768) assert.deepEqual(boxes.sheet,[width,720])
      const radii=await p.evaluate(()=>Object.fromEntries([...document.querySelectorAll('[data-gogh-radius]')].map(el=>[el.dataset.goghRadius,getComputedStyle(el).borderRadius])))
      assert.deepEqual(radii,expected)
      if(width>=768){
        const wanted=width>=1024?720:368
        const measured=await p.evaluate(px=>{
          const popup=document.querySelector('[data-gogh-surface=popover]')
          const calendar=popup.cloneNode(false)
          calendar.dataset.goghCalendar=''
          calendar.style.setProperty('--gogh-calendar-width',px+'px')
          document.body.append(calendar)
          const result=[popup.offsetWidth,calendar.offsetWidth]
          calendar.remove()
          return result
        },wanted)
        assert.deepEqual(measured,[320,wanted])
      }
      console.log(width,'OK')
    }
  }finally{await browser.close()}
})()
