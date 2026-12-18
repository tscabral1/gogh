import test from 'node:test'
import assert from 'node:assert/strict'
import {chartChoice} from '../scripts/chart-choice.mjs'

test('chooses representation for purpose', () => {
  const goals = ['time','categories','ranking','periods','percentages','frequency',
    'correlation','cumulative','inline-trend','goal','value','precision','unknown']
  assert.deepEqual(goals.map(goal => chartChoice(goal).type),
    ['line','bar','horizontal-bar','grouped-bar','stacked-100','histogram',
      'scatter','area','sparkline','progress','indicator','table',null])
})
test('distinguishes series categories and comparison percentage of composition', () => {
  assert.equal(chartChoice('parts').type, null)
  assert.equal(chartChoice('parts',{categories:0}).type, null)
  assert.deepEqual(chartChoice('parts',{categories:5,series:1}),{type:'doughnut',reviewSeries:false})
  assert.deepEqual(chartChoice('parts',{categories:6,series:1}),{type:'bar',reviewSeries:false})
  assert.equal(chartChoice('percentages',{categories:3}).type,'stacked-100')
  assert.equal(chartChoice('time',{series:5}).reviewSeries,false)
  assert.equal(chartChoice('time',{series:6}).reviewSeries,true)
})
