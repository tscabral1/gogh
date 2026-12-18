// Apply dataset to each series. Use the same stack for segments of the same stack.
export function chartBar(width, categories, {grouped=false, stacked=false,
  ranking=false, longLabels=false, horizontal=false} = {}) {
  const [single, group, limit] = width < 768 ? [32,20,6] :
    width < 1024 ? [40,28,10] : [48,36,12]
  const indexAxis = horizontal || ranking || longLabels || categories > limit ? 'y' : 'x'
  const valueAxis = indexAxis === 'x' ? 'y' : 'x'
  return {
    dataset: {
      borderRadius: 4, borderSkipped: 'start', borderWidth: 0,
      categoryPercentage: 0.8, barPercentage: 0.8,
      maxBarThickness: grouped ? group : single
    },
    options: {
      indexAxis, animation: false,
      scales: {
        [indexAxis]: {stacked, ticks: {minRotation: 0, maxRotation: 0}},
        [valueAxis]: {stacked, beginAtZero: true}
      }
    }
  }
}
