// Remote suggestions. The application controls the list and sending the full search.
export function suggestions(request, render, onError, delay = 300, {minChars=2, close=()=>{}}={}) {
  let timer, current
  function cancel() {
    clearTimeout(timer)
    current?.abort()
    current = undefined
  }
  function update(query) {
    cancel()
    if (!query || Array.from(query.trim()).length < minChars) {
      close()
      return
    }
    const controller = current = new AbortController()
    const {signal} = controller
    timer = setTimeout(async () => {
      let rows
      try {
        rows = await request(query, signal)
      } catch (error) {
        if (!signal.aborted) onError(error)
        return
      }
      if (!signal.aborted) render(rows)
    }, delay)
  }
  return {update, cancel}
}

// Pass the useful height of the list and the height measured for each option in px.
export function visibleOptions(rows, {width, height, touch=true, key=row=>row, measure=()=>0}) {
  const max=width<768?5:width<1024?6:8
  const minimum=Math.max(touch?48:44,width<768?48:width<1024?44:40)
  const seen=new Set(), options=[]
  for (const row of rows) {
    const id=key(row)
    if (seen.has(id)) continue
    seen.add(id)
    height-=Math.max(minimum,measure(row))
    if (height<0) break
    options.push(row)
    if (options.length===max) break
  }
  return options
}

// active = -1 when opening or exchanging results. Let the form receive Enter without highlight.
export function suggestionKey(event, count, active, highlight, confirm) {
  if (!count || event.defaultPrevented || event.isComposing) return
  if (event.key==='Enter' && active>=0 && active<count) {
    event.preventDefault()
    confirm(active)
  } else if (event.key==='ArrowDown' || event.key==='ArrowUp') {
    event.preventDefault()
    const next=event.key==='ArrowDown'?Math.min(active+1,count-1):active<0?count-1:Math.max(active-1,0)
    highlight(next)
  }
}

// clear syncs the status of the form as well. close cancels pending suggestions.
export function searchEscape(event, input, open, close, clear) {
  if (event.key !== 'Escape' || event.isComposing || event.defaultPrevented) return
  if (!open && !input.value) return
  event.preventDefault()
  event.stopPropagation()
  if (open) close()
  else clear()
  input.focus()
}
