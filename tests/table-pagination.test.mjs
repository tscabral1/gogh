import test from 'node:test'
import assert from 'node:assert/strict'
import {pagination,resizePage,pageSizes} from '../dist/.gogh/scripts/table-pagination.mjs'

const input={context:'report',width:1024,total:145,pageIndex:1}
test('pagination uses the strategy by context and approved quantities',()=>{
  assert.deepEqual(pageSizes,[10,20,30,50,100])
  for (const [strategy,contexts] of [
    ['simple',['admin','dashboard','registry','transactions','logs']],
    ['numbered',['report','public-search','catalog']],['more',['feed','timeline']]
  ]) for(const context of contexts) assert.equal(pagination({...input,context}).strategy,strategy)
  assert.equal(pagination({...input,context:'unknown'}),null)
  const page=pagination(input)
  assert.deepEqual([page.pageSize,page.firstRecord,page.lastRecord,page.pages],[10,11,20,15])
})
test('limits numbers by width and includes the current page',()=>{
  for(const [width,max] of [[320,3],[767,3],[768,5],[1023,5],[1024,7]]){
    for(let pageIndex=0;pageIndex<15;pageIndex++){
      const page=pagination({...input,width,pageIndex})
      assert.equal(page.numbers.length,max)
      assert.ok(page.numbers.includes(pageIndex+1))
      assert.ok(page.numbers.every(n=>n>=1 && n<=15))
      assert.equal(page.showEnds,width>=1024)
      assert.equal(page.showSize,width>=768)
      assert.equal(page.previous,pageIndex>0)
      assert.equal(page.next,pageIndex<14)
    }
  }
  assert.ok(pagination({...input,width:768,room:true}).showEnds)
  assert.ok(pagination({...input,width:320,room:true}).showSize)
})
test('hides navigation without additional pages and fixes page after total reduction',()=>{
  for(const total of [0,1,10]) {
    const page=pagination({...input,total})
    assert.equal(page.showNavigation,false)
    assert.deepEqual(page.numbers,[])
  }
  const page=pagination({...input,pageIndex:99})
  assert.deepEqual([page.pageIndex,page.firstRecord,page.lastRecord],[14,141,145])
  assert.equal(pagination({...input,context:'feed',pageIndex:14}).showNavigation,false)
})
test('total unknown respects server signals without creating pages',()=>{
  const page=pagination({...input,total:null,hasPrevious:true,hasNext:false})
  assert.equal(page.strategy,'adjacent')
  assert.equal(page.pages,null)
  assert.deepEqual(page.numbers,[])
  assert.ok(page.previous && !page.next && !page.showEnds)
})
test('change quantity preserves filters, sorting and ID selection',()=>{
  const state={pageIndex:5,pageSize:10,selectedIds:['a'],filters:{status:'open'},sort:{id:'name'}}
  assert.deepEqual(resizePage(state,30),{...state,pageSize:30,pageIndex:0})
  assert.equal(resizePage(state,10),state)
  assert.throws(()=>resizePage(state,'All'),RangeError)
  assert.equal(pagination({...input,pageSize:800}).pageSize,10)
})
