// For native checkbox with role="switch". The promise must reject in case of failure.
export function bindSwitch(input, save, reportError) {
  let confirmed = input.checked
  let pending = false
  const guard = event => {
    if (pending) event.preventDefault()
  }
  async function change() {
    const next = input.checked
    pending = true
    input.setAttribute('aria-busy','true')
    try {
      await save(next)
      confirmed = next
    } catch (error) {
      input.checked = confirmed
      reportError(error)
    } finally {
      pending = false
      input.removeAttribute('aria-busy')
    }
  }
  input.addEventListener('click',guard)
  input.addEventListener('change',change)
  return () => {
    input.removeEventListener('click',guard)
    input.removeEventListener('change',change)
  }
}
