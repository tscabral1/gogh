// Receive the amount calculated by the same rule as the server.
export function counter({used,limit,kind,mandatory,field='',masked=false}) {
  if (limit == null) return {visible:false,blocked:false}
  if (!Number.isSafeInteger(limit) || limit<=0 || !Number.isSafeInteger(used) || used<0)
    throw new RangeError('Report a positive limit and a non-negative count.')
  if (typeof mandatory!=='boolean') throw new TypeError('Please indicate whether the limit is mandatory.')
  const hidden=masked || field==='password'
  const permanent=kind==='editorial' || ['bio','description','comment'].includes(field)
  if (!hidden && !permanent && kind!=='technical') throw new TypeError('Report the type of limit.')
  const visible=!hidden && (permanent || used*10>=limit*8)
  const excess=Math.max(0,used-limit)
  return {
    visible,blocked:mandatory && excess>0,excess,
    text:hidden?'':used+' / '+limit,
    tone:excess?'error':used*10>=limit*9?'warning':'helper'
  }
}
