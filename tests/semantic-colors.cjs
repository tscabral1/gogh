const {chromium}=require('playwright'),assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{
 const p=await b.newPage({offline:true})
 p.setDefaultTimeout(3000)
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 await p.goto(require('node:url').pathToFileURL(require('node:path').resolve('research/Gogh-Semantic-Colors.html')).href)
 await p.evaluate(()=>document.fonts.ready)
 for(const width of [320,390,768,1200]){
 await p.setViewportSize({width,height:820})
 for(const i of [0,2,1]){
 await p.locator('nav button').nth(i).click()
 assert.deepEqual(errors,[])
 assert.equal(await p.locator('.sample').count(),12)
 assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth && Object.values(data.themes).flat().every(x=>x.ratio>=4.5)))
 }}
 console.log(await p.evaluate(()=>variants.map((v,i)=>{current=i;render();return [v[0],Math.min(...Object.values(data.themes).flat().map(x=>x.ratio))]})))
 await p.locator('#mode').selectOption('dark')
 await p.locator('#hex').uncheck()
 assert.equal(await p.locator('.code').count(),0)
 assert.equal(await p.locator('.sample').count(),6)
 const [d]=await Promise.all([p.waitForEvent('download'),p.locator('#save').click()])
 const exported=JSON.parse(require('fs').readFileSync(await d.path()))
 assert.equal(exported.themes.light.length,6)
 assert.equal(d.suggestedFilename(),'Gogh-'+exported.proposal+'.json')
 assert.equal(await p.locator('#mode').getAttribute('aria-label'),'Displayed themes')
 assert.equal(await p.locator('nav').getAttribute('aria-label'),'Color proposal')
 assert.deepEqual(errors,[])
 }finally{await b.close()}
})()
