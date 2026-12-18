const {chromium}=require('playwright')
const {pathToFileURL}=require('node:url')
const {resolve}=require('node:path')
const assert=require('node:assert/strict')
;(async()=>{
 const browser=await chromium.launch({channel:'chrome'})
 try{
 const p=await browser.newPage({offline:true,colorScheme:'light'})
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 p.setDefaultTimeout(3000)
 await p.goto(pathToFileURL(resolve('research/Gogh-Icons.html')).href)
 await p.evaluate(()=>document.fonts.ready)
 assert.ok(await p.evaluate(()=>[...document.fonts].some(f=>f.status==='loaded')))
 for(const width of [320,390,540,768,1024,1200]){
   await p.setViewportSize({width,height:980})
   await p.click('[data-size="40"]')
   assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),width)
 }
 for(const index of [2,1,0]){
   await p.selectOption('#category',{index})
   const boxes=await p.locator('.cell svg').evaluateAll(es=>es.map(e=>e.getBBox().width))
   assert.equal(boxes.length,56);assert.ok(boxes.every(w=>w>0))
 }
 for(const size of [16,24,32,40,20]){
   await p.click('[data-size="'+size+'"]')
   assert.equal(await p.locator('.cell svg').first().evaluate(e=>e.getBoundingClientRect().width),size)
 }
 await p.click('[data-theme-choice="dark"]')
 assert.equal(await p.getAttribute('html','data-theme'),'dark')
 await p.click('[data-lib="4"][data-symbol="5"]')
 assert.equal(await p.inputValue('.pick select'),'4')
 assert.match(await p.locator('.pick').first().innerText(),/Library 1/)
 await p.click('#swap')
 assert.equal(await p.inputValue('.pick select'),'1')
 await p.selectOption('.pick select','6')
 await p.click('[data-zoom="15"]')
 assert.ok((await p.locator('.zoom').first().textContent()).includes('Forward'))
 await p.click('[data-theme-choice="system"]')
 await p.goto(pathToFileURL(resolve('research/Gogh-Icons.html')).href+'?preview')
 await p.evaluate(()=>document.fonts.ready)
 await p.mouse.move(0,0)
 await p.screenshot({path:'research/icons-preview.png'})
 assert.deepEqual(errors,[])
 console.log('OK')
 }finally{await browser.close()}
})()
