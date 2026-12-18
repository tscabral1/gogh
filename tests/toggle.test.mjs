import test from 'node:test'
import assert from 'node:assert/strict'
import {toggleLimit,toggleSelection as select} from '../dist/.gogh/scripts/toggle.mjs'

test('Gogh limits for alternation',()=>{
  assert.deepEqual([320,767,768,1024].map(toggleLimit),[3,3,5,5])
})
for (const mode of ['single','multiple']) {
  test('alternation '+mode+' keeps selection required and allows replacement',()=>{
    const config={mode,required:true}
    assert.deepEqual(select(['a'],[],config),['a'])
    assert.deepEqual(select(['a'],['b'],config),['b'])
    assert.deepEqual(select(['a'],['a','b'],config),mode==='single'?['a']:['a','b'])
    assert.deepEqual(select(['a'],[],{mode,required:false}),[])
    assert.throws(()=>select([],[],{mode}),TypeError)
  })
}
