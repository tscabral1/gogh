import test from 'node:test'
import assert from 'node:assert/strict'
import {menubarLayout,menubarTitle} from '../dist/.gogh/scripts/menubar.mjs'

test('Menubar adapts the bar to the space and input',()=>{
  assert.deepEqual(menubarLayout(767,true,'mouse'),{layout:'button',panel:'bottom-sheet'})
  assert.deepEqual(menubarLayout(768,false,'touch'),{layout:'button',panel:'bottom-sheet'})
  assert.deepEqual(menubarLayout(1023,true,'mouse'),{layout:'bar',panel:'dropdown'})
  assert.deepEqual(menubarLayout(1024,false,'keyboard'),{layout:'bar-with-overflow',panel:'dropdown'})
})
test('Menubar only swaps titles for hover after explicit opening',()=>{
  assert.equal(menubarTitle(null,'hover','File'),null)
  for (const event of ['click','touch','keyboard']) {
    const open=menubarTitle(null,event,'File')
    assert.equal(open,'File')
    const next=menubarTitle(open,'hover','Edit')
    assert.equal(next,'Edit')
    assert.equal(menubarTitle(next,'close'),null)
  }
})
