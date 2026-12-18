const {chromium}=require('playwright'),assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{
 const p=await b.newPage({offline:true})
 await p.goto(require('node:url').pathToFileURL(require('node:path').resolve('research/Gogh-Labels.html')).href)
 const input=p.getByRole('textbox',{name:'Email address'})
 async function check(id,up){
 const r=await p.locator('#'+id).evaluate(async e=>{
 const l=e.labels[0]
 await Promise.all(e.parentElement.getAnimations({subtree:true}).map(a=>a.finished))
 const a=e.getBoundingClientRect(),b=l.getBoundingClientRect()
 const st=getComputedStyle(l);return [st.fontSize,st.fontWeight,st.paddingInlineStart,st.paddingInlineEnd,a.height,Math.abs(b.y+b.height/2-a.y)<1,b.right<a.right && b.left>a.left,document.documentElement.scrollWidth<=innerWidth]
 })
 assert.deepEqual(r,[up?'12px':'16px','500','4px','4px',48,up,true,true])
 }
 for(const width of [320,1024]){
 await p.setViewportSize({width,height:800})
 await p.emulateMedia({reducedMotion:width===320?'reduce':'no-preference'})
 const opacity=()=>input.evaluate(e=>getComputedStyle(e,'::placeholder').opacity)
 await check('mail',false);await check('name',true)
 assert.equal(await opacity(),'0')
 assert.equal(await input.evaluate(e=>getComputedStyle(e.labels[0]).transitionDuration.split(',')[0]),width===320?'0s':'0.15s')
 await p.locator('label[for=mail]').click()
 assert.equal(await input.evaluate(e=>getComputedStyle(e).outlineWidth),'2px')
 await check('mail',true)
 assert.equal(await opacity(),'1');await input.fill('0');await input.blur();await check('mail',true)
 await input.fill('');await check('mail',true);await input.blur();await check('mail',false)
 assert.equal(await opacity(),'0');await p.click('#fill');await check('mail',true)
 await p.click('#clear');await check('mail',false)
 await p.reload()
 if(width===320)await p.click('#theme')
 console.log(width,'OK')
 }
 }finally{await b.close()}
})()
