// Full calendar dates in pt-BR only. Keep them independent of time zones.
export function maskBR(text) {
  if (!/^\d{0,8}$/.test(text)) return text
  return [text.slice(0,2),text.slice(2,4),text.slice(4)].filter(Boolean).join('/')
}

function parseBR(text) {
  const match=/^(\d{2})\/(\d{2})\/(\d{4})$/.exec(maskBR(text))
  if (!match) return null
  const [,dd,mm,yyyy]=match
  const year=Number(yyyy),month=Number(mm),day=Number(dd)
  const leap=year%4===0 && (year%100!==0 || year%400===0)
  const days=[31,leap?29:28,31,30,31,30,31,31,30,31,30,31]
  if (!year || !month || month>12 || !day || day>days[month-1]) return null
  return yyyy+'-'+mm+'-'+dd
}

export function validateBR(text,{min,max,required=true}={}) {
  const low=min==null?null:parseBR(min)
  const high=max==null?null:parseBR(max)
  if ((min!=null&&!low)||(max!=null&&!high)||(low&&high&&low>high))
    throw new RangeError('Invalid date limits')
  if (text==='') return required?{error:'required'}:{value:null}
  const value=parseBR(text)
  if (!value) return {error:'invalid'}
  if (low&&value<low) return {error:'min'}
  if (high&&value>high) return {error:'max'}
  return {value}
}

export function rangeBR(start,end,options) {
  const from=validateBR(start,options),to=validateBR(end,options)
  return from.value && to.value && from.value>to.value
    ? {from,to,error:'order'} : {from,to}
}

// Incremental mask for insertion at the end of the field. Preserve edits within the field.
export function maskBRInput(event) {
  const field=event.target
  if (event.isComposing || !event.inputType?.startsWith('insert') ||
      field.selectionStart!==field.value.length) return
  const text=field.value
  if (/^\d{2}\/\d{3,6}$/.test(text) && event.inputType==='insertText' && /^\d$/.test(event.data))
    field.value=text.slice(0,5)+'/'+text.slice(5)
  else if (/^\d{3,8}$/.test(text)) field.value=maskBR(text)
}

// Available width excludes borders, safe margins, and focus clearance.
export function calendarLayout({width,available,touch=true,range=false,gap=0}) {
  const mobile=width<768,desktop=width>=1024
  const target=touch?48:44
  const base={surface:mobile?'sheet':'popover',target,day:mobile?40:desktop?32:36}
  for(let months=range&&desktop?2:1;months>0;months--){
    const grid=months*7*target+(months-1)*gap
    for(let padding=mobile?12:16;padding>=0;padding-=4){
      const required=grid+padding*2
      if(required<=available)return {...base,months,padding,required,manual:false}
    }
  }
  return {...base,months:0,manual:true}
}

// Validated YYYY-MM-DD dates sort chronologically as strings.
export function calendarSession(previous,{range=false,allowed}){
  const original=[...previous]
  let draft=[],closed=false
  function finish(value){
    closed=true
    return {closed,value:[...value]}
  }
  return (action,date)=>{
    if(closed)throw new Error('Calendar already closed')
    if(action==='cancel'||action==='Escape')return finish(original)
    if(action==='pick'&&allowed(date)){
      if(!range)return finish([date])
      if(draft.length===2)draft=[]
      draft.push(date)
    }
    const ready=range&&draft.length===2&&draft[0]<=draft[1]&&draft.every(d=>allowed(d))
    if(action==='confirm'&&ready)return finish(draft)
    return {closed,value:[...original],draft:[...draft],ready}
  }
}
