const {chromium}=require('playwright')
;(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true})
 try {
 const p=await browser.newPage({viewport:{width:1440,height:960}})
 await p.goto('https://fontpair.co/',{waitUntil:'domcontentloaded',timeout:45000})
 await p.waitForSelector('h1',{timeout:20000})
 const session=await p.context().newCDPSession(p)
 await session.send('DOM.enable')
 await session.send('CSS.enable')
 for(const width of [1440,768,390]){
 await p.setViewportSize({width,height:960})
 await p.waitForTimeout(1300)
 const rows=await p.evaluate(async()=>{
 await document.fonts.ready
 const seen=new Set(),out=[]
 for(const e of document.querySelectorAll('body *')){
 const r=e.getBoundingClientRect(),s=getComputedStyle(e)
 if(r.width<2||r.height<2||!s.fontFamily.includes('Jakarta')||!e.matches('input')&&![...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim()))continue
 const label=(e.placeholder||e.innerText||'').trim().slice(0,32)
 if(!label||label==='Aa')continue
 const style=[s.fontFamily.split(',')[0],s.fontSize,s.fontWeight,s.lineHeight,s.letterSpacing,s.padding,s.margin].join(' ')
 if(seen.has(style))continue
 seen.add(style)
 out.push([e.localName,label,style,Math.round(r.y),Math.round(r.height)])
 if(out.length>=40)break
 }
 const h=document.querySelector('h1')
 const boxes=[h,...h.parentElement.children,h.parentElement,h.parentElement.parentElement].map(e=>{
 const s=getComputedStyle(e),r=e.getBoundingClientRect()
 return [e.localName,r.y,r.bottom,s.gap,s.padding,s.margin]
 })
 return {out,boxes,classes:[h,h.nextElementSibling,document.querySelector('h2')].map(e=>[e.className,e.getAttribute('style')])}
 })
 const {root}=await session.send('DOM.getDocument')
 const {nodeId}=await session.send('DOM.querySelector',{nodeId:root.nodeId,selector:'h1'})
 const fonts=await session.send('CSS.getPlatformFontsForNode',{nodeId})
 console.log(width,JSON.stringify({fonts,...rows}))
 }
 }finally{await browser.close()}
})()
