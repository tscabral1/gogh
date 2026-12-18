import test from 'node:test'
import assert from 'node:assert/strict'
import {chartBar} from '../dist/.gogh/scripts/chart-bar.mjs'

test('bars use the limits of each width without cutting categories',()=>{
  for(const [width,normal,group,limit] of [[320,32,20,6],[767,32,20,6],
    [768,40,28,10],[1023,40,28,10],[1024,48,36,12]]) {
    const {dataset,options}=chartBar(width,limit)
    assert.equal(dataset.maxBarThickness,normal)
    assert.equal(chartBar(width,limit,{grouped:true}).dataset.maxBarThickness,group)
    assert.equal(options.indexAxis,'x')
    assert.ok(options.scales.y.beginAtZero)
    assert.equal(chartBar(width,limit+1).options.indexAxis,'y')
  }
})
test('horizontal bars and batteries preserve origin, limits and corners',()=>{
  for(const option of [{ranking:true},{longLabels:true},{horizontal:true}]) {
    const {dataset,options}=chartBar(1024,3,{...option,stacked:true})
    assert.equal(options.indexAxis,'y')
    assert.ok(options.scales.x.beginAtZero && options.scales.x.stacked && options.scales.y.stacked)
    assert.equal(options.animation,false)
    assert.equal(dataset.borderRadius,4)
    assert.equal(dataset.borderSkipped,'start')
    assert.equal(dataset.categoryPercentage,0.8)
    assert.equal(dataset.barPercentage,0.8)
    assert.equal(dataset.borderWidth,0)
  }
})
