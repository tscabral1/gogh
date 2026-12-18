const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const template=require('node:fs').readFileSync(require.resolve('../dist/.gogh/references/interactions.css.template'),'utf8')
;(async()=>{
  const browser=await chromium.launch({channel:'chrome'})
  try {
    for(const hasTouch of [false,true]){
      const p=await browser.newPage({offline:true,hasTouch})
      await p.setContent(`<style>
        button{background:white;border:1px solid black;width:100px;height:48px;
        --gogh-hover-bg:red;--gogh-hover-border:blue;--gogh-active:green}
        </style><button data-gogh-control="secondary" data-gogh-active="bg">Test</button>
        <button disabled data-gogh-control="secondary">Inactive</button>
        <a href="#" data-gogh-control="link" style="text-decoration-line:none">Link</a>`)
      await p.addStyleTag({path:require.resolve('../dist/.gogh/references/motion.css')})
      await p.addStyleTag({content:template})
      const b=p.locator('button').first()
      const state=el=>el.evaluate(e=>{
        const s=getComputedStyle(e)
        return [s.backgroundColor,s.borderColor,s.cursor,s.fontWeight,e.offsetWidth,e.offsetHeight,s.transform]
      })
      const initial=await state(b)
      await b.hover()
      await b.evaluate(el=>Promise.all(el.getAnimations().map(a=>a.finished)))
      const hover=await state(b)
      assert.equal(hover[0],hasTouch?'rgb(255, 255, 255)':'rgb(255, 0, 0)')
      assert.equal(hover[1],hasTouch?'rgb(0, 0, 0)':'rgb(0, 0, 255)')
      assert.equal(hover[2],'pointer')
      assert.deepEqual(hover.slice(3),initial.slice(3))
      await p.mouse.down()
      const active=await state(b)
      assert.equal(active[0],'rgb(0, 128, 0)')
      assert.deepEqual(active.slice(3),initial.slice(3))
      assert.equal(await b.evaluate(el=>getComputedStyle(el).transitionDuration),'0s')
      await p.mouse.up()
      await p.addStyleTag({path:require.resolve('../dist/.gogh/references/semantic-colors.css')})
      await p.evaluate(()=>document.body.insertAdjacentHTML('beforeend','<button data-gogh-control="destructive" data-gogh-active="bg"><svg width="16" height="16" stroke="currentColor"></svg>Delete</button>'))
      const del=p.locator('[data-gogh-control=destructive]')
      for(const [theme,fg,rest,over,pressed] of [
        ['light','rgb(255, 255, 255)','rgb(185, 28, 28)','rgb(153, 27, 27)','rgb(127, 29, 29)'],
        ['dark','rgb(36, 8, 8)','rgb(248, 113, 113)','rgb(252, 165, 165)','rgb(239, 68, 68)']
      ]){
        const check=async bg=>{
          await del.evaluate(el=>Promise.all(el.getAnimations().map(a=>a.finished)))
          assert.deepEqual(await del.evaluate(el=>{
            const s=getComputedStyle(el)
            return [s.color,getComputedStyle(el.firstChild).stroke,s.backgroundColor,s.transform,s.boxShadow]
          }),[fg,fg,bg,'none','none'])
        }
        await p.mouse.move(1,1)
        await p.evaluate(t=>document.documentElement.dataset.theme=t,theme)
        await check(rest)
        await del.hover()
        await check(hasTouch?rest:over)
        await p.mouse.down()
        await check(pressed)
        await p.mouse.up()
      }
      const disabled=p.locator(':disabled')
      await disabled.hover()
      const off=await state(disabled)
      assert.equal(off[0],initial[0])
      assert.equal(off[2],'not-allowed')
      const link=p.locator('a')
      await link.evaluate(e=>e.removeAttribute('style'))
      await p.addStyleTag({content:'a {text-decoration-line:none}'})
      await link.hover()
      assert.equal(await link.evaluate(e=>getComputedStyle(e).textDecorationLine),hasTouch?'none':'underline')
      for(const reducedMotion of ['no-preference','reduce']){
        await p.emulateMedia({reducedMotion})
        const values=await p.evaluate(()=>{
          const el=document.body.appendChild(document.createElement('div'))
          const result=['instant','fast','normal','medium','slow'].map(key=>{
            el.style.transitionDuration='var(--gogh-motion-'+key+')'
            return getComputedStyle(el).transitionDuration
          })
          el.remove()
          return result
        })
        assert.deepEqual(values,reducedMotion==='reduce'?Array(5).fill('0s'):['0s','0.1s','0.15s','0.2s','0.25s'])
      }
      console.log({hasTouch},'OK')
      await p.close()
    }
  } finally {await browser.close()}
})()
