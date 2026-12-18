// Each row has a stable id. Set eligible to false for rows that cannot be selected.
function eligibleIds(rows) {
  const seen=new Set(), ids=[]
  for(const {id,eligible} of rows) {
    if (id==null || id==='' || seen.has(id)) throw Error('Missing or duplicate ID')
    seen.add(id)
    if (eligible!==false) ids.push(id)
  }
  return ids
}

export function pageSelection(state,rows,totalEligible) {
  const ids=eligibleIds(rows), selected=new Set(state.selectedIds)
  const count=ids.filter(id=>selected.has(id)).length
  const checked=ids.length>0 && count===ids.length
  return {checked,indeterminate:count>0 && !checked,disabled:!ids.length,
    pageCount:count,count:selected.size,
    offerAll:checked && Number.isSafeInteger(totalEligible) && totalEligible>selected.size}
}

// Just pass the clicked line or, in the header, only the visible page.
export function toggleRows(state,rows,checked) {
  const ids=new Set(state.selectedIds)
  for (const id of eligibleIds(rows)) {
    if (checked) ids.add(id)
    else ids.delete(id)
  }
  return {...state,selectedIds:[...ids]}
}

// Exclusive to the second explicit action, with the filtered set complete.
export function selectAllFiltered(state,page,filtered,totalEligible) {
  const selectedIds=eligibleIds(filtered)
  const eligible=new Set(selectedIds)
  if (eligible.size!==totalEligible || !pageSelection(state,page,totalEligible).offerAll ||
      !state.selectedIds.every(id=>eligible.has(id))) throw Error('Check the range of the selection.')
  return {...state,selectedIds}
}

export function newSearch(state,query) {
  return {...state,query,pageIndex:0,selectedIds:[]}
}

export function batchLayout(width) {
  return {limit:width<768?1:width<1024?2:4,overflow:width<768?'bottom-sheet':'dropdown'}
}

// Keep an instance per table. Run after applicable confirmation.
export function batchRunner() {
  let busy=false
  return async function run(state,execute) {
    if (busy || !state.selectedIds?.length) return null
    busy=true
    const sent=[...new Set(state.selectedIds)]
    try {
      const succeeded=new Set(await execute([...sent]))
      const failedIds=sent.filter(id=>!succeeded.has(id))
      return {successCount:sent.length-failedIds.length,failedIds,
        update(current) {
          if (current.selectedIds!==state.selectedIds) return current
          return {...current,selectedIds:failedIds}
        }}
    } finally { busy=false }
  }
}
