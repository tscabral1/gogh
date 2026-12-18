import test from 'node:test'
import assert from 'node:assert/strict'
import {chartLine} from '../dist/.gogh/scripts/chart-line.mjs'

test('continuous lines use monotonic curve without filling or joining gaps',()=>{
  const {dataset,options}=chartLine()
  assert.equal(dataset.cubicInterpolationMode,'monotone')
  assert.equal(dataset.spanGaps,false)
  assert.equal(dataset.fill,false)
  assert.equal(dataset.borderWidth,2)
  assert.equal(options.animation,false)
  for (const input of [{linear:true},{discrete:true}]) {
    const line=chartLine(input).dataset
    assert.equal(line.cubicInterpolationMode,'default')
    assert.equal(line.tension,0)
  }
})
test('traced history and conditional markers of 3px and 5px',()=>{
  const opts={historical:true,multiple:true,needsMarkers:true}
  const line=chartLine(opts).dataset
  assert.ok(line.borderDash.length)
  assert.equal(line.borderWidth,2)
  assert.equal(line.pointRadius,3)
  assert.equal(line.pointHoverRadius,5)
  for (const change of [{multiple:false},{overlapping:true},{needsMarkers:false}])
    assert.equal(chartLine({...opts,...change}).dataset.pointRadius,0)
})
