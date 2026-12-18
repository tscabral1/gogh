import test from 'node:test'
import assert from 'node:assert/strict'
import {contextSurface} from '../dist/.gogh/scripts/context-menu.mjs'

const target = {width: 768, input: 'mouse', enabled: true, nativeContent: false}
test('preserves the browser by default and in protected content', () => {
  for (const change of [{enabled:false}, {nativeContent:true}, {input:'touch'}, {input:'unknown'}]) {
    assert.equal(contextSurface({...target, ...change}), 'native')
  }
  assert.equal(contextSurface({width:768, input:'mouse'}), 'native')
})
test('choose the surface by the current input and breakpoints', () => {
  for (const width of [767,768,1023,1024]) {
    for (const input of ['mouse','touch','keyboard','mouse']) {
      const sheet = width === 767 || (width !== 1024 && input === 'touch')
      assert.equal(contextSurface({...target,width,input,longPress:true}), sheet ? 'bottom-sheet' : 'context-menu')
    }
  }
})
