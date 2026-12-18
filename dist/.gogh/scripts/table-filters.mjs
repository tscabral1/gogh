export function filterLayout(width, {advanced=false, costly=false}={}) {
  const directLimit=width<768 ? 0 : width<1024 ? 1 : 3
  const panel=width<768 ? 'bottom-sheet' : advanced ? 'drawer' : 'popover'
  return {directLimit,panel,confirmPanel:costly || panel!=='popover',confirmDirect:costly}
}

function present(value) {
  if (Array.isArray(value)) return value.some(present)
  if (value && typeof value==='object') return Object.values(value).some(present)
  return value!=null && (typeof value!=='string' || value.trim()!=='')
}

function normalize(filters) {
  return Object.fromEntries(Object.entries(filters).filter(([,v])=>present(v))
    .map(([key,v])=>[key,Array.isArray(v)?v.filter(present):v]))
}

export function filterCount(state) {
  return Object.keys(normalize(state.filters)).length
}

function applyFilters(state,filters) {
  const saved={...state,draft:null}
  if (JSON.stringify(normalize(state.filters))===JSON.stringify(filters)) return saved
  return {...saved,filters,pageIndex:0,selectedIds:[]}
}

// set and clear operate in draft when the panel requires confirmation.
export function filterStep(state,action,key,value) {
  const editing=state.draft!=null
  if (action==='open') return {...state,draft:structuredClone(state.filters)}
  if (action==='cancel') return {...state,draft:null}
  if (action==='apply') return editing ? applyFilters(state,normalize(state.draft)) : state
  if (!['set','clear','remove'].includes(action)) throw Error('Unknown filter action')
  const next=action==='clear'?{}:normalize({...(state.draft??state.filters),[key]:action==='remove'?null:value})
  return editing ? {...state,draft:next} : applyFilters(state,next)
}

export function filterRows(rows,state,matchers={}) {
  if (state.serverPagination) return rows
  const criteria=Object.entries(normalize(state.filters))
  return rows.filter(row=>criteria.every(([key,value])=>{
    const values=Array.isArray(value)?value:[value]
    const match=Object.hasOwn(matchers,key)?matchers[key]:(actual,wanted)=>actual===wanted
    return values.some(wanted=>match(row[key],wanted,row))
  }))
}

export function publicFilters(url,state,publicKeys) {
  const result=new URL(url)
  const filters=normalize(state.filters)
  for (const key of publicKeys) {
    result.searchParams.delete(key)
    if (!Object.hasOwn(filters,key)) continue
    for(const value of [filters[key]].flat())
      if (['string','number','boolean'].includes(typeof value))
        result.searchParams.append(key,String(value))
  }
  return result
}

export function latestFilters(request,render,onError) {
  let current
  function cancel(){ current?.abort() }
  async function run(state) {
    cancel()
    const {signal}=current=new AbortController()
    const {filters,sort,pageIndex,pageSize}=state
    let result
    try { result=await request({filters:normalize(filters),sort,pageIndex,pageSize},signal) }
    catch(error) { if (!signal.aborted) onError(error); return }
    if (!signal.aborted) render(result)
  }
  return {run,cancel}
}
