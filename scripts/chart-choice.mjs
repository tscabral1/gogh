const defaults = new Map([
  ['time', 'line'], ['categories', 'bar'], ['ranking', 'horizontal-bar'],
  ['periods', 'grouped-bar'], ['percentages', 'stacked-100'],
  ['frequency', 'histogram'], ['correlation', 'scatter'], ['cumulative', 'area'],
  ['inline-trend', 'sparkline'], ['goal', 'progress'], ['value', 'indicator'],
  ['precision', 'table']
])

// A null result means the purpose or category count needs clarification.
export function chartChoice(goal, {categories, series} = {}) {
  let type = defaults.get(goal) ?? null
  if (goal === 'parts' && Number.isInteger(categories) && categories > 0)
    type = categories <= 5 ? 'doughnut' : 'bar'
  return {type, reviewSeries: series > 5}
}
