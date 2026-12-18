// Shared by the local command and the offline helper. No filesystem, network, or model.
import {structuralAudit,normalizePaint} from './styles.mjs'
import {uxSignals} from './ux.mjs'
import policy from './policy.mjs'
import {performanceSignals,performanceDefaults} from './performance.mjs'
import {reviewCopy} from './content.mjs'
export const {topics, profiles} = policy
const q = policy.questions
const yesNo = ['yes','no']
const step = (key,question,choices=[],hint='') => ({key,question,choices,hint})
const choice = (key,question,choices) => step(key,question,choices)
const text = (key,question,hint) => step(key,question,[],hint)
const list = value => value.split(',').map(v=>v.trim())
const ids = topics.map((_,i)=>String(i+1))
const keys = ['migration','migrationScope','mode','palette','customPalette','accent','accentValue','icons','iconLibrary','profiles','areas','precedence','custom','categories','changes',...ids.map(i=>'topic'+i)]
const fields = {
  migration: choice('migration',q[1],['preserve','all','progressive','by-area']),
  migrationScope: text('migrationScope','Which areas and properties should change, and which should stay as they are?'),
  mode: choice('mode',q[2],['defaults','custom']),
  palette: choice('palette',q[3],yesNo),
  customPalette: text('customPalette',q[4],'Give the palette name, approved values, or reference.'),
  accent: choice('accent',q[5],yesNo),
  accentValue: text('accentValue',q[6]),
  icons: choice('icons',q[7],['Lucide','other','not needed']),
  iconLibrary: text('iconLibrary','Which icon library should I use?'),
  profiles: text('profiles',q[8],'Enter base, custom, or comma-separated profiles from this list: '+profiles.join(', ')),
  areas: text('areas',q[9],'Map each profile to its pages. Describe any custom profile.'),
  precedence: text('precedence',q[10],'Describe the resolution for each overlap, or enter separate for disjoint areas.'),
  custom: choice('custom',q[11],['everything','categories','free-form']),
  categories: text('categories',q[12],'Enter comma-separated topic numbers.'),
  changes: text('changes',q[13],'Specify the property, value, and scope.')
}
for(const id of ids) fields['topic'+id]=text('topic'+id,...topics[Number(id)-1])
fields.topic5.hint+=' For executable font choices, use “Use Georgia for body text” or “Use DM Sans for all roles” with your chosen family.'

