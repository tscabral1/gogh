// Color values come from the project theme. Visual order does not change these colors.
export function chartDoughnut(items, {width, surface, naturalOrder=false, sideFits=false}) {
  if (!items.length) return {state:'empty'}
  if (items.some(item => !Number.isFinite(item.value))) return {state:'missing'}
  if (items.some(item => item.value < 0)) return {state:'invalid'}
  const total = items.reduce((sum,item) => sum + item.value, 0)
  if (!Number.isFinite(total)) return {state:'invalid'}
  if (!total) return {state:'empty'}
  if (items.length > 5) return {state:'bar'}
  if (!surface || items.some(item => !item.color || !item.hoverColor)) return {state:'needs-colors'}
  const rows = items.map(item => ({...item,share:item.value/total}))
  if (!naturalOrder) rows.sort((a,b) => b.value-a.value)
  const [diameter,valueSize,descriptionSize] = width < 768 ? [220,20,12] :
    width < 1024 ? [260,24,14] : [300,28,14]
  const legend = width >= 1024 || (width >= 768 && sideFits) ? 'right' : 'bottom'
  return {
    state:'ready',total,rows,
    layout:{diameter,valueSize,descriptionSize,legend,gap:4},
    config:{
      type:'doughnut',
      data:{labels:rows.map(r=>r.label),datasets:[{
        data:rows.map(r=>r.value),
        backgroundColor:rows.map(r=>r.color),hoverBackgroundColor:rows.map(r=>r.hoverColor),
        borderColor:surface,hoverBorderColor:surface,borderWidth:2,hoverBorderWidth:2,
        borderRadius:0,offset:0,hoverOffset:0,spacing:0
      }]},
      options:{
        cutout:'70%',rotation:0,circumference:360,animation:false,
        plugins:{legend:{display:false},colors:{enabled:false}}
      }
    }
  }
}
