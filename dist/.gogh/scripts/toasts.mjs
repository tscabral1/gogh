// The visual adapter provides rendering and pause events.
export function createToasts(render, device, tabletLimit = 2, now = () => performance.now()) {
  const items = new Map()
  let limit
  function resize(next) {
    const count = {mobile:1, tablet:tabletLimit, desktop:3}[next]
    if (!Number.isInteger(count) || count < 1) throw Error('Set the notification limit for '+next)
    limit = count
    refresh()
  }
  function stop(item) {
    if (item.timer === undefined) return
    clearTimeout(item.timer)
    item.timer = undefined
    item.left = Math.max(0, item.left - (now()-item.start))
  }
  function start(item) {
    if (!item.visible || item.pauses.size || item.timer !== undefined) return
    item.start = now()
    item.timer = setTimeout(()=>close(item.data.id),item.left)
  }
  function refresh() {
    const visible=[]
    for (const item of items.values()) {
      item.visible = visible.length < limit
      if (item.visible) {
        visible.push(item.data)
        start(item)
      } else {
        stop(item)
        item.pauses.clear()
      }
    }
    render(visible)
  }
  function close(id) {
    if (!items.has(id)) return
    stop(items.get(id))
    items.delete(id)
    refresh()
  }
  function pause(id,reason,on) {
    const item=items.get(id)
    if (!item?.visible) return
    if (on) {
      item.pauses.add(reason)
      stop(item)
    } else {
      item.pauses.delete(reason)
      start(item)
    }
  }
  function show(data) {
    if (data.id == null) throw Error('Identify operation')
    if (items.has(data.id)) return
    items.set(data.id,{data,left:data.undo?8000:4000,pauses:new Set()})
    refresh()
  }
  resize(device)
  return {show,close,pause,resize}
}
