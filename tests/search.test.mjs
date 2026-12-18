import test from 'node:test'
import assert from 'node:assert/strict'
import {suggestions,visibleOptions} from '../dist/.gogh/scripts/search.mjs'

test('search waits 300ms, cancels and ignores old answers',async t=>{
  t.mock.timers.enable({apis:['setTimeout']})
  const pending=[],results=[],errors=[]
  const s=suggestions((q,signal)=>new Promise((resolve,reject)=>pending.push({q,signal,resolve,reject})),r=>results.push(r),e=>errors.push(e))
  s.update('a')
  t.mock.timers.tick(299)
  s.update('ab')
  t.mock.timers.tick(299)
  assert.equal(pending.length,0)
  t.mock.timers.tick(1)
  assert.equal(pending[0].q,'ab')
  s.update('abc')
  assert.ok(pending[0].signal.aborted)
  t.mock.timers.tick(300)
  pending[1].resolve('current')
  pending[0].resolve('previous')
  await Promise.resolve()
  assert.deepEqual(results,['current'])
  s.update('de')
  s.update('')
  t.mock.timers.tick(300)
  assert.equal(pending.length,2)
  s.update('ef')
  t.mock.timers.tick(300)
  s.cancel()
  pending[2].reject(new Error('old'))
  await Promise.resolve()
  assert.deepEqual(errors,[])
})

test('a character does not trigger suggestions and return to a closes the list',t=>{
  t.mock.timers.enable({apis:['setTimeout']})
  let calls=0,closed=0,signal
  const s=suggestions((q,token)=>{calls++;signal=token;return []},()=>{},assert.fail,300,{close:()=>closed++})
  s.update('a')
  t.mock.timers.tick(301)
  assert.equal(calls,0)
  s.update('ab')
  t.mock.timers.tick(300)
  assert.equal(calls,1)
  s.update('a')
  assert.ok(signal.aborted)
  assert.equal(closed,2)
})
test('responsive count considers duplicates, tap and height available',()=>{
  const rows=[0,0,1,2,3,4,5,6,7,8,9]
  for(const [width,n] of [[320,5],[767,5],[768,6],[1023,6],[1024,8]]){
    assert.deepEqual(visibleOptions(rows,{width,height:600}),Array.from({length:n},(_,i)=>i))
  }
  assert.equal(visibleOptions(rows,{width:1200,height:132,touch:false}).length,3)
  assert.equal(visibleOptions(rows,{width:1200,height:132,touch:true}).length,2)
  assert.equal(visibleOptions(rows,{width:320,height:120,measure:()=>64}).length,1)
})
