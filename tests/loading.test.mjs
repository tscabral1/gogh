import {test} from 'node:test'
import assert from 'node:assert/strict'
import {createSubmission} from '../dist/.gogh/scripts/loading.mjs'

for (const duration of [199,200,800]) {
  test('sending of '+duration+'ms without duplicates or artificial delays', async t=>{
    t.mock.timers.enable({apis:['setTimeout']})
    const states=[]
    const send=createSubmission(s=>states.push([s.busy,s.visible]))
    const work=Promise.withResolvers()
    let calls=0
    const request=()=>{calls++;return work.promise}
    const result=send(request)
    assert.equal(send(request),result)
    assert.equal(calls,1)
    t.mock.timers.tick(199)
    assert.deepEqual(states,[[true,false]])
    t.mock.timers.tick(duration-199)
    if(duration>=200) assert.deepEqual(states.at(-1),[true,true])
    work.resolve('ok')
    assert.equal(await result,'ok')
    t.mock.timers.tick(1000)
    assert.deepEqual(states.at(-1),[false,false])
    assert.equal(states.length,duration>=200?3:2)
  })
}
test('failure, cancellation and resubmission',async t=>{
  t.mock.timers.enable({apis:['setTimeout']})
  const states=[]
  const send=createSubmission(s=>states.push(s))
  await assert.rejects(send(()=>{throw Error('failure')}),/failure/)
  const result=send(()=>Promise.reject(new DOMException('canceled','AbortError')))
  await assert.rejects(result,{name:'AbortError'})
  assert.equal(await send(()=>42),42)
  t.mock.timers.tick(300)
  assert.equal(states.length,6)
  assert.deepEqual(states.at(-1),{busy:false,visible:false})
})
