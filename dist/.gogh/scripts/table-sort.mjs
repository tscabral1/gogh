const textTypes = ['text','name','category','id']
const numericTypes = ['number','money','percent','date','time']

function firstDirection({type,order}) {
  if (type==='status' && !order?.length) throw Error('Confirm the functional order of status.')
  if (![...textTypes,...numericTypes,'status'].includes(type)) throw Error('Column unsorted.')
  return ['money','percent','date','time'].includes(type) ? 'descending' : 'ascending'
}

export function changeSort(state, column) {
  const first = firstDirection(column)
  let direction = first
  if (state.sort?.id===column.id) {
    direction = state.sort.direction===first
      ? (first==='ascending' ? 'descending' : 'ascending') : null
  }
  return {...state, pageIndex:0, sort:direction ? {id:column.id,direction} : null}
}

// rows contains the filtered records in the original order or the page received from the server.
export function sortedRows(rows, state, columns, locale) {
  if (!state.sort || state.serverPagination) return rows
  const column = columns.find(c=>c.id===state.sort.id)
  firstDirection(column)
  const collator = new Intl.Collator(locale)
  const sign = state.sort.direction==='ascending' ? 1 : -1
  function key(row) {
    const raw = column.value ? column.value(row) : row[column.id]
    if (raw==null || (typeof raw==='string' && !raw.trim())) return null
    if (column.type==='status') {
      const index=column.order.indexOf(raw)
      if (index<0) throw Error('Status outside the approved functional order.')
      return index
    }
    if (textTypes.includes(column.type)) return String(raw)
    if (!Number.isFinite(raw)) throw TypeError('Provide a raw numeric value.')
    return raw
  }
  return rows.map(row=>({row,k:key(row)})).sort(({k:a},{k:b})=>{
    if (a===null || b===null) return Number(a===null)-Number(b===null)
    return sign * (typeof a==='string' ? collator.compare(a,b) : a-b)
  }).map(entry=>entry.row)
}

export function bindSortHeader(th, column, state, activate) {
  const button=th.querySelector('button')
  const direction=state.sort?.id===column.id ? state.sort.direction : null
  if (direction) th.setAttribute('aria-sort',direction)
  else th.removeAttribute('aria-sort')
  button.onclick=()=>activate(column)
  return direction==='ascending' ? 'ArrowUp' : direction==='descending' ? 'ArrowDown' : 'ArrowUpDown'
}

// Call once for confirmed change in a role="status" region already assembled.
export function announceSort(region, state, columns) {
  if (!state.sort) {
    region.textContent='Original order restored.'
    return
  }
  const column=columns.find(c=>c.id===state.sort.id)
  const asc=state.sort.direction==='ascending'
  const order=column.type==='status' ? (asc?'custom':'reverse custom') :
    (asc?'ascending':'descending')
  region.textContent=column.label+' in '+order+' order.'
}
