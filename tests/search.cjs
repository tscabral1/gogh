const {chromium}=require('playwright')
const assert=require('node:assert/strict')
;(async()=>{
 const {searchEscape,suggestionKey}=await import('../dist/.gogh/scripts/search.mjs')
 const b=await chromium.launch({channel:'chrome'})
 try{
  const p=await b.newPage({offline:true})
  await p.setContent('<input type="search" aria-label="Search customers" value="Ana"><button>Clear search</button><ul><li>Ana</li><li>Anabela</li></ul>')
  await p.addScriptTag({content:searchEscape.toString()+'\n'+suggestionKey.toString()})
  await p.evaluate(()=>{
    const input=document.querySelector('input'),list=document.querySelector('ul'),btn=document.querySelector('button')
    window.outerEscapes=0
    window.addEventListener('keydown',e=>{if(e.key==='Escape')window.outerEscapes++})
    const close=()=>list.hidden=true
    const clear=()=>{close();input.value='';btn.hidden=true;input.focus()}
    window.active=-1
    window.confirmed=-1
    input.onkeydown=e=>{
      if(!list.hidden)suggestionKey(e,2,active,i=>window.active=i,i=>window.confirmed=i)
      searchEscape(e,input,!list.hidden,close,clear)
    }
    btn.onclick=clear
    input.oninput=()=>btn.hidden=!input.value
  })
  const input=p.getByRole('searchbox')
  await input.focus()
  await input.press('Enter')
  assert.equal(await p.evaluate(()=>confirmed),-1)
  await input.press('ArrowDown')
  assert.equal(await p.evaluate(()=>active),0)
  await input.press('ArrowDown')
  assert.equal(await p.evaluate(()=>active),1)
  await input.press('ArrowUp')
  await input.press('Enter')
  assert.equal(await p.evaluate(()=>confirmed),0)
  assert.ok(await input.evaluate(e=>e===document.activeElement))
  await p.keyboard.press('Escape')
  assert.equal(await input.inputValue(),'Ana')
  assert.equal(await p.locator('ul').isVisible(),false)
  await p.keyboard.press('Escape')
  assert.equal(await input.inputValue(),'')
  assert.equal(await p.evaluate(()=>window.outerEscapes),0)
  assert.equal(await p.locator('button').isVisible(),false)
  await p.keyboard.press('Escape')
  assert.equal(await p.evaluate(()=>window.outerEscapes),1)
  await input.fill('Ana')
  await p.locator('button').click()
  assert.equal(await input.inputValue(),'')
  assert.ok(await input.evaluate(e=>e===document.activeElement))
  console.log('Escape and focus OK')
 }finally{await b.close()}
})()
