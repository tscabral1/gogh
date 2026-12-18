const { chromium } = require('playwright')
const assert = require('node:assert/strict')
const { pathToFileURL } = require('node:url')
const { resolve } = require('node:path')

;(async () => {
  const browser = await chromium.launch({channel:'chrome'})
  try {
    const page = await browser.newPage({offline:true})
    const requests = []
    page.on('request', r => requests.push(r.url()))
    await page.goto(pathToFileURL(resolve('tests/fonts.html')).href)
    const session = await page.context().newCDPSession(page)
    await session.send('DOM.enable')
    await session.send('CSS.enable')
    const {root} = await session.send('DOM.getDocument')
    for (const style of ['normal','italic']) {
      if (style==='italic') {
        await page.addStyleTag({url:'../dist/.gogh/assets/fonts/italic.css'})
        await page.evaluate(async()=>{document.body.offsetHeight; await document.fonts.ready})
        assert.equal(requests.filter(url=>url.endsWith('.woff2')).length,1,'Unused italics should not trigger a font request')
      }
      await page.evaluate(async style=>{
        document.body.style.fontStyle=style
        document.body.offsetHeight
        await document.fonts.ready
      },style)
      for (const weight of [400,500,600,700]) {
        const selector = '#w'+weight
        const {nodeId} = await session.send('DOM.querySelector',{nodeId:root.nodeId,selector})
        const {fonts} = await session.send('CSS.getPlatformFontsForNode',{nodeId})
        assert.equal(fonts.length,1,JSON.stringify(fonts))
        assert.equal(fonts[0].familyName,'Plus Jakarta Sans')
        assert.ok(fonts[0].isCustomFont)
        const actual = await page.locator(selector).evaluate(e=>{
          const s=getComputedStyle(e)
          return [s.fontWeight,s.fontStyle,s.fontSynthesis]
        })
        assert.deepEqual(actual,[String(weight),style,'none'])
      }
      assert.ok(requests.every(url=>url.startsWith('file:')))
      const variants = style==='normal' ? ['normal'] : ['normal','italic']
      const loaded = await page.evaluate(()=>Array.from(document.fonts)
        .filter(face=>face.status==='loaded').map(face=>face.style).sort())
      assert.deepEqual(loaded,[...variants].sort())
      assert.deepEqual(requests.filter(url=>url.endsWith('.woff2')).map(url=>url.split('/').at(-1)),
        variants.map(variant=>'plus-jakarta-sans-latin-wght-'+variant+'.woff2'))
      console.log(style,'OK',requests.filter(url=>url.endsWith('.woff2')))
    }
  } finally { await browser.close() }
})()
