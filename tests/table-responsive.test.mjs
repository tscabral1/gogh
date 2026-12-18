import test from 'node:test'
import assert from 'node:assert/strict'
import {tableLayout} from '../dist/.gogh/scripts/table-responsive.mjs'
const columns=['P1','P2','P3','P4','actions'].map(priority=>({id:priority,priority}))
const layout=(width,capacity,purpose='products')=>tableLayout({width,columns,purpose,
  fits:(ids,trigger)=>ids.length+Number(trigger)<=capacity})
test('expansion keeps identification and actions and transfers details by priority',()=>{
  assert.deepEqual(layout(320,5).details,['P4'])
  assert.deepEqual(layout(767,4).details,['P4','P3'])
  assert.deepEqual(layout(320,2),{visible:['P1','actions'],details:['P4','P3','P2'],scroll:true})
  assert.deepEqual(layout(768,5).details,[])
  assert.deepEqual(layout(1023,4).details,['P4','P3'])
  assert.deepEqual(layout(1024,4),{visible:columns.map(c=>c.id),details:[],scroll:true})
})
test('comparisons preserve columns and only roll when there is excess',()=>{
  for(const purpose of ['financial-report','compare-products','compare-plans','statistics','logs','spreadsheet']){
    assert.deepEqual(layout(320,2,purpose).details,[])
    assert.ok(layout(768,3,purpose).scroll)
    assert.equal(layout(1024,5,purpose).scroll,false)
  }
  assert.equal(layout(320,2,'unknown'),null)
  assert.equal(tableLayout({width:320,purpose:'orders',columns:[{id:'id'}],fits:()=>false}),null)
})
