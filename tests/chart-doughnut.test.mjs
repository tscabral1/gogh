import test from 'node:test'
import assert from 'node:assert/strict'
import {chartDoughnut} from '../dist/.gogh/scripts/chart-doughnut.mjs'

const options={width:320,surface:'#ffffff'}
const items=[{label:'A',value:1,color:'#737373',hoverColor:'#525252'},
  {label:'B',value:3,color:'#171717',hoverColor:'#262626'}]
test('thread separates absence, invalid values, total zero and excess categories',()=>{
  for(const [value,state] of [[null,'missing'],[NaN,'missing'],[-1,'invalid'],[0,'empty']])
    assert.equal(chartDoughnut([{value}],options).state,state)
  assert.equal(chartDoughnut([],options).state,'empty')
  assert.equal(chartDoughnut([...items,...items,items[0]],options).state,'ready')
  assert.equal(chartDoughnut([...items,...items,...items],options).state,'bar')
  assert.equal(chartDoughnut([{value:1}],options).state,'needs-colors')
})
test('thread keeps identity, precision, optional natural order and 70% opening',()=>{
  const {rows,total,config}=chartDoughnut(items,options)
  assert.equal(total,4)
  assert.deepEqual(rows.map(r=>r.share),[0.75,0.25])
  assert.deepEqual(config.data.labels,['B','A'])
  assert.deepEqual(config.data.datasets[0].backgroundColor,['#171717','#737373'])
  assert.equal(config.data.datasets[0].borderWidth,2)
  assert.equal(config.data.datasets[0].hoverOffset,0)
  assert.equal(config.options.cutout,'70%')
  assert.equal(config.options.animation,false)
  assert.deepEqual(chartDoughnut(items,{...options,naturalOrder:true}).config.data.labels,['A','B'])
})
test('thread uses responsive limits and adapts the caption on tablet',()=>{
  for(const [width,sideFits,diameter,valueSize,descriptionSize,legend] of [
    [767,true,220,20,12,'bottom'],[768,false,260,24,14,'bottom'],
    [1023,true,260,24,14,'right'],[1024,false,300,28,14,'right']]){
    assert.deepEqual(chartDoughnut(items,{...options,width,sideFits}).layout,
      {diameter,valueSize,descriptionSize,legend,gap:4})
  }
})
