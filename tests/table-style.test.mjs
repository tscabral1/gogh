import test from 'node:test'
import assert from 'node:assert/strict'
import {tableStyle} from '../scripts/table-style.mjs'
test('table adapts the frame to context and avoids duplicate borders',()=>{
  for(const context of ['dashboard','editorial','products','pricing']){
    assert.equal(tableStyle({context}),'contained')
    for(const container of ['card','dialog','drawer'])
      assert.equal(tableStyle({context,container}),'minimal')
  }
  for(const context of ['main','dense-admin']) assert.equal(tableStyle({context}),'minimal')
  assert.equal(tableStyle({context:'dashboard',override:'minimal'}),'minimal')
  assert.equal(tableStyle({} ),null)
})
