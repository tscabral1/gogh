// Enforce access controls at the data source.
export function avatarPresence({enabled, permitted, status, overlapping=false, showInStack=false}={}) {
  if (enabled!==true || permitted!==true || (overlapping && showInStack!==true)) return null
  const labels={online:'Online',away:'Away',busy:'Busy',offline:'Offline'}
  return typeof status==='string' && Object.hasOwn(labels,status)
    ? {status,label:labels[status]} : null
}

// Pass the complete list in order. For partial pages, complete real or null.
export function avatarGroup(people, width, total=people.length) {
  if (!Number.isFinite(width) || width<0) throw new RangeError('Invalid width')
  if (total!==null && (!Number.isSafeInteger(total) || total<people.length))
    throw new RangeError('Total incompatible with participants')
  const visible=people.slice(0,width<768?3:width<1024?4:5)
  const hidden=total===null?null:total-visible.length
  return {visible,hidden,summary:hidden?'+'+hidden:''}
}

// Use it after confirming the photo's availability. Do not make requests.
export function avatarContent({photo, name='', failed=false, locale='en-US'}={}) {
  if (photo?.trim() && !failed) return {kind:'photo',src:photo}
  const words=(name??'').normalize('NFC').trim().split(/\s+/).filter(Boolean)
  if (!words.length) return {kind:'icon',icon:'User'}
  const segmenter=typeof Intl.Segmenter==='function' && new Intl.Segmenter(locale)
  const first=word=>segmenter?segmenter.segment(word)[Symbol.iterator]().next().value.segment
    :word.match(/^.\p{M}*/u)[0]
  const initial=word=>{
    const letter=first(word)
    // Avoid box expansions taking the place of the second initial.
    if (letter==='ß') return 'ẞ'
    return first(letter.toLocaleUpperCase(locale))
  }
  return {kind:'initials',text:initial(words[0])+(words.length>1?initial(words.at(-1)):'')}
}
