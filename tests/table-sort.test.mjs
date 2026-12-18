import test from 'node:test'
import assert from 'node:assert/strict'
import {changeSort,sortedRows,announceSort} from '../dist/.gogh/scripts/table-sort.mjs'

const base={pageIndex:4,filters:['active'],selectedIds:['a','c']}
const money={id:'value',label:'Price',type:'money'}
const rows=[null,10,2,10,undefined,0].map((value,index)=>({index,value}))
const indices=state=>sortedRows(rows,state,[money],'pt-BR').map(r=>r.index)

test('sorts values, preserves ties and places missing values last in both directions',()=>{
  const desc=changeSort(base,money)
  const asc=changeSort(desc,money)
  assert.deepEqual(indices(desc),[1,3,2,5,0,4])
  assert.deepEqual(indices(asc),[5,2,1,3,0,4])
  assert.deepEqual(indices(changeSort(asc,money)),[0,1,2,3,4,5])
  assert.equal(desc.pageIndex,0)
  assert.deepEqual(desc.filters,base.filters)
  assert.deepEqual(desc.selectedIds,base.selectedIds)
})
test('the first direction depends on the type and restarts when changing column',()=>{
  for(const type of ['text','name','number','percent','money','date','time','category']){
    const col={id:'other',type}
    const initial=changeSort(changeSort(base,money),col)
    assert.equal(initial.sort.direction,['percent','money','date','time'].includes(type)?'descending':'ascending')
    const next=changeSort(initial,col)
    assert.notEqual(next.sort.direction,initial.sort.direction)
    assert.equal(changeSort(next,col).sort,null)
  }
})
test('remote pagination returns intact page and new status for query',()=>{
  const state=changeSort({...base,serverPagination:true},money)
  assert.equal(state.pageIndex,0)
  assert.deepEqual(state.sort,{id:'value',direction:'descending'})
  assert.equal(sortedRows(rows,state,[money],'pt-BR'),rows)
})
test('respects the locale and the specified sort order',()=>{
  const name={type:'name',id:'label'}
  const list=['Zach','Agatha'].map(label=>({label}))
  assert.equal(sortedRows(list,changeSort(base,name),[name],'pt-BR')[0].label,'Agatha')
  const status={type:'status',id:'label'}
  assert.throws(()=>changeSort(base,status),/functional/)
  status.order=['Zach','Agatha']
  assert.deepEqual(sortedRows(list,changeSort(base,status),[status],'pt-BR'),list)
  assert.throws(()=>changeSort(base,{type:'actions'}))
})
test('announces the confirmed state and restoration',()=>{
  const live={}
  announceSort(live,changeSort(base,money),[money])
  assert.equal(live.textContent,'Price in descending order.')
  announceSort(live,base,[money])
  assert.equal(live.textContent,'Original order restored.')
})
