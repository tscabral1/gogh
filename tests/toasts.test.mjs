import {test} from 'node:test'
import assert from 'node:assert/strict'
import {createToasts} from '../dist/.gogh/scripts/toasts.mjs'

function setup(t,device='mobile',tabletLimit){
  t.mock.timers.enable({apis:['setTimeout','Date']})
  let visible
  const queue=createToasts(rows=>visible=rows.map(row=>row.id),device,tabletLimit,()=>Date.now())
  return {...queue,tick:ms=>t.mock.timers.tick(ms),check:(...ids)=>assert.deepEqual(visible,ids)}
}
test('phone, duplication and time only after display',t=>{
  const q=setup(t)
  for(const id of [1,1,2]) q.show({id})
  q.tick(3999); q.check(1)
  q.tick(1); q.check(2)
  q.tick(3999); q.check(2)
  q.tick(1); q.check()
})
test('undo, focus and hover overlapped',t=>{
  const q=setup(t)
  q.show({id:1,undo:true})
  q.tick(3000); q.pause(1,'hover',true); q.pause(1,'focus',true)
  q.tick(9000); q.pause(1,'hover',false); q.tick(9000); q.check(1)
  q.pause(1,'focus',false); q.tick(4999); q.check(1)
  q.tick(1); q.check()
})
test('desktop, manual closing and resizing between the three limits',t=>{
  const q=setup(t,'desktop')
  for(const id of [1,2,3,4]) q.show({id})
  q.check(1,2,3); q.close(2); q.check(1,3,4)
  q.resize('mobile'); q.check(1)
  q.resize('tablet'); q.check(1,3)
  q.resize('desktop'); q.check(1,3,4)
})
test('tablet displays two by default and preserves queue time',t=>{
  const q=setup(t,'tablet')
  for(const id of [1,2,3]) q.show({id})
  q.check(1,2); q.tick(4000); q.check(3)
  q.tick(3999); q.check(3); q.tick(1); q.check()
})
test('explicit limit changes only tablet',t=>{
  const q=setup(t,'tablet',1)
  for(const id of [1,2,3]) q.show({id})
  q.check(1); q.resize('desktop'); q.check(1,2,3)
  q.resize('tablet'); q.check(1)
})
