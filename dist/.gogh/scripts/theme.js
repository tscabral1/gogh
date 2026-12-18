// Load at the start of the document head. Give each project on the same origin a unique storage key.
;(() => {
  const key = document.currentScript?.dataset.themeKey || 'gogh:theme'
  const root = document.documentElement
  const system = window.matchMedia('(prefers-color-scheme: dark)')
  const valid = value => ['light', 'dark', 'system'].includes(value)
  let mode = 'system'
  try {
    const saved = localStorage.getItem(key)
    if (valid(saved)) mode = saved
  } catch { /* Storage may be blocked. */ }
  function apply() {
    const theme = mode === 'system' ? (system.matches ? 'dark' : 'light') : mode
    root.dataset.theme = theme
    root.style.colorScheme = theme
  }
  apply()
  system.addEventListener('change', () => {
    if (mode === 'system') apply()
  })
  window.GoghTheme = {
    get mode() { return mode },
    set(next) {
      if (!valid(next)) throw new RangeError('Invalid theme mode')
      mode = next
      apply()
      try { localStorage.setItem(key, mode) } catch { /* Keep the selection in memory. */ }
    }
  }
})()
