// Build the localized accessible name from the full count, even when the visible text is abbreviated.
export function badgeCount(total, {confirmedNews=false, needsDot=false}={}) {
  if (total==null) {
    return confirmedNews===true && needsDot===true
      ? {shape:'dot',text:'',total:null} : null
  }
  if (!Number.isSafeInteger(total) || total<=0) return null
  return {shape:total<10?'circle':'pill',text:total>99?'99+':String(total),total}
}
