const {chromium}=require('playwright')
const assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{
 const p=await b.newPage({offline:true})
 await p.setContent('<label for="f">Documents</label><div class="gogh-upload"><span>Select files</span><p class="gogh-field-helper" id="h">Text files</p><input id="f" type="file" multiple aria-describedby="h" style="max-width:100%"></div>')
 for(const name of ['neutral','surface-colors','borders','spacing','typography','text-colors','upload'])await p.addStyleTag({path:require.resolve('../dist/.gogh/references/'+name+'.css')})
 const area=p.locator('.gogh-upload'),input=p.getByLabel('Documents')
 for(const theme of ['light','dark']){
 await p.evaluate(t=>document.documentElement.dataset.theme=t,theme)
 for(const [width,min,pad] of [[320,120,16],[767,120,16],[768,144,24],[1023,144,24],[1024,160,24]]){
   await p.setViewportSize({width,height:720})
   assert.deepEqual(await area.evaluate(e=>{
     const s=getComputedStyle(e)
     e.dataset.dragging='true'
     const drag=s.backgroundColor
     delete e.dataset.dragging
     return [parseFloat(s.minHeight),parseFloat(s.paddingLeft),s.fontSize,s.borderStyle,drag,e.scrollWidth<=e.clientWidth]
   }),[min,pad,'14px','dashed',theme==='light'?'rgb(229, 229, 229)':'rgb(64, 64, 64)',true])
 }
 const [chooser]=await Promise.all([p.waitForEvent('filechooser',{timeout:3000}),input.press('Enter')])
 await chooser.setFiles([{name:'example.txt',mimeType:'text/plain',buffer:Buffer.from('Gogh')}])
 assert.equal(await input.evaluate(el=>el.files[0].name),'example.txt')
 await input.setInputFiles([])
 assert.equal(await input.evaluate(el=>el.files.length),0)
 console.log(theme,'OK')
 }
 }finally{await b.close()}
})()
