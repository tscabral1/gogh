// Real chip widths, including padding and target space when present.
export function chipLayout({width, available, widths, measureSummary, gap=4}) {
  const limit = width < 768 ? 1 : width < 1024 ? 2 : 3
  for (let visible=Math.min(limit,widths.length);visible>=0;visible--) {
    const hidden=widths.length-visible
    const summary=hidden ? '+'+hidden : ''
    const chips=widths.slice(0,visible).reduce((sum,w)=>sum+w,0)
    const total=chips+Math.max(0,visible+(hidden?1:0)-1)*gap+(hidden?measureSummary(summary):0)
    if (total<=available || visible===0) return {visible,hidden,summary,fits:total<=available}
  }
}

// Heights already measured by option, including targets. Spaces before gap discount.
export function selectLayout({width, above, below, heights, touch=true}) {
  const limit=width<768?6:width<1024?8:10
  const minimum=Math.max(touch?48:44,width<768?48:width<1024?44:40)
  const content=heights.map(h=>Math.max(h,minimum))
  const frame=2*(4+1)
  const desired=content.slice(0,limit).reduce((sum,h)=>sum+h,frame)
  const side=below<desired+4 && above>below?'top':'bottom'
  const available=Math.max(0,(side==='top'?above:below)-4)
  return {side,offset:4,maxHeight:Math.min(desired,available),limit,
    scroll:content.length>limit || desired>available}
}

// Returns the default before applying explicit project exceptions.
// null indicates insufficient information or situation outside the tables.
export function selectionControl({purpose, source, count}) {
  if (purpose === 'consent') return 'Checkbox'
  if (purpose === 'immediate-toggle') return 'Switch'
  if (!['single', 'multiple'].includes(purpose)) return null
  const single = purpose === 'single'
  const searchable = single ? 'Combobox with search' : 'Multiselect with Search'
  if (source === 'dynamic' || source === 'remote') return searchable
  if (source !== 'static' || !Number.isSafeInteger(count) || count < 2) return null
  if (count <= 5) return single ? 'Radio Group' : 'Checkbox Group'
  if (count <= 10) return single ? 'Select' : 'Multiselect without search'
  return searchable
}

// Reference template to test the Select contract without replacing the library keyboard.
// active and selected are indices. -1 indicates no highlight or selection.
export function selectStep(state, key, options, prefix='') {
  const {active,selected}=state
  if(key==='Escape')return {open:false,selected,active:-1}
  if(key==='Enter'||key===' '){
    if(!state.open)return {open:true,selected,active:selected}
    if(!options[active]||options[active].disabled)return state
    return {open:false,selected:active,active:-1}
  }
  const arrow=['ArrowUp','ArrowDown'].includes(key)
  if(!arrow&&!prefix)return state
  const dir=key==='ArrowUp'?-1:1
  const start=state.open?active:selected
  for(let i=1;i<=options.length;i++){
    const j=(options.length+(start<0&&dir<0?0:start)+dir*i)%options.length
    const item=options[j]
    if(item.disabled)continue
    if(arrow||item.label.toLocaleLowerCase().startsWith(prefix.toLocaleLowerCase()))
      return {open:true,selected,active:j}
  }
  return state
}
