const {chromium}=require('playwright')
const {pathToFileURL}=require('node:url')
const assert=require('node:assert/strict')
const {resolve}=require('node:path')
const test=require('node:test')
test('Each reference works offline in the sandboxed helper',async t=>{
  const {catalog}=await import('../dist/.gogh/scripts/catalog.mjs')
  const browser=await chromium.launch({channel:'chrome',headless:true})
  t.after(()=>browser.close())
  const page=await browser.newPage({offline:true,viewport:{width:320,height:800}})
  page.setDefaultTimeout(3500)
  const errors=[]
  page.on('request',r=>{if(/^https?:/.test(r.url())) errors.push(r.url())})
  page.on('pageerror',err=>errors.push(err.message.slice(0,140)))
  page.on('console',m=>{if(m.type()==='error') errors.push(m.text().slice(0,160))})
  await page.goto(pathToFileURL(resolve('dist/Gogh-Helper.html')).href)
  assert.deepEqual(errors,[])
  assert.equal(await page.locator('#component option').count(),32)
  for(const [width,theme] of [[320,'light'],[1280,'dark']]){
    await page.setViewportSize({width,height:900})
    await page.selectOption('#previewTheme',theme)
    for(const item of catalog){
      const id=item.id
      await page.selectOption('#component',id)
      const frame=page.frameLocator('#live')
      await frame.locator('main').waitFor()
      await page.waitForFunction(name=>document.querySelector('#live').title===name+' example',item.title)
      await frame.locator('html[data-theme='+theme+']').waitFor()
      const check=await frame.locator('main').evaluate(async main=>{
        await document.fonts.ready
        return [document.title,document.documentElement.dataset.theme,document.documentElement.scrollWidth<=innerWidth,
          getComputedStyle(document.body).color,main.children.length>0]
      })
      assert.deepEqual(check,[item.title+' | Gogh',theme,true,theme==='light'?'rgb(23, 23, 23)':'rgb(250, 250, 250)',true],id)
      const byId=key=>frame.locator('#'+key)
      if(id==='navbar'||id==='sidebar'){
        const menu=byId('menu')
        if(await menu.isVisible())await menu.click()
        await frame.getByText('Orders',{exact:true}).click()
        assert.equal(await byId('page').innerText(),'Orders')
        assert.equal(await byId('page').evaluate(()=>location.hash),'#orders')
      }
      if(id==='tabs'){
        await byId('personal').press('ArrowRight')
        assert.equal(await byId('access').isVisible(),true)
        await byId('security').press('Home')
        assert.equal(await byId('profile').isVisible(),true)
      }
      if(id==='input'||id==='floating-label'||id==='textarea'||id==='select'){
        const control=frame.locator('input,select,textarea')
        if(id==='select')await control.selectOption({label:'Sunday'})
        else await control.fill('hello')
        await control.blur()
        await frame.locator('label').evaluate(async l=>{await Promise.all(l.getAnimations().map(a=>a.finished))})
        assert.equal(await frame.locator('label').evaluate(l=>getComputedStyle(l).top),'0px',id)
      }
      if(id==='drawer'||id==='dialog'||id==='destructive'){
        await byId('open').click()
        assert.ok(await byId('panel').isVisible())
        await page.keyboard.press('Escape')
        await byId('panel').waitFor({state:'hidden'})
        assert.equal(await byId('open').evaluate(b=>b===document.activeElement),true)
      }
      if(id==='switch'||id==='radio'||id==='checkbox'){
        const field=frame.locator('input').last()
        await field.press('Space')
        assert.ok(await field.isChecked())
      }
      if(id==='table'){await byId('sort').click();assert.equal(await frame.locator('tbody td').first().innerText(),'104')}
      if(id==='filters'){await byId('search').fill('Sam');assert.equal(await byId('count').innerText(),'Matches: 1')}
      if(id==='pagination'){await byId('next').click();assert.match(await byId('range').innerText(),/11/)}
      if(id==='error'){await frame.locator('button').click();assert.ok(await byId('problem').innerText())}
      if(id==='toast'){await byId('add').click();await byId('dismiss').click();assert.equal(await byId('notice').isVisible(),false)}
      if(id==='tooltip'){await byId('control').focus();await byId('tip').waitFor();await page.keyboard.press('Escape');await byId('tip').waitFor({state:'hidden'})}
      if(id==='popover'){await byId('open').click();await byId('info').waitFor();await page.keyboard.press('Escape')}
      if(item.group==='Charts'){
        assert.equal(await frame.locator('canvas').evaluate(c=>window.Chart.getChart(c)?.config.type),id)
        assert.equal(await frame.locator('tbody tr').count(),4)
      }
      assert.deepEqual(errors,[],id+' '+errors.join(' / '))
    }
  }
})
