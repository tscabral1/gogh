// Reference to test times without duplicate library events.
export function tooltipTiming(render) {
  let timer, open=false, focused=false, overTrigger=false, overTip=false
  function show(value) {
    clearTimeout(timer)
    if (value!==open) render(open=value)
  }
  function leave() {
    if (focused || overTrigger || overTip) return
    clearTimeout(timer)
    if (open) timer=setTimeout(()=>show(false),100)
  }
  return {
    enter() {
      overTrigger=true
      clearTimeout(timer)
      if (!open) timer=setTimeout(()=>show(true),400)
    },
    exit() { overTrigger=false; leave() },
    enterTip() { overTip=true; clearTimeout(timer) },
    exitTip() { overTip=false; leave() },
    focus() { focused=true; show(true) },
    blur() { focused=false; leave() },
    escape() {
      const handled=open
      overTip=false
      show(false)
      return handled
    },
    destroy() { clearTimeout(timer) }
  }
}
