import test from 'node:test'
import assert from 'node:assert/strict'
import {filterLayout,filterStep as step,filterCount,filterRows,publicFilters,latestFilters} from '../dist/.gogh/scripts/table-filters.mjs'

const base={filters:{status:['a','b']},pageIndex:3,sort:{id:'name',direction:'ascending'}}
test('filters respect widths, panels and cost',()=>{
  for(const [width,count,panel] of [[320,0,'bottom-sheet'],[767,0,'bottom-sheet'],[768,1,'popover'],[1023,1,'popover'],[1024,3,'popover']]){
    const simple=filterLayout(width)
    assert.equal(simple.directLimit,count)
    assert.equal(simple.panel,panel)
    assert.equal(simple.confirmPanel,width<768)
    assert.equal(filterLayout(width,{advanced:true}).panel,width<768?'bottom-sheet':'drawer')
    const costly=filterLayout(width,{costly:true})
    assert.ok(costly.confirmDirect && costly.confirmPanel)
  }
})
test('draft does not change results and cancel preserves page',()=>{
  const edited=step(step(base,'open'),'set','amount',{min:0,max:10})
  assert.equal(filterCount(edited),1)
  assert.equal(step(edited,'cancel').pageIndex,3)
  assert.deepEqual(step(edited,'cancel').filters,base.filters)
  const saved=step(edited,'apply')
  assert.equal(filterCount(saved),2)
  assert.equal(saved.pageIndex,0)
  assert.deepEqual(saved.sort,base.sort)
  assert.equal(filterCount(step(saved,'remove','status')),1)
  assert.equal(filterCount(step(saved,'clear')),0)
})
test('And between criteria, OR between alternatives and composite range',()=>{
  const state=step(base,'set','amount',{min:0,max:10})
  const rows=[{status:'a',amount:0},{status:'b',amount:10},{status:'c',amount:3},{status:'b',amount:11}]
  assert.deepEqual(filterRows(rows,state,{amount:(v,{min,max})=>v>=min&&v<=max}),rows.slice(0,2))
  assert.equal(filterRows(rows,{...state,serverPagination:true}),rows)
  assert.equal(filterCount({filters:{zero:0,active:false,empty:[],text:' ',range:{min:null,max:''}}}),2)
})
test('URL preserves other parameters and publishes only authorized and applied criteria',()=>{
  const state=step(step(step(base,'set','secret','private'),'open'),'set','status',['c'])
  const url=publicFilters('https://example.org/?view=grid&status=old',state,['status'])
  assert.equal(url.search,'?view=grid&status=a&status=b')
})
test('remote query deletes draft and discards obsolete results and errors',async()=>{
  const pending=[],visible=[]
  const api=latestFilters((params,signal)=>new Promise((resolve,reject)=>pending.push({params,signal,resolve,reject})),
    result=>visible.push(result),err=>visible.push(err))
  const requests=[api.run(base),api.run(base),api.run(step(base,'open'))]
  assert.equal(pending[0].signal.aborted,true)
  assert.ok(!('draft' in pending[2].params))
  pending[2].resolve('current')
  pending[1].reject('earlier failure')
  pending[0].resolve('old')
  await Promise.all(requests)
  assert.deepEqual(visible,['current'])
})
