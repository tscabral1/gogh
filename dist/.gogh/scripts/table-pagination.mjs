export const pageSizes = Object.freeze([10,20,30,50,100])

export function resizePage(state, pageSize) {
  if (!pageSizes.includes(pageSize)) throw RangeError('Invalid number of records')
  return pageSize===state.pageSize ? state : {...state,pageSize,pageIndex:0}
}

export function pagination({context, width, room=false, pageIndex=0, pageSize=10,
  total=null, hasPrevious, hasNext, strategy}) {
  const known=total!=null
  if (known && (!Number.isSafeInteger(total) || total<0)) throw RangeError('Invalid total')
  if (!pageSizes.includes(pageSize)) pageSize=10
  const pages=known ? Math.ceil(total/pageSize) : null
  if (!Number.isSafeInteger(pageIndex) || pageIndex<0) pageIndex=0
  if (known) pageIndex=Math.min(pageIndex,Math.max(0,pages-1))
  if (!known) strategy='adjacent'
  else if (!strategy) {
    if (['admin','dashboard','registry','transactions','logs'].includes(context)) strategy='simple'
    else if (['report','public-search','catalog'].includes(context)) strategy='numbered'
    else if (['feed','timeline'].includes(context)) strategy='more'
    else return null
  }
  const mobile=width<768, desktop=width>=1024
  const previous=known ? pageIndex>0 : Boolean(hasPrevious)
  const next=known ? pageIndex+1<pages : Boolean(hasNext)
  const more=strategy==='more'
  const showNavigation=more ? next : previous || next
  const numbers=[]
  if (strategy==='numbered' && showNavigation) {
    const count=Math.min(pages,mobile?3:desktop?7:5)
    const start=Math.max(0,Math.min(pageIndex-Math.floor(count/2),pages-count))
    for(let i=0;i<count;i++) numbers.push(start+i+1)
  }
  return {strategy,pageIndex,pageSize,pages,numbers,showNavigation,
    previous:!more && previous,next,
    showEnds:showNavigation && known && !more && !mobile && (desktop || room),
    showSize:!more && (!mobile || room),
    firstRecord:known ? (total===0?0:more?1:pageIndex*pageSize+1) : null,
    lastRecord:known ? Math.min(total,(pageIndex+1)*pageSize) : null}
}
