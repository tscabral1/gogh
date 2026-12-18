// Choose the export scope before requesting authorized records from the data source.
export function exportPlan({selectedIds=[], filters={}, sort=null, columns, currentPage=false, pageIndex=0, pageSize=10}) {
  const ids=[...new Set(selectedIds)]
  const fields=columns.filter(c=>c.exportable===true && c.authorized===true &&
    !c.hiddenByUser && !['actions','selection','checkbox'].includes(c.type)).map(c=>c.id)
  const scope=currentPage?'page':ids.length?'selection':Object.keys(filters).length?'filtered':'all'
  return {scope,fields,filters,sort,...(scope==='selection'?{ids}:{}),
    ...(scope==='page'?{pageIndex,pageSize}:{})}
}
