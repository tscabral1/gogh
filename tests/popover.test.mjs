import test from 'node:test'
import assert from 'node:assert/strict'
import {popoverStep as step} from '../dist/.gogh/scripts/popover.mjs'
test('popover does not open in hover and protects edits on all outputs',()=>{
 assert.equal(step('closed','hover'),'closed')
 const clean=step('closed','trigger')
 assert.equal(clean,'editing')
 for(const action of ['trigger','Escape','outside']){
  assert.equal(step(clean,action),'closed')
  const dirty=step(clean,'edit')
  const confirm=step(dirty,action)
  assert.equal(confirm,'confirm')
  assert.equal(step(confirm,'outside'),'confirm')
  assert.equal(step(confirm,'Escape'),'dirty')
  assert.equal(step(confirm,'cancel'),'dirty')
  assert.equal(step(confirm,'discard'),'closed')
  assert.equal(step(dirty,'error'),'dirty')
  assert.equal(step(dirty,'saved'),'closed')
 }
})
