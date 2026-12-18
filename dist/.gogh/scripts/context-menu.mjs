// Use the input method that triggered the context menu.
export function contextSurface({width, input, enabled = false, nativeContent = true, longPress = false}) {
  if (!enabled || nativeContent || !Number.isFinite(width) || width <= 0) return 'native'
  if (!['mouse', 'touch', 'keyboard'].includes(input)) return 'native'
  if (input === 'touch' && !longPress) return 'native'
  if (width < 768 || (width < 1024 && input === 'touch')) return 'bottom-sheet'
  return 'context-menu'
}
