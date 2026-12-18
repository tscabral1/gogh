const expandable = ['users','customers','orders','products','transactions']
const scrollable = ['financial-report','compare-products','compare-plans','statistics','logs','spreadsheet']

// fits receives the visible identifiers and indicates if the trigger also occupies space.
export function tableLayout({width, purpose, columns, fits}) {
  if (![...expandable,...scrollable].includes(purpose)) return null
  const visible = columns.map(c=>c.id)
  const details = []
  const result = () => ({visible, details, scroll:!fits(visible,details.length>0)})
  if (width>=1024 || scrollable.includes(purpose)) return result()
  if (width>=768 && fits(visible,false)) return result()
  if (columns.some(c=>!['P1','P2','P3','P4','actions'].includes(c.priority))) return null
  for (const priority of ['P4','P3','P2']) {
    for (const col of columns) {
      if (col.priority!==priority) continue
      if (priority!=='P4' && fits(visible,details.length>0)) break
      visible.splice(visible.indexOf(col.id),1)
      details.push(col.id)
    }
  }
  return result()
}

// Native trigger and line of details connected by ID. The caller saves the state per record.
export function bindRowToggle(button, onChange=()=>{}) {
  const row=button.ownerDocument.getElementById(button.getAttribute('aria-controls'))
  if (!row) throw Error('Missing detail line')
  const content=row.querySelector('td > dl')
  let animation
  row.hidden=button.getAttribute('aria-expanded')!=='true'
  button.setAttribute('aria-expanded',String(!row.hidden))
  function toggle() {
    const open=button.getAttribute('aria-expanded')!=='true'
    animation?.cancel()
    if (!open && row.contains(row.ownerDocument.activeElement)) button.focus()
    button.setAttribute('aria-expanded',String(open))
    row.hidden=false
    row.inert=!open
    const duration=matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 200
    if (duration && content?.animate) {
      animation=content.animate({opacity:open?[0,1]:[1,0]},{duration,easing:open?'ease-out':'ease-in'})
      animation.onfinish=()=>{row.hidden=button.getAttribute('aria-expanded')!=='true'}
    } else row.hidden=!open
    onChange(open)
  }
  button.addEventListener('click',toggle)
  return ()=>{button.removeEventListener('click',toggle);animation?.cancel();row.hidden=button.getAttribute('aria-expanded')!=='true'}
}
