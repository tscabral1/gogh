// Brazilian Portuguese (pt-BR) example. The selector's minutes list is not a validation rule.
export const pickerMinutes = Array.from({length:12}, (_,i)=>String(i*5).padStart(2,'0'))

export function maskClock(text, seconds=false) {
  const digits=text.replaceAll(':','')
  if (!/^\d+$/.test(digits) || digits.length>(seconds?6:4)) return text
  const formatted=digits.match(/.{1,2}/g).join(':')
  // Keep misplaced separators visible for validation.
  if (text.includes(':') && !formatted.startsWith(text.slice(0,text.lastIndexOf(':')+1))) return text
  return formatted
}

export function clockInput(event) {
  const field=event.target
  if (event.isComposing || !event.inputType?.startsWith('insert') ||
      field.selectionStart!==field.value.length) return
  field.value=maskClock(field.value,field.hasAttribute('data-seconds'))
}

export function validateTime(text,{duration=false, seconds=false, allowed}={}) {
  const value=duration?text:maskClock(text,seconds)
  const parts=value.split(':')
  if (parts.length!==(seconds?3:2) ||
      !(duration?/^\d+$/:/^\d{2}$/).test(parts[0]) ||
      (!duration && Number(parts[0])>23) ||
      parts.slice(1).some(part=>!/^\d{2}$/.test(part)||Number(part)>59)) return {error:'invalid'}
  if (allowed && !allowed(value)) return {error:'unavailable'}
  return {value}
}

// The caller provides the project rules for bookings, ranges, and combined dates and times.
export function timeSession(previous, validate) {
  let draft={...previous}
  return (action,changes={})=>{
    if (action==='cancel'||action==='Escape') {
      draft={...previous}
      return {closed:true,value:{...previous}}
    }
    draft={...draft,...changes}
    if (action==='confirm' && validate(draft)) return {closed:true,value:{...draft}}
    return {closed:false,value:{...previous},draft:{...draft}}
  }
}
