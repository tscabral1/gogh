const {chromium}=require('playwright')
const {pathToFileURL}=require('node:url')
const {resolve}=require('node:path')
const assert=require('node:assert/strict')
;(async()=>{
 const browser=await chromium.launch({channel:'chrome'})
 try{
 const p=await browser.newPage({offline:true})
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 await p.goto(pathToFileURL(resolve('research/Gogh-Palettes.html')).href)
 await p.evaluate(()=>document.fonts.ready)
 assert.ok(await p.evaluate(()=>[...document.fonts].some(f=>f.status==='loaded')))
 for(const mode of ['dark','light']){
 await p.click('[data-mode="'+mode+'"]')
 for(let i=0;i<5;i++){
 await p.selectOption('article:first-child select',String(i))
 const tone=['Pure gray','Subtle cool gray','Blue-gray','Earthy gray','Gogh proposal · mineral gray'][i]
 assert.ok((await p.locator('article').first().innerText()).includes(tone))
 const checks=await p.evaluate(()=>{
 const a=document.querySelector('article')
 const style=s=>getComputedStyle(a.querySelector(s))
 const [fg,bg,sub,panel]=[style('.sample').color,style('.sample').backgroundColor,style('.muted').color,style('.panel').backgroundColor].map(v=>'#'+v.match(/\d+/g).map(n=>(+n).toString(16).padStart(2,'0')).join(''))
 return {pairs:[[fg,bg],[fg,panel],[sub,bg],[sub,panel],[bg,fg]],labels:[...a.querySelectorAll('.ratio')].map(e=>e.textContent)}
 })
 const {contrast}=await import('../scripts/contrast.mjs')
 checks.pairs.forEach(([a,b],k)=>{const v=contrast(a,b);assert.ok(v.meets4_5);assert.equal(checks.labels[k],v.ratio.toFixed(2)+':1 · AA')})
 }
 }
 await p.selectOption('article:first-child select','0')
 await p.click('#swap');await p.click('#swap')
 await p.click('.report');await p.selectOption('#period',{index:1})
 await p.click('summary')
 for(const width of [320,390,768,1024,1440]){
 await p.setViewportSize({width,height:900})
 assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
 }
 await p.click('summary');await p.click('.report');await p.selectOption('#period',{index:0})
 await p.setViewportSize({width:1160,height:800})
 await p.mouse.move(0,0)
 await p.evaluate(()=>{document.activeElement.blur();window.scrollTo(0,0)})
 await p.screenshot({path:'research/palettes-preview.png'})
 await p.click('#solo');assert.equal(await p.locator('article:visible').count(),1)
 assert.deepEqual(errors,[])
 console.log('OK')
 }finally{await browser.close()}
})()
