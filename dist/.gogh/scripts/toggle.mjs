export function toggleLimit(width) {
  return width < 768 ? 3 : 5
}

// Pass lists of identifiers, including for single selection.
export function toggleSelection(current, next, { mode, required }) {
  if (!['single','multiple'].includes(mode) || typeof required !== 'boolean')
    throw new TypeError('Define mode and required')
  const values = [...new Set(next)]
  if ((required && !values.length) || (mode === 'single' && values.length > 1)) return current
  return values
}
