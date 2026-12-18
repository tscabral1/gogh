// fits indicates if all titles fit in the available width.
export function menubarLayout(width, fits, input) {
  if (width < 768) return {layout:'button', panel:'bottom-sheet'}
  const tablet = width < 1024
  const layout = fits ? 'bar' : tablet ? 'button' : 'bar-with-overflow'
  const panel = tablet && input === 'touch' ? 'bottom-sheet' : 'dropdown'
  return {layout, panel}
}

// A single identifier represents the main open menu.
export function menubarTitle(current, event, title) {
  if (event === 'close') return null
  if (event === 'hover' && current == null) return null
  return ['hover','click','touch','keyboard'].includes(event) ? title : current
}