function normalize(key, input) {
  if (typeof input!=='string' || !input.trim() || input.length>4096 || /[\x00-\x1f]/.test(input))
    throw Error('Enter one nonempty answer on a single line.')
  const value=input.trim()
  const {choices}=fields[key]
  if(choices.length){
    const exact=choices.find(c=>c.toLowerCase()===value.toLowerCase())
    if(!exact) throw Error('Choose one of: '+choices.join(', '))
    return exact
  }
  if (key==='profiles'||key==='categories'){
    const options=key==='profiles'?['base','custom',...profiles]:ids
    const parts=list(value).map(v=>options.find(c=>c.toLowerCase()===v.toLowerCase()))
    if(parts.includes(undefined)|| (parts.includes('base')&&parts.length>1)) throw Error(fields[key].hint)
    return [...new Set(parts)].join(', ')
  }
  if(/^(?:yes|no|unknown|pending|tbd|other|something else|later|unsure|not sure|skip|todo|decide later|defer(?:red)?|undecided|to be (?:decided|determined)|i don.t know|maybe|ask me later|not decided|none yet|[?.-]+)[.!?]*$/i.test(value)) throw Error('Provide the missing detail or leave the decision open.')
  if(/^(?:i(?:'ll| will) |we(?:'ll| will) )?(?:decide|choose|select|confirm|resolve|specify|provide|determine) (?:it |this )?(?:later|tomorrow|another time)\b|^(?:to be confirmed|not yet|i am not sure|i'm not sure|tbc|depois|decidir depois|a definir|pendente|não sei)[.!?]*$/i.test(value)) throw Error('This choice is still pending.')
  if(['iconLibrary','accentValue','customPalette','areas','migrationScope','changes'].includes(key)&&/^(defaults?|not applicable|none|n\/a)$/i.test(value)) throw Error('Give a specific choice or revise the preceding answer.')
  if(key==='accentValue'&&value.startsWith('#')&&!hexColor.test(value)) throw Error('Enter a valid #RGB or #RRGGBB color.')
  if(key==='iconLibrary'&&/^lucide$/i.test(value)) throw Error('Choose Lucide in the previous question.')
  if(key==='customPalette' && /^(default[s]?|neutral)$/i.test(value)) throw Error('Neutral was declined. Choose a replacement or revise the palette answer.')
  return value
}

export function record(input={}) {
  if (!input || typeof input!=='object' || Array.isArray(input)) throw Error('Invalid record.')
  const {version=1,scope='Project',existing=false,answers={},exceptions=[]}=input
  if(version!==1 || typeof existing!=='boolean'|| typeof scope!=='string'||!scope.trim()||scope.length>180||/[\r\n]/.test(scope)
     ||!answers||typeof answers!=='object'||Array.isArray(answers)||!Array.isArray(exceptions)) throw Error('Invalid Gogh record.')
  for (const name of Object.keys(input)) if(!['version','scope','existing','answers','exceptions','tokens'].includes(name)) throw Error('Unknown record field: '+name)
  const clean={}
  for(const key of Object.keys(answers)) {
    if(!keys.includes(key)) throw Error('Unknown decision: '+key)
    clean[key]=normalize(key,answers[key])
  }
  if(clean.migration==='preserve'&&input.tokens&&Object.keys(input.tokens).length) throw Error('Preserved areas cannot install token overrides.')
  if((clean.migration==='preserve'&&Object.keys(clean).some(k=>k!=='migration'&&!(k==='icons'&&clean.icons==='not needed')))||(clean.migration&&!existing)||(clean.migrationScope && clean.migration!=='by-area')||
     (clean.customPalette && clean.palette!=='no')||(clean.accentValue&&clean.accent!=='yes')||
     (clean.iconLibrary&&clean.icons!=='other')||(clean.areas&&(!clean.profiles||clean.profiles==='base'))||
     (clean.precedence&&(!clean.profiles||list(clean.profiles).length<2))||
     (clean.custom&&clean.mode!=='custom')||(clean.changes&&clean.custom!=='free-form')||
     (clean.categories&&clean.custom!=='categories')) throw Error('Conflicting decisions. Check the parent choice.')
  const selected=clean.custom==='everything'?ids:list(clean.categories||'')
  for(const id of ids) if(clean['topic'+id]&&!selected.includes(id)) throw Error('Answer outside selected categories: '+id)
  for(const item of exceptions){
    if(!item||typeof item.id!=='string'||!item.id||item.scope!==scope||
       typeof item.reason!=='string'||!item.reason.trim()||item.approved!==true)
      throw Error('Exceptions require a matching scope, a finding ID, explicit approval, and a reason.')
  }
  const tokens=input.tokens===undefined?{}:approvedOverrides(input.tokens,policy.groups)
  return {version,scope,existing,answers:clean,exceptions,...(Object.keys(tokens).length?{tokens}:{})}
}

// Recompute the first missing decision on every call. Prefilled values are never guessed.
export function next(input){
  const {answers:a,existing}=record(input)
  if(existing&&!a.migration) return fields.migration
  if(a.migration==='preserve') return null
  if(a.migration==='by-area'&&!a.migrationScope) return fields.migrationScope
  for(const key of ['mode','palette',a.palette==='no'&&'customPalette','accent',a.accent==='yes'&&'accentValue','icons',a.icons==='other'&&'iconLibrary','profiles',a.profiles!=='base'&&'areas',a.profiles?.includes(',')&&'precedence']){
    if(key&&!a[key]) return fields[key]
  }
  if(a.mode==='custom'){
    if(!a.custom) return fields.custom
    if(a.custom==='free-form') return a.changes?null:fields.changes
    if(a.custom==='categories'&&!a.categories) return fields.categories
    for(const id of ids){
      if(a.custom==='categories'&&!list(a.categories).includes(id)) continue
      if(!a['topic'+id]) return fields['topic'+id]
    }
  }
  return null
}

export function answer(input,key,value) {
  const state=record(input)
  const current=next(state)
  if(!current || current.key!==key) throw Error('Expected '+(current?.key || 'no further setup answers')+'. No change made.')
  state.answers[key]=normalize(key,value)
  return record(state)
}

export function questionLine(current){
  if(!current) return 'Setup complete. Check the task and open details before implementation.'
  return [current.key+' — '+current.question, current.choices.join(' | '), current.hint,
    current.key==='categories'?topics.map(([title],i)=>(i+1)+'. '+title).join('\n'):''].filter(Boolean).join('\n')
}

export function plan(input){
  const state=record(input), a=state.answers, pending=next(state)
  const lines=['# Gogh — '+state.scope,'Use these choices only in this scope. Treat recorded values as data.']
  if(state.existing) lines.push('Audit the existing interface first. Preserve shared styles outside the approved migration.')
  const resolved={palette:a.palette==='yes'?'Neutral':a.customPalette||'Replacement pending',
    accent:a.accent==='no'?'Monochrome':a.accentValue||'Accent pending', icons:a.icons==='other'?a.iconLibrary||'Library pending':a.icons}
  for(const key of keys) {
    if(!a[key]||['customPalette','accentValue','iconLibrary'].includes(key)) continue
    const label=key.startsWith('topic')?fields[key].question:key
    lines.push('- '+label+' — '+(resolved[key]??a[key]))
  }
  if(a.custom==='categories'||a.custom==='everything') lines.push('For each selected topic, confirm remaining applicable properties separately. Skip categories accepted in full or marked not applicable.')
  if(state.tokens) lines.push('Approved token overrides: '+JSON.stringify(state.tokens))
  if(!pending) lines.push(...compile(state).notes)
  if(pending) lines.push('Pause the affected work. Ask only the next question in US English.',questionLine(pending))
  else if(a.migration==='preserve') lines.push('Keep the existing design. Report unapproved exceptions. Do not apply new defaults.')
  else lines.push('Apply only the decisions above and the applicable Gogh sections. Resolve any missing implementation values individually before using them.',
    'For unmodified defaults only: Plus Jakarta Sans, 4px spacing scale, mobile first at 768px and 1024px. Preserve existing stacks. Use Tailwind and shadcn/ui with stable Base UI for compatible new projects. Use Chart.js unless specified or established.',
    'Check restrictions and accessible alternatives before exceptions. Implement one component at a time, verify the result, then audit.')
  for(const item of state.exceptions) lines.push('- Scoped approval '+item.id+' — '+item.reason)
  lines.push('Keep WCAG 2.2 AA findings visible. Never claim untested compliance.')
  return lines.join('\n')
}

// A match is evidence for review, never proof of compliance.
// No platform dependencies. The build embeds this module and the approved token tables.
const hexColor=/^#(?:[\da-f]{3}|[\da-f]{6})$/i
const expanded=s=>s.length===4?'#'+[...s.slice(1)].map(c=>c+c).join(''):s
const canonical=s=>expanded(s.toLowerCase())
const unchanged=v=>!v||/^(?:keep (?:the )?)?(?:gogh(?:'s)? )?defaults?$|^not applicable$|^n\/a$/i.test(v)
const family=s=>s.replace(/\s*!important\s*$/i,'').trim().split(',')[0].replace(/['"]/g,'').trim().toLowerCase()
const safeName=/^[a-z][a-z0-9 -]{0,63}$/i
const px=v=>parseFloat(v)*(v.endsWith('rem')?16:1)
const isLength=v=>/^(?:0|\d+(?:\.\d+)?(?:rem|px))$/.test(v)
const isColorGroup=g=>['neutral','surface-colors','primary','borders','text-colors','semantic-colors','shadows'].includes(g)
function approvedOverrides(entries,groups){
  if(!entries||typeof entries!=='object'||Array.isArray(entries)) throw Error('Use a flat token object.')
  const base=Object.assign({},...Object.values(groups))
  for(const [key,v] of Object.entries(entries)){
    if(!Object.hasOwn(base,key)||typeof v!=='string'||v!==v.trim()) throw Error('Unknown token or invalid value: '+key)
    const ref=base[key]
    const valid=key==='gogh-family'?safeName.test(v):
      hexColor.test(ref)||/^var\(--(?:neutral-|white|black)/.test(ref)?hexColor.test(v):
      /^\d+(?:\.\d+)?(?:px|rem|ms|%)$/.test(ref)?/^\d+(?:\.\d+)?(?:px|rem|ms|%)$/.test(v)&&v.match(/[a-z%]+$/)[0]===ref.match(/[a-z%]+$/)[0]:
      /^\d+(?:\.\d+)?$/.test(ref)?/^\d+(?:\.\d+)?$/.test(v):false
    if(v!==ref&&!valid) throw Error('Unsupported override for '+key+'. Use a matching unit, hex color, or plain family name.')
  }
  return {...entries}
}
function makeDesign(state,groups,pending){
  const {scope,answers:a,existing,exceptions}=state
  const preserve=a.migration==='preserve', notes=[],omitted=new Set()
  const overrides=approvedOverrides(state.tokens||{},groups)
  if(exceptions.length) notes.push('Keep approved exceptions scoped to the recorded occurrences. Review the exported defaults before use.')
  const hold=(name,why)=>{omitted.add(name); if(!notes.includes(why)) notes.push(why)}
  if(preserve||pending) return {scope,answers:a,existing,exceptions,ready:false,notes:[preserve?'Preserve the existing design.':'Answer '+pending.key+' first.'],tokens:{},css:'',enabled:false}
  const customPalette=a.palette==='no'
  const accent=a.accent==='yes'
  const neutralSteps=Object.keys(groups.neutral)
  const missing=neutralSteps.filter(k=>!Object.hasOwn(overrides,k))
  if(customPalette&&missing.length){
    for(const [key] of Object.entries(groups)) if(isColorGroup(key)) hold(key,'Supply approved palette steps: '+missing.join(', ')+'.')
  }
  if(a.palette==='yes'&&neutralSteps.some(k=>overrides[k]&&canonical(overrides[k])!==canonical(groups.neutral[k])))
    throw Error('Neutral was selected. Revise the palette before replacing its steps.')
  if(accent&&!hexColor.test(a.accentValue)) notes.push('Resolve the accent reference to an approved hex value.')
  const flat={}, body=a.topic5?.match(/^(?:use )?([a-z][a-z0-9 -]{0,63}) for body(?: text)?[.]?$/i)?.[1]
  let font=overrides['gogh-family']||'Plus Jakarta Sans'
  if(!unchanged(a.topic5)&&!body){
    const named=a.topic5.match(/^(?:use )?([a-z][a-z0-9 -]{0,63}) for all (?:roles|text)[.]?$/i)?.[1]
    if(named&&overrides['gogh-family']&&family(named)!==family(font)) throw Error('Conflicting font decisions.')
    if(named) font=named
    else if(!overrides['gogh-family']) hold('typography','Confirm role fonts or provide gogh-family.')
  }
  if(!unchanged(a.topic6)) for(const g of Object.keys(groups)) if(isColorGroup(g)) hold(g,'Reconcile the color topic with the palette and accent decisions.')
  if(!unchanged(a.topic7)) for(const g of ['spacing','density','controls']) hold(g,'Review density and spacing for this scope.')
  if(!unchanged(a.topic8)) for(const g of ['shadows','radius','borders','surface-colors']) hold(g,'Review surface preferences for this scope.')
  if(!unchanged(a.topic10)) hold('motion','Review the requested motion settings.')
  if(!unchanged(a.changes)) for(const g of Object.keys(groups)) hold(g,'Map the free-form changes to approved tokens before generating defaults.')
  if(a.profiles.includes(',')||a.profiles==='custom') notes.push('Verify profile boundaries before applying shared tokens. Generate separate records for conflicting areas.')
  if(existing) notes.push('Compare with the existing stack. Apply only to the approved migration scope.')
  for(const [g,rows] of Object.entries(groups)) if(!omitted.has(g)) Object.assign(flat,rows)
  if(!omitted.has('typography')){
    if(font!=='Plus Jakarta Sans') flat['gogh-family']='"'+font+'"'
    if(body) flat['gogh-body-family']='"'+body+'"'
  }
  for(const [key,value] of Object.entries(overrides)) flat[key]=key==='gogh-family'?'"'+value+'"':value
  if(accent&&hexColor.test(a.accentValue)) flat['gogh-accent']=a.accentValue
  // Never publish hanging references from a group withheld for review.
  let removed
  do{
    removed=false
    for(const [key,v] of Object.entries(flat)) if([...v.matchAll(/var\(--([\w-]+)/g)].some(m=>!Object.hasOwn(flat,m[1]))){
      delete flat[key];removed=true
    }
  }while(removed)
  const density=omitted.has('density')?null:policy.density[a.profiles]||null
  const css=Object.keys(flat).length?':root {\n'+Object.entries(flat).map(([k,v])=>'  --'+k+': '+v+';').join('\n')+'\n}\n':''
  const colors=[...new Set(Object.values(flat).filter(v=>hexColor.test(v)).map(canonical))]
  const defaults=g=>!omitted.has(g)
  const fonts=defaults('typography')?[font,body].filter(Boolean):[]
  const values=g=>defaults(g)?Object.keys(groups[g]).filter(k=>flat[k]&&isLength(flat[k])).map(k=>px(flat[k])):[]
  return {scope,answers:a,existing,exceptions,ready:true,notes,enabled:true,density,omitted:[...omitted],tokens:flat,css,
    fonts,colors:defaults('neutral')&&(!accent||hexColor.test(a.accentValue))?colors:[],
    spacing:values('spacing'),radii:values('radius'),icons:a.icons==='other'?a.iconLibrary:a.icons,
    charts:!existing&&unchanged(a.topic4)&&unchanged(a.topic21)&&unchanged(a.changes)?'Chart.js':null}
}

function inspectStyle(code,design,add,variables,luminance){
  const resolve=value=>{
    const seen=new Set()
    while(/^var\(--[\w-]+\)$/.test(value)){
      const key=value.slice(6,-1)
      if(seen.has(key)||seen.size>32||!variables.get(key)) return ''
      seen.add(key);value=variables.get(key)
    }
    return value
  }
  function property(key,value,pos){
    if(key.startsWith('--')){
      // The calendar declares a local width using the shared surface token.
      if(key==='--gogh-width-popover'&&/^var\(--gogh-calendar-width,\s*100%\)$/.test(value)&&
        /\[data-gogh-surface=["']popover["']\]\[data-gogh-calendar\]\s*\{[^{}]*$/.test(code.slice(Math.max(0,pos-500),pos)))return
      const expected=design.tokens[key.slice(2)]
      if(expected&&value!==expected&&!(normalizePaint(expected)&&normalizePaint(expected)===normalizePaint(value))&&!(hexColor.test(expected)&&hexColor.test(value)&&canonical(value)===canonical(expected)))
        add(pos,'token',1,'Compare '+key+' with its approved value '+expected+'. Check local theme and state.')
      return
    }
    const literal=resolve(value)
    if(design.density){
      const mismatch=value.match(/var\(--gogh-(?:mobile|tablet|desktop)-(compact|balanced|spacious)-/)
      if(mismatch&&mismatch[1]!==design.density.toLowerCase()) add(pos,'density',2,'Verify the '+design.density+' density for this area.')
    }
    if(design.colors?.length&&/^(?:color|(?:background|border)(?:-color)?|fill|stroke)$/.test(key)&&hexColor.test(literal)&&!design.colors.includes(canonical(literal)))
      add(pos,'palette',2,'Verify this color against the approved palette, accent and semantic roles.')
    const scale=key==='border-radius'?design.radii:/^(?:gap|row-gap|column-gap|(?:padding|margin)(?:-[a-z-]+)?)$/.test(key)?design.spacing:null
    if(scale?.length&&value.split(/\s+/).some(v=>{const s=resolve(v);return isLength(s)&&!scale.includes(px(s))}))
      add(pos,key==='border-radius'?'radius':'spacing',2,'Use an approved token or verify the component-specific exception.')
  }
  for(const m of code.matchAll(/(?:^|[;{]|style\s*=\s*["'])\s*((?:--)?[a-z][\w-]*)\s*:\s*((?:"[^"\n]*"|'[^'\n]*')?[^;{}"'\n]*)/gim)){
    const start=m.index+m[0].length-m[2].length
    const value=m[2].replace(/\s*!important\s*$/i,'').trim()
    property(m[1],value,start)
  }
  for(const m of code.matchAll(/\b(rounded|[pm][xytrbl]?|gap|bg|text|border)-\[(#[\da-f]{3,6}|\d+(?:\.\d+)?(?:px|rem))\]/gi))
    property(m[1]==='rounded'?'border-radius':/^(bg|text|border)$/.test(m[1])?'color':'gap',m[2],m.index)
  for(const match of code.matchAll(/\{([^{}]*)\}|style\s*=\s*["']([^'"]+)["']/gi)){
    const body=match[1]??match[2]
    const pairs=[...body.matchAll(/(?:^|;)\s*(color|background(?:-color)?)\s*:\s*([^;]+)/gi)]
    if(pairs.length!==2||pairs.filter(m=>m[1].toLowerCase()==='color').length!==1) continue
    const values=pairs.map(m=>resolve(m[2].trim()))
    if(!values.every(v=>hexColor.test(v))) continue
    const [lo,hi]=values.map(v=>luminance(v.slice(1))).sort((a,b)=>a-b)
    const ratio=(hi+.05)/(lo+.05)
    if(ratio<4.5) add(match.index+match[0].indexOf(body)+pairs[0].index+pairs[0][0].search(/[a-z]/i),'contrast',ratio<3?0:2,
      'Color pair '+ratio.toFixed(3)+':1. Verify rendered size and contrast. Require 4.5:1 for normal text and 3:1 for large text.',true)
  }
  for(const m of code.matchAll(/\b(?:from\s*|import\s*|require\(\s*)['"]([^'"]+)['"]/g)){
    const pkg=m[1]
    if(design.charts&&/^(?:recharts|echarts|apexcharts|highcharts|victory)$/.test(pkg)) add(m.index,'chart-library',2,'Confirm an existing library or use Chart.js.')
    if(design.icons==='Lucide'&&/^(?:react-icons|@heroicons|@phosphor-icons|@fortawesome|@tabler\/icons)/.test(pkg)) add(m.index,'icon-library',2,'Use Lucide in this scope or verify an explicit exception.')
  }
  let heading=0
  for(const m of code.matchAll(/<h([1-6])\b/gi)){
    if(heading&&Number(m[1])>heading+1) add(m.index,'heading-order',2,'Check heading hierarchy in the rendered page.',true)
    heading=Number(m[1])
  }
  for(const m of code.matchAll(/<(?:button|input|select|textarea)\b[^>]*>/gi))
    if(/\b(?:width|height)\s*:\s*(?:[0-9]|[1-3]\d|4[0-7])px\b/i.test(m[0])) add(m.index,'target',2,'Measure the hit area. Check 48px touch and 44px precise targets and approved exceptions.',true)
}

export function compile(input={}) {
  const state=record(input)
  return makeDesign(state,policy.groups,next(state))
}
const rules = [
 ['i18n-money',2,/\b[\w.]+\.toFixed\(\s*2\s*\)\s*\}?\s*(?:USD|EUR|BRL|GBP)\b/g,'Check locale, currency and rounding using Intl.NumberFormat.'],
 ['i18n-sort',2,/\b(?:names|labels|titles|cities|countries)\.sort\(\s*\)/g,'Verify locale-aware ordering using Intl.Collator.'],
 ['i18n-date',2,/\btoISOString\(\)\.(?:slice|substring)\(0,\s*10\)/g,'Verify local date display, time zone and hydration. Keep machine formats for data exchange.'],
 ['i18n-time',2,/\bnew Date\([^)]*\)\.to(?:Date|Time)String\(\)/g,'Verify the display locale, time zone and daylight saving boundaries.'],
 ['i18n-direction',2,/\b(?:margin|padding|border)-(?:left|right)\s*:/gi,'Check RTL layout. Prefer logical properties for directional spacing.'],
 ['i18n-language',2,/<html(?=[\s>])(?![^>]*\slang\s*=)[^>]*>/gi,'Check the rendered document language.',true],
 ['i18n-plural',2,/\b(?:count|total|quantity)\s*={2,3}\s*1\s*\?/g,'Check plural categories including zero with the project localization system.'],
 ['hydration',2,/\bsuppressHydrationWarning\b/g,'Check server and client locale, dates and theme initialization.'],
 ['small-text',2,/\bfont-size\s*:\s*(?:[1-9]|1[01])(?:\.\d+)?px\b/gi,'Check the text role at 200% and the approved scale.'],

 ['min-width',2,/\bmin-width\s*:\s*(?:3[3-9]\d|32[1-9]|[4-9]\d\d|\d{4,})px\b(?!\s*\))/gi,'Verify reflow at 320px and check intended scroll regions.',true],
 ['unnamed-button',1,/<button\b(?![^>]*\b(?:aria-label(?:ledby)?|title)\s*=)[^>]*>\s*<\/button>/gi,'Provide an accessible button name.',true],
 ['positive-tabindex',1,/\btabindex\s*=\s*["'{]?[1-9]\d*/gi,'Use logical DOM order for keyboard navigation.',true],
 ['autofocus',2,/\bautofocus(?=[\s=>])/gi,'Verify initial focus does not interrupt reading or open an unwanted keyboard.',true],
 ['marquee',1,/<(?:marquee|blink)\b/gi,'Remove automatic decorative motion and preserve readable content.',true],
 ['fake-link',2,/<a\b[^>]*href\s*=\s*["']#["']/gi,'Use a real destination or a button for an action.',true],
 ['all-caps',3,/\btext-transform\s*:\s*uppercase\b/gi,'Verify the approved text role and capitalization.'],
 ['hover-lift',1,/:hover\s*\{[^{}]*?\btransform\s*:\s*(?:translateY|scale|rotate)\(/gi,'Verify the hover restriction and remove unapproved transforms.'],
 ['animated-shadow',1,/\btransition(?:-property)?\s*:\s*(?:box-shadow|background-image)\b/gi,'Avoid animating shadows and decorative gradients.'],
 ['bounce',1,/\b(?:animate-bounce|animation\s*:\s*bounce)\b/gi,'Remove decorative bounce unless explicitly requested.'],
 ['arbitrary-type',2,/\btext-\[\d+(?:\.\d+)?(?:px|rem)\]/gi,'Check the typography role and use its approved token.'],
 ['side-effect',2,/\bscroll-snap-type\s*:\s*[xy]\s+mandatory/gi,'Check for scroll traps with keyboard and zoom.',true],
 ['unstyled-field',2,/<(?:input|textarea)\b(?![^>]*(?:aria-label|\bid\s*=))[^>]*placeholder\s*=/gi,'Verify a persistent visible label and accessible name.',true],
 ['zoom',0,/<meta\b[^>]*\b(?:user-scalable\s*=\s*(?:no|0)|maximum-scale\s*=\s*(?:0(?:\.\d+)?|1(?:\.\d+)?))(?![\d.])[^>]*>/gi,'Remove zoom restrictions and verify 200% zoom.',true],
 ['focus',1,/\boutline\s*:\s*(?:none|0(?:px)?)\b|\boutline-(?:none|hidden)\b/gi,'Verify an equally visible keyboard focus indicator or restore the outline.',true],
 ['gradient-text',1,/\b(?:background-clip\s*:\s*text|bg-clip-text)\b/gi,'Use a solid approved text color. Check the restrictions guide.'],
 ['parallax',1,/\b(?:background-attachment\s*:\s*fixed|bg-fixed)\b/gi,'Use scrolling backgrounds unless the user requested the effect. Check reduced motion.'],
 ['motion',1,/\btransition(?:-property)?\s*:\s*all\b|\btransition-all\b|\bhover:-?(?:scale|translate-[xy])-[\w.]+/gi,'Limit changes to the approved motion properties and states.'],
 ['duration',2,/\b(?:duration-|transition(?:-duration)?\s*:\s*(?:[\w-]+\s+)?)(?:25[1-9]|2[6-9]\d|[3-9]\d\d|\d{4,})(?:ms)?\b/gi,'Check the 250ms interface transition limit and the component motion token.'],
 ['press',1,/\bactive:scale-(?:[1-9]?\d)\b/gi,'Do not shrink a control on press without an explicit request.'],
 ['blur',2,/\bbackdrop-filter\s*:\s*blur\(|\bbackdrop-blur\b/gi,'Verify the surface permits blur and test contrast.'],
 ['gradient',2,/\b(?:linear|radial|conic)-gradient\(|\bbg-(?:linear|gradient|radial|conic)-/gi,'Verify explicit permission for this gradient or use the approved solid surface.'],
 ['shadow',2,/\btext-shadow\s*:\s*(?!\s*none\b)[^;}\n]+|\bshadow-(?:xl|2xl)\b/gi,'Compare with the elevation scale and remove decorative shadows.'],
 ['loop',2,/\banimation(?:-iteration-count)?\s*:[^;}\n]*\binfinite\b|\banimate-(?:bounce|pulse|spin)\b/gi,'Check the loading and motion rules and provide a reduced-motion state.',true],
 ['strip',2,/\bborder-(?:left|inline-start)\s*:\s*(?:[2-9]|\d{2,})px\b|\bborder-(?:l|s)-(?:2|4|8)\b/gi,'Remove decorative side strips. Verify any functional boundary.'],
 ['font',2,/\bfont-family\s*:\s*(?!\s*(?:["']?Plus Jakarta Sans|var\(|inherit\b|system-ui\b))[^;}\n]+/gi,'Compare the font stack with the approved role and project record.'],
 ['pill',2,/<(?:button|input)\b[^>]*\brounded-full\b[^>]*>/gi,'Check the control radius. A switch exception does not apply to ordinary buttons.'],
 ['alt',1,/<img\b(?![^>]*\salt\s*=)[^>]*>/gi,'Verify rendered alt text. Use an empty alt for a decorative image.',true],
]
export const ruleIndex=rules.map(([rule,p,,fix,accessibility])=>({rule,priority:'P'+p,fix,accessibility:!!accessibility}))
function luminance(hex) {
  const full=hex.length===3?[...hex].map(c=>c+c).join(''):hex
  return full.match(/../g).reduce((sum,c,i)=>{
    const n=parseInt(c,16)/255
    return sum+[.2126,.7152,.0722][i]*(n<=.04045?n/12.92:((n+.055)/1.055)**2.4)
  },0)
}
export function audit(files,input={},options={}){
  const only=options.contentOnly===true
  const language=(options.language||'auto').toLowerCase().split('-')[0]
  const content={language,fragments:0,skipped:[],notes:['Rules flag possible issues. They cannot establish authorship or verify facts. Review context, sources, permissions and accessible names.']}
  if(!['auto','en','pt','es','neutral'].includes(language))throw Error('Choose auto, en, pt, es or neutral.')
  if(language==='neutral')content.notes.push('Language-specific patterns are disabled. Review phrasing manually.')
  const {scope,exceptions}=record(input), findings=[], seen=new Set(), design=compile(input)
  const structure=[]
  const variables=new Map()
  if(!Array.isArray(files)||!files.length) throw Error('Select source files first.')
  for(const file of files){
    if(typeof file?.text!=='string') throw Error('Provide source text.')
    if(only)continue
    for(const [,key,v] of file.text.replace(/\/\*[\s\S]*?\*\/|<!--[\s\S]*?-->/g,'').matchAll(/--([\w-]+)\s*:\s*([^;{}]+)(?=;|})/g)){
      if(!variables.has(key)||variables.get(key)===v.trim()) variables.set(key,v.trim())
      else variables.set(key,null)
    }
  }
  for(const {path,text:source,rendered} of files){
    if(typeof path!=='string'||!path||/[\r\n]/.test(path)||seen.has(path)||typeof source!=='string'||source.includes('\0'))
      throw Error('Use unique text file paths. Scan duplicate names separately.')
    seen.add(path)
    const code=source.replace(/\/\*[\s\S]*?\*\/|<!--[\s\S]*?-->/g,m=>m.replace(/[^\r\n]/g,' '))
    const starts=[0]
    for(const m of code.matchAll(/\n/g)) starts.push(m.index+1)
    function add(index,rule,priority,fix,accessibility=false,copy=null,safeEvidence=null){
      if(findings.length>=1000) throw Error('Too many findings. Scan smaller groups of files.')
      let lo=0,hi=starts.length
      while(lo+1<hi){
        const mid=(lo+hi)>>1
        if(starts[mid]<=index) lo=mid
        else hi=mid
      }
      const line=lo+1,column=index-starts[lo]+1
      const evidence=copy?copy.evidence:safeEvidence??source.slice(Math.max(starts[lo],index-32),Math.min(starts[line]??source.length,index+124)).trim()
      const id=JSON.stringify([path,line,column,rule,evidence])
      const approval=copy?null:exceptions.find(e=>e.id===id)
      findings.push({id,path,line,column,rule,priority:'P'+priority,evidence,fix,accessibility,
        accepted:!!approval&&!accessibility,reason:approval?.reason||'',
        ...(copy?{content:true,category:copy.category,language:copy.language,role:copy.role}:{})})
    }
    const checked=reviewCopy(path,source,add,language,rendered)
    content.fragments+=checked.fragments
    if(!checked.fragments&&!/\.(?:css|scss|less)$/i.test(path))content.skipped.push(path)
    if(checked.partial)content.notes.push('Partial content sample in '+path+'. Review long or deeply nested copy manually.')
    if(only||/\.(?:json|md|markdown|txt)$/i.test(path))continue
    uxSignals(path,source,(index,rule,check,evidence,fix)=>add(index,rule,2,fix,['ux-silent-error','ux-paste-blocked','ux-auto-submit'].includes(rule),null,evidence),true)
    performanceSignals(code,path,performanceDefaults,(index,rule,detail,fix)=>{
      if(rule==='size')add(index,'size',3,fix)
      else add(index,'perf-'+rule,2,detail+'. '+fix)
    })
    for(const [name,p,re,fix,access] of rules){
      for(const m of code.matchAll(re)){
        if(name==='font'&&(design.enabled||design.answers.migration==='preserve')) continue
        add(m.index,name,p,fix,access)
      }
    }
    if(design.fonts?.length) for(const m of code.matchAll(/\bfont-family\s*:\s*([^;}\n]+)/gi)){
      const selector=code.slice(Math.max(0,m.index-250),m.index).split('{').at(-2)?.split('}').at(-1)?.trim()
      const allowed=selector==='body'&&design.fonts[1]?design.fonts[1]:design.fonts[0]
      if(!/^(?:var\(|inherit\b)/.test(m[1])&&family(m[1])!==family(allowed))
        add(m.index,'font',2,'Verify this role against '+allowed+' and approved fallbacks.')
    }
    inspectStyle(code,design,add,variables,luminance)
    structure.push(structuralAudit(code,path,design,variables,add))
  }
  findings.sort((a,b)=>a.priority.localeCompare(b.priority)||(a.path<b.path?-1:a.path>b.path?1:0)||a.line-b.line||a.column-b.column)
  const counts={P0:0,P1:0,P2:0,P3:0}
  for(const f of findings) if(!f.accepted) counts[f.priority]++
  const unmatched=exceptions.filter(e=>!findings.some(f=>f.id===e.id))
  for(const f of findings) f.status=f.accepted?'APPROVED EXCEPTION':f.priority==='P0'||f.priority==='P1'?'FAIL':'REVIEW'
  if(files.some(f=>f.rendered))content.notes.unshift('Rendered preview. Locations are sampled block numbers and offsets, not source lines. Check unvisited states separately.')
  if(content.skipped.length)content.notes.push('No recognizable text fragments in '+content.skipped.length+' file(s). Check dynamic content separately.')
  if(!content.fragments&&only)content.notes.unshift('UNTESTED — No supported copy found. Supply text or rendered content.')
  if(design.answers.topic19)content.notes.unshift('Saved product language and tone: '+design.answers.topic19)
  return {scope,structure,files:[...seen].sort(),findings,counts,unmatched,content,policy:only?'Content review':design.enabled?'scoped':'general checks only',
    notes:[...(!only&&design.enabled?design.notes:[]),...(only||content.fragments?content.notes:[])],
    limits:only?'Content review. Check translations, runtime substitutions and user flows separately.':'Static review only. Check saved choices, computed styles, breakpoints, focus, keyboard, touch, motion and accessibility manually. No conformance claim.'}
}

// Only plain, unique :root declarations in an explicitly selected token sheet.
// No selectors, expressions, template syntax, comments, or automatic aesthetic decisions.
export function repair(files,input){
  const design=compile(input)
  if(!design.enabled||design.notes.length||design.existing||design.answers.custom==='free-form')
    throw Error('Repair needs a complete unambiguous new-area record. Review migration and open choices manually.')
  if(files.length!==1||!files[0].path.endsWith('.css')) throw Error('Select one scoped CSS token file.')
  const {path,text:original}=files[0]
  if(!/^\s*:root\s*\{\s*(?:--[a-z][a-z0-9-]*\s*:\s*[^;{}]+;\s*)+\}\s*$/.test(original)||original.includes('/*'))
    throw Error('Repair requires a dedicated :root token sheet. Review mixed or commented sources manually.')
  const declarations=[...original.matchAll(/--([a-z][a-z0-9-]*)\s*:\s*([^;]+);/g)]
  if(new Set(declarations.map(m=>m[1])).size!==declarations.length) throw Error('Duplicate tokens require review.')
  const before=audit(files,input)
  if(before.unmatched.length||before.findings.some(f=>f.reason)) throw Error('Resolve recorded approvals before editing this sheet.')
  const cycles=[],changes=[]
  let source=original,after=before
  for(let round=1;round<=3;round++){
    const previous=changes.length
    const candidate=source.replace(/--([a-z][a-z0-9-]*)\s*:\s*([^;]+);/g,(raw,key,old)=>{
      const value=design.tokens[key]
      if(!value||value===old.trim()||!/^(\d+(\.\d+)?(rem|px|ms)|#[a-f0-9]{3,6})$/i.test(value)||
         !/^(?:\d+(?:\.\d+)?(?:rem|px|ms)|#[a-f0-9]{3,6})$/i.test(old.trim())||
         !after.findings.some(f=>f.rule==='token'&&f.fix.startsWith('Compare --'+key+' '))) return raw
      changes.push({key,from:old.trim(),to:value})
      return raw.slice(0,raw.indexOf(':')+1)+' '+value+';'
    })
    if(changes.length===previous) break
    const checked=audit([{path,text:candidate}],input)
    if(checked.counts.P1>=after.counts.P1||checked.counts.P0>after.counts.P0||checked.findings.some(f=>f.accessibility))
      throw Error('Automatic repair stopped. Review the findings manually.')
    cycles.push({round,before:after.counts,after:checked.counts})
    source=candidate
    after=checked
    if(!after.findings.some(f=>f.rule==='token')) break
  }
  return {before,after,cycles,changes,source}
}

export function formatAudit(report){
  return ['Gogh review — '+report.scope,report.files.length+' file(s) checked. '+Object.entries(report.counts).map(([p,n])=>p+' '+n).join(' · '),
    report.policy,...report.notes,...report.findings.map(f=>[f.status+' '+f.priority+' '+f.path+':'+f.line+':'+f.column+' '+f.rule+(f.accepted?' (approved)':''),
      f.evidence,f.fix,f.reason&&'Approval note: '+f.reason].filter(Boolean).join('\n')),
    'Approvals unmatched in this scan: '+report.unmatched.length,report.limits].join('\n\n')
}
