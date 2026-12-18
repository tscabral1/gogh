const { chromium } = require('playwright')
const assert = require('node:assert/strict')
const js = require('node:fs').readFileSync(require.resolve('../dist/.gogh/scripts/theme.js'),'utf8')
;(async()=>{
  const browser=await chromium.launch({channel:'chrome'})
  try {
    const p=await browser.newPage({colorScheme:'dark',offline:true})
    await p.route('**/*',route=>route.fulfill({contentType:'text/html',body:`<!doctype html>
      <script data-theme-key="project:test">${js}</script>
      <script>window.initial=document.documentElement.dataset.theme</script>
      <body>Test</body>`}))
    async function check(mode,theme,initial=false) {
      await p.waitForFunction(value=>document.documentElement.dataset.theme===value,theme,{timeout:2500})
      assert.deepEqual(await p.evaluate(()=>[GoghTheme.mode,document.documentElement.style.colorScheme]),[mode,theme])
      if(initial) assert.equal(await p.evaluate(()=>window.initial),theme)
    }
    await p.goto('https://gogh.test/')
    await check('system','dark',true)
    await p.emulateMedia({colorScheme:'light'})
    await check('system','light')
    await p.evaluate(()=>GoghTheme.set('dark'))
    await p.reload()
    await check('dark','dark',true)
    await p.evaluate(()=>GoghTheme.set('light'))
    await p.emulateMedia({colorScheme:'dark'})
    await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))))
    await check('light','light')
    await p.reload()
    await check('light','light',true)
    await p.evaluate(()=>GoghTheme.set('system'))
    await check('system','dark')
    assert.equal(await p.evaluate(()=>localStorage.getItem('project:test')),'system')
    await p.evaluate(()=>localStorage.setItem('project:test','invalid'))
    await p.reload()
    await check('system','dark',true)
    await p.addInitScript(()=>Object.defineProperty(window,'localStorage',{get(){throw Error('blocked')}}))
    await p.reload()
    await check('system','dark',true)
    await p.evaluate(()=>GoghTheme.set('light'))
    await check('light','light')
    console.log('Themes OK')
  } finally {await browser.close()}
})()
