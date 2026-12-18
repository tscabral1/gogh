import test from 'node:test'
import assert from 'node:assert/strict'
import {pageSelection,toggleRows,selectAllFiltered,newSearch,batchLayout,batchRunner} from '../dist/.gogh/scripts/table-selection.mjs'
import {filterStep} from '../dist/.gogh/scripts/table-filters.mjs'
import {resizePage} from '../dist/.gogh/scripts/table-pagination.mjs'
import {changeSort} from '../dist/.gogh/scripts/table-sort.mjs'

const page=[{id:0},{id:1},{id:2,eligible:false}]
const all=[...page,{id:3},{id:4}]
const initial={selectedIds:[],pageIndex:1,filters:{status:'active'}}
const partial=toggleRows(initial,[page[0]],true)
const selected=toggleRows(partial,page,true)
const global=selectAllFiltered(selected,page,all,4)

test('header reflects only eligible on the page and preserves other pages',()=>{
  assert.equal(pageSelection(partial,page,4).indeterminate,true)
  assert.equal(pageSelection(initial,[page[2]],4).disabled,true)
  assert.deepEqual(selected.selectedIds,[0,1])
  assert.deepEqual(pageSelection(selected,page,4),{checked:true,indeterminate:false,disabled:false,pageCount:2,count:2,offerAll:true})
  assert.deepEqual(toggleRows(global,page,false).selectedIds,[3,4])
  assert.throws(()=>toggleRows(initial,[page[0],page[0]],true))
})
test('global range requires selected page and filtered set confirmed',()=>{
  assert.equal(pageSelection(selected,page).offerAll,false)
  assert.throws(()=>selectAllFiltered(partial,page,all,4))
  assert.throws(()=>selectAllFiltered(selected,page,page,4))
  assert.deepEqual(global.selectedIds,[0,1,3,4])
  assert.equal(pageSelection(global,page,4).offerAll,false)
})
test('selection persists in pagination, sorting and draft until you effect filters or search',()=>{
  const draft=filterStep(filterStep(global,'open'),'set','status','inactive')
  for(const state of [resizePage(global,20),changeSort(global,{id:'name',type:'name'}),
    draft,filterStep(draft,'cancel'),filterStep(global,'set','status','active')])
    assert.deepEqual(state.selectedIds,global.selectedIds)
  for(const state of [filterStep(draft,'apply'),filterStep(global,'clear'),newSearch(global,'ana')])
    assert.deepEqual(state.selectedIds,[])
})
test('batch blocks duplicates, preserves failures and ignores response in new selection',async()=>{
  const run=batchRunner()
  const request=run(global,async()=>[0,3,4])
  assert.equal(await run(global,()=>assert.fail('duplicate submission')),null)
  const result=await request
  assert.equal(result.successCount,3)
  assert.deepEqual(result.update(global).selectedIds,[1])
  assert.deepEqual(result.update(newSearch(global,'new')).selectedIds,[])
  await assert.rejects(run(global,async()=>{throw Error('failure')}))
  assert.deepEqual((await run(global,async ids=>ids)).update(global).selectedIds,[])
})
test('limit action without losing surplus menu',()=>{
  assert.deepEqual([320,767,768,1023,1024].map(w=>batchLayout(w).limit),[1,1,2,2,4])
  assert.equal(batchLayout(320).overflow,'bottom-sheet')
  assert.equal(batchLayout(768).overflow,'dropdown')
})
