import { mkdirSync, readFileSync, writeFileSync, readdirSync, copyFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { join } from 'node:path'

import policy from './policy.mjs'
import {createHash} from 'node:crypto'

const root = fileURLToPath(new URL('../', import.meta.url))
const dist = join(root, 'dist')
const read = file => readFileSync(join(root, file), 'utf8')
const refs = ['project','accessibility','migration','preferences','profiles','controls','restrictions','visual-references','inventory','tokens','review','motion','loading','empty-states','errors','notifications','confirmations','surfaces','navigation']
refs.push('themes','borders','radii','shadows','icons','dates','upload','avatars','badges')
refs.push('charts','tables','tailwind','exports')
const docs = ['SKILL.md', ...refs.map(name => 'references/' + name + '.md')]
const modular = docs.concat('scripts/context.mjs','references/floating-label.css','references/counter.css','scripts/counter.mjs','scripts/required.mjs','scripts/check-tokens.mjs','scripts/loading.mjs','scripts/toasts.mjs','scripts/contrast.mjs','scripts/theme.js')
modular.push('scripts/search.mjs','scripts/selection.mjs','references/choices.css')
modular.push('references/switch.css','scripts/switch.mjs')
modular.push('references/chips.css','scripts/dates.mjs','scripts/times.mjs')
modular.push('references/upload.css','scripts/upload.mjs')
modular.push('scripts/avatar.mjs','references/badges.css','scripts/badge-count.mjs')
modular.push('references/tooltip.css','scripts/tooltip.mjs')
modular.push('references/popover.css','scripts/popover.mjs')
modular.push('references/dropdown.css')
modular.push('scripts/context-menu.mjs')
modular.push('references/menubar.css','scripts/menubar.mjs')
modular.push('references/toolbar.css')
modular.push('references/toggle.css','scripts/toggle.mjs')
modular.push('scripts/chart-line.mjs')
modular.push('scripts/chart-bar.mjs')
modular.push('scripts/chart-doughnut.mjs')
modular.push('references/chart-editorial.css')
modular.push('references/table.css')
modular.push('scripts/table-responsive.mjs')
modular.push('scripts/table-sort.mjs')
modular.push('scripts/table-filters.mjs')
modular.push('scripts/table-pagination.mjs')
modular.push('scripts/table-selection.mjs','references/tailwind.css','scripts/table-export.mjs')
modular.push('scripts/journey.mjs','scripts/project-tools.mjs','scripts/create.mjs','scripts/styles.mjs','scripts/studio.mjs','scripts/visual.mjs','scripts/workbench.mjs','scripts/guard.mjs','scripts/ux.mjs','scripts/performance.mjs','scripts/content.mjs','scripts/gogh.mjs','scripts/browser.mjs','scripts/extract.mjs','scripts/reference-browser.mjs')
const prefs = read('references/preferences.md')
const elevation = read('references/shadows.md')
const shadows = {}
const shadowThemes = {light:{},dark:{}}
const shadowRules = []
for (const [,role,light,dark] of elevation.matchAll(/^\| (shadow-[a-z]+) \| ([^|]+) \| ([^|]+) \|/gm)) {
  for(const [theme,value] of Object.entries({light,dark})) {
    shadows[theme+'-'+role]=value
    shadowThemes[theme][role]='var(--'+theme+'-'+role+')'
  }
}
for(const [,component,role] of elevation.matchAll(/^\| [^|]+ \| ([a-z-]+) \| (shadow-[a-z]+) \|/gm)) {
  if(!shadowThemes.light[role]) throw Error('Missing shadow: '+role)
  shadowRules.push(`[data-gogh-shadow="${component}"] { box-shadow: var(--${role}); }`)
}
if(Object.keys(shadows).length!==10 || shadowRules.length!==19) throw Error('Incomplete shadow scale')
const corners = read('references/radii.md')
const radius = Object.fromEntries([...corners.matchAll(/^\| (radius-[a-z]+) \| (\d+(?:px|%)) \|/gm)].map(([,key,value])=>[key,value]))
const radiusRules = []
for (const [,role,key] of corners.matchAll(/^\| [^|]+ \| ([a-z-]+) \| (radius-[a-z]+) \|/gm)) {
  if (!radius[key]) throw Error('Missing radius: '+key)
  const ref='var(--'+key+')'
  const value=role==='sheet'?ref+' '+ref+' var(--radius-none) var(--radius-none)':
    role==='switch'?'calc(var(--gogh-switch-height, 0px) / 2)':ref
  radiusRules.push(`[data-gogh-radius="${role}"] { border-radius: ${value}; }`)
}
if(Object.keys(radius).length!==7 || radiusRules.length!==25) throw Error('Incomplete radius scale')
radiusRules.push('[data-gogh-radius="image-full"] { border-radius: var(--radius-none); }')
const neutral = Object.fromEntries([...read('references/themes.md').matchAll(/^\| (neutral-\d+) \| (#[A-F0-9]{6}) \|/gm)].map(([,token,color])=>[token,color]))
if (Object.keys(neutral).length!==11) throw Error('Incomplete Neutral scale')
const semantic = {}, semanticThemes = {light:{},dark:{}}
for(const [,base,lf,lb,df,db] of read('references/themes.md').matchAll(/^\| (status-[a-z]+) \| (#[A-F0-9]{6}) \| (#[A-F0-9]{6}) \| (#[A-F0-9]{6}) \| (#[A-F0-9]{6}) \|/gm)){
  for(const [theme,fg,bg] of [['light',lf,lb],['dark',df,db]]){
    for(const [role,value] of [[base,bg],[base+'-foreground',fg]]){
      semantic[theme+'-'+role]=value
      semanticThemes[theme][role]='var(--'+theme+'-'+role+')'
    }
  }
}
if(Object.keys(semantic).length!==24) throw Error('Incomplete semantic colors')
for(const [,role,light,dark] of read('references/themes.md').matchAll(/^\| (status-destructive-(?:hover|active)) \| (#[A-F0-9]{6}) \| (#[A-F0-9]{6}) \|/gm)){
  for(const [theme,value] of Object.entries({light,dark})){
    semantic[theme+'-'+role]=value
    semanticThemes[theme][role]='var(--'+theme+'-'+role+')'
  }
}
if(Object.keys(semantic).length!==28) throw Error('Incomplete destructive states')
const primary = {}
const themeColors = {light:{},dark:{}}
for (const [,role,light,dark] of read('references/themes.md').matchAll(/^\| (primary[\w-]*) \| (neutral-\d+) \| (neutral-\d+) \|/gm)) {
  for (const [theme,tone] of Object.entries({light,dark})) {
    if (!neutral[tone]) throw Error('Unknown shade: '+tone)
    primary[theme+'-'+role]='var(--'+tone+')'
    themeColors[theme][role]='var(--'+theme+'-'+role+')'
  }
}
if (Object.keys(primary).length!==6) throw Error('Incomplete primary color pairs')
const surfaceColors = {white:'#FFFFFF'}
const surfaceThemes = {light:{},dark:{}}
for (const [,role,light,dark] of read('references/themes.md').matchAll(/^\| (surface-[a-z-]+) \| (white|neutral-\d+) \| (white|neutral-\d+) \|/gm)) {
  for (const [theme,tone] of Object.entries({light,dark})) {
    if (tone!=='white' && !neutral[tone]) throw Error('Unknown shade: '+tone)
    surfaceColors[theme+'-'+role]='var(--'+tone+')'
    surfaceThemes[theme][role]='var(--'+theme+'-'+role+')'
  }
}
if (Object.keys(surfaceThemes.light).length!==11) throw Error('Incomplete surface colors')
const borders={'border-width':'1px','border-indicator-width':'2px'}
const borderThemes={light:{},dark:{}}
for(const [,role,light,dark] of read('references/borders.md').matchAll(/^\| (border-[a-z-]+|color-focus) \| (neutral-\d+) \| (neutral-\d+) \|/gm)){
  for(const [theme,tone] of Object.entries({light,dark})){
    if (!neutral[tone]) throw Error('Unknown shade: '+tone)
    borders[theme+'-'+role]='var(--'+tone+')'
    borderThemes[theme][role]='var(--'+theme+'-'+role+')'
  }
}
if(Object.keys(borderThemes.light).length!==8) throw Error('Incomplete border colors')
const textColors = {}
const textThemes = {light:{},dark:{}}
const textRules = []
for (const [,role,light,dark] of read('references/themes.md').matchAll(/^\| (text-[a-z-]+) \| (neutral-\d+) \| (neutral-\d+) \|/gm)) {
  for (const [theme,tone] of Object.entries({light,dark})) {
    if (!neutral[tone]) throw Error('Unknown shade: '+tone)
    textColors[theme+'-'+role]='var(--'+tone+')'
    textThemes[theme][role]='var(--'+theme+'-'+role+')'
  }
  if (role!=='text-placeholder') textRules.push(`[data-gogh-text="${role.slice(5)}"] { color: var(--${role}); }`)
}
if (Object.keys(textColors).length!==18) throw Error('Incomplete text colors')
for (const [theme,base,replacement,contexts] of [
  ['light','neutral-500','neutral-600',['secondary','tertiary','hover','selected']],
  ['dark','neutral-400','neutral-300',['tertiary','selected']]
]) {
  const roles=Object.keys(textThemes[theme]).filter(role=>textColors[theme+'-'+role]==='var(--'+base+')')
  const declarations=value=>roles.map(role=>'  --'+role+': '+value(role)+';').join('\n')
  const selector=':root[data-theme="'+theme+'"] [data-gogh-surface-color'
  textRules.push(selector+'] {\n'+declarations(role=>textThemes[theme][role])+'\n}')
  textRules.push(contexts.map(c=>selector+'="'+c+'"]').join(',\n')+' {\n'+declarations(()=>'var(--'+replacement+')')+'\n}')
}
textRules.push(`[data-gogh-placeholder]::placeholder { color: var(--text-placeholder); opacity: 1; }
a[data-gogh-link] { color: var(--text-link); }
a[data-gogh-link="inline"] { text-decoration-line: underline; }
a[data-gogh-link="nav"] { text-decoration-line: none; }
@media (hover: hover) {
  a[data-gogh-link="nav"]:hover { text-decoration-line: underline; }
}`)
const family = prefs.match(/Use \*\*(.*?)\*\*/)?.[1]
if (!family) throw Error('Absent family')
const tokens = {'gogh-family': JSON.stringify(family)+', system-ui, sans-serif'}
const rules = []
const props = ['font-size','font-weight','line-height','letter-spacing']
for (const line of prefs.split('### Approved scale')[1].split('\n## ')[0].split(/\r?\n/)) {
  if (!/^\| [a-z]/.test(line)) continue
  const [name,...values] = line.slice(1,-1).split('|').map(s=>s.trim())
  if (values.length!==4 || !['400','500','600','700'].includes(values[1])) throw Error(line)
  const declarations = ['font-family: var(--gogh-family)', 'font-synthesis: none']
  props.forEach((prop,i)=>{
    const key = 'gogh-'+name+'-'+prop
    tokens[key] = values[i]
    declarations.push(prop+': var(--'+key+')')
  })
  if (name==='eyebrow') declarations.push('text-transform: uppercase')
  if (name==='field-helper') declarations.push('color: var(--text-helper)', 'text-align: start', 'margin-block: var(--space-1) 0', 'overflow-wrap: anywhere')
  rules.push('.gogh-'+name+' {\n  '+declarations.join(';\n  ')+';\n}')
}
if (!rules.length) throw Error('Empty scale')
const spacing = {}
for (const [,key,px,value] of prefs.matchAll(/^\| (space-[\w-]+) \| (\d+)px \| ([\d.]+rem) \|/gm)) {
  const expected = key === 'space-micro' ? 2 : Number(key.slice(6))*4
  if (key in spacing || expected !== Number(px) || parseFloat(value)*16 !== expected) throw Error('Invalid spacing: '+key)
  spacing[key] = value
}
if (!spacing['space-micro']) throw Error('Incomplete spacing scale')
const density = {}
const table = read('references/profiles.md').split('## Mobile-first density')[1].split('\n## ')[0]
const widths = [0,...Array.from(table.matchAll(/from (\d+)px/g),m=>Number(m[1]))]
if (widths.length!==3 || widths[2]<=widths[1]) throw Error('Invalid Breakpoints')
const devices = ['mobile','tablet','desktop']
const avatars={}, avatarSizes=devices.map(()=>({}))
const avatarRules=[]
const avatarScale=new Map()
for(const [,size,dot] of read('references/avatars.md').matchAll(/^\| (\d+)px \| (\d+)px \|$/gm)){
  avatars['gogh-avatar-'+size+'-presence']=dot+'px'
}
for(const [,size,initials,icon] of read('references/avatars.md').matchAll(/^\| (\d+)px \| (\d+)px \| (\d+)px \|$/gm)){
  avatarScale.set(size+'px',size)
  avatars['gogh-avatar-'+size+'-initials']=initials+'px'
  avatars['gogh-avatar-'+size+'-icon']=icon+'px'
}
for(const [,role,...sizes] of read('references/avatars.md').matchAll(/^\| [^|]+ \| ([a-z]+) \| (\d+px) \| (\d+px) \| (\d+px) \|/gm)){
  devices.forEach((device,i)=>{
    const key='gogh-'+device+'-avatar-'+role
    const size=avatarScale.get(sizes[i])
    if(!size) throw Error('No content scale for '+sizes[i])
    avatars[key]=sizes[i]
    avatarSizes[i]['gogh-avatar-'+role]='var(--'+key+')'
    if(!avatars['gogh-avatar-'+size+'-presence']) throw Error('Missing indicator: '+size)
    for(const part of ['initials','icon','presence'])
      avatarSizes[i]['gogh-avatar-'+role+'-'+part]='var(--gogh-avatar-'+size+'-'+part+')'
  })
  avatarRules.push(`[data-gogh-person="${role}"] { --presence-size: var(--gogh-avatar-${role}-presence); }
[data-gogh-avatar="${role}"] {
  --avatar-size: var(--gogh-avatar-${role});
  --avatar-initials: var(--gogh-avatar-${role}-initials);
  --avatar-icon: var(--gogh-avatar-${role}-icon);
}`)
}
if(avatarScale.size!==8 || Object.keys(avatars).length!==45) throw Error('Dimensions of incomplete avatars')
const aliases = devices.map(()=>({}))
for (const line of table.split(/\r?\n/)) {
  if (!/^\| [^|]+ \| [a-z]/.test(line)) continue
  const [,role,...steps] = line.slice(1,-1).split('|').map(s=>s.trim())
  if (steps.length!==3) throw Error(line)
  for (const [i,level] of ['compact','balanced','spacious'].entries()) {
    const sizes=steps[i].split('/').map(Number)
    if(sizes.length!==devices.length) throw Error(line)
    devices.forEach((device,j)=>{
      const key='gogh-'+device+'-'+level+'-'+role
      const ref='space-'+sizes[j]/4
      if (key in density || !spacing[ref]) throw Error(line)
      density[key]='var(--'+ref+')'
      if (sizes[j]!==sizes[j-1]) aliases[j]['gogh-'+level+'-'+role]='var(--'+key+')'
    })
  }
}
if (Object.keys(density).length!==90) throw Error('Incomplete density scale')
const controls = {}
const navigation = {}
const navSizes = devices.map(()=>({}))
const navText = read('references/navigation.md')
for (const [,role,...dims] of navText.matchAll(/^\| [^|]+ \| ([a-z-]+) \| (\d+|—) \| (\d+|—) \| (\d+|—) \|/gm)) {
  devices.forEach((device,i)=>{
    const key='gogh-'+device+'-nav-'+role
    const defined=dims[i]!=='—'
    if (defined) {
      if (role==='tab-weight') navigation[key]=dims[i]
      else if (['tab-font','tab-padding','tab-gap'].includes(role)) navigation[key]=Number(dims[i])/16+'rem'
      else navigation[key]=dims[i]+'px'
    }
    if (dims[i]!==dims[i-1]) navSizes[i]['gogh-nav-'+role]=defined?'var(--'+key+')':'initial'
  })
}
if (Object.keys(navigation).length!==35) throw Error('Incomplete navigation dimensions')
const [,font,weight,current,gap,separator]=navText.match(/Use (\d+)px text, weight (\d+) for links and (\d+) for the current page\. Use an (\d+)px gap and a (\d+)px ChevronRight/)
Object.assign(navigation,{'gogh-nav-crumb-font':font/16+'rem','gogh-nav-crumb-weight':weight,
  'gogh-nav-crumb-current':current,'gogh-nav-crumb-gap':gap/16+'rem','gogh-nav-crumb-separator':separator+'px'})
navSizes[0]['gogh-nav-bottom-safe']='calc(var(--gogh-nav-bottom) + env(safe-area-inset-bottom, 0px))'
navSizes[1]['gogh-nav-bottom-safe']='initial'
const surfaceText = read('references/surfaces.md')
const surfaces = {}
const limits = []
for (const [,role,size] of surfaceText.matchAll(/^\| [^|]+ \| ([a-z-]+) \| (\d+px) \|/gm)) {
  const key='gogh-width-'+role
  surfaces[key]=size
  limits.push(`[data-gogh-surface="${role}"] { box-sizing: border-box; max-width: min(100%, var(--${key})); }`)
}
if (limits.length!==9) throw Error('Incomplete surface limits')
const [,gutter,modalHeight,sheetWidth,sheetHeight] = surfaceText.match(/at least (\d+px).*?to (\d+dvh).*?occupy (\d+%) .*?up to (\d+dvh)/)
Object.assign(surfaces,{'gogh-dialog-gutter':gutter,'gogh-modal-height':modalHeight,'gogh-sheet-width':sheetWidth,'gogh-sheet-height':sheetHeight})
const surfaceCss = limits.join('\n')+`
[data-gogh-surface="popover"][data-gogh-calendar] {
  --gogh-width-popover: var(--gogh-calendar-width, 100%);
}
[data-gogh-surface="dialog"], [data-gogh-surface^="modal-"] {
  max-height: var(--gogh-modal-height);
  width: calc(100% - 2 * max(var(--gogh-dialog-gutter), env(safe-area-inset-left, 0px), env(safe-area-inset-right, 0px)));
}
[data-gogh-surface="sheet"] {
  box-sizing: border-box;
  width: var(--gogh-sheet-width);
  max-width: 100%;
  max-height: var(--gogh-sheet-height);
}
@media (min-width: ${widths[1]}px) {
  [data-gogh-surface="dialog"], [data-gogh-surface^="modal-"] { width: auto; max-height: 100dvh; }
}
`
const motion = Object.fromEntries([...read('references/motion.md').matchAll(/^\| ((?:motion|ease)-[a-z]+) \| ([\w-]+) \|/gm)].map(([,k,v])=>[k,v]))
if(Object.keys(motion).length!==9) throw Error('Incomplete motion scale')
const times = Object.keys(motion).filter(k=>k.startsWith('motion-'))
const sizes = devices.map(()=>({}))
const input = read('references/controls.md')
const multiline=Object.fromEntries([...input.matchAll(/^\| [^|]+ \| ([a-z]+) \| (\d+) \| (\d+) \|$/gm)]
  .map(([,id,min,max])=>[id,[Number(min),Number(max)]]))
if(Object.keys(multiline).length!==7) throw Error('Incomplete textarea variants')
const textareaCss=Object.entries(multiline).map(([id,[min,max]])=>
  'textarea[data-gogh-textarea="'+id+'"] { --rows-min: '+min+'; --rows-max: '+max+'; }'
).join('\n')+`
textarea[data-gogh-textarea] {
  box-sizing: border-box;
  display: block;
  width: 100%;
  min-width: 0;
  max-width: 100%;
  padding: var(--space-3);
  font: 400 1rem/1.5 var(--gogh-family);
  color: var(--text-body);
  background: var(--surface-input);
  border: 1px solid var(--border-field);
  border-radius: var(--radius-md);
  --frame: calc(2 * var(--space-3) + 2px);
  --available: var(--textarea-available, 100dvh);
  min-height: min(var(--available), calc(var(--rows-min) * 1lh + var(--frame)));
  max-height: min(var(--available), calc(var(--rows-max) * 1lh + var(--frame)));
  field-sizing: content;
  overflow-y: auto;
  overflow-wrap: anywhere;
  resize: none;
  transition-property: border-color;
}
@media (min-width: ${widths[2]}px) {
  textarea[data-gogh-textarea] { resize: vertical; }
}
`
const effects = {Background:['bg'],'Background and border':['bg','border'],Border:['border'],Color:['color'],Underline:['underline'],None:[]}
const properties = {bg:'background-color',border:'border-color',color:'color'}
const enabled = ':not(:disabled, [aria-disabled="true"], [data-gogh-control="disabled"])'
const hover = []
const transitions = []
const actions = []
for (const [,role,effect] of input.matchAll(/^\| [^|]+ \| ([a-z-]+) \| ([A-Za-z ]+) \|/gm)) {
  if (!Object.hasOwn(effects,effect)) throw Error(effect)
  if (!effects[effect].length) continue
  const selector='[data-gogh-control="'+role+'"]'+enabled
  if (role!=='input') actions.push(selector)
  const props=effects[effect].map(key=>properties[key]).filter(Boolean)
  if (props.length) transitions.push('  '+selector+' { transition-property: '+props.join(', ')+'; transition-duration: var(--gogh-motion-fast); transition-timing-function: var(--ease-color); }')
  const declarations=effects[effect].map(key=>key==='underline'?'text-decoration-line: underline;':
    properties[key]+': var(--gogh-hover-'+key+');')
  hover.push('  '+selector+':hover { '+declarations.join(' ')+' }')
}
if (hover.length!==10) throw Error('Incomplete hover table')
const interactionCss=`
:root[data-theme="light"] {
  --button-disabled-bg: var(--neutral-50);
  --button-disabled-fg: var(--light-text-disabled);
}
:root[data-theme="dark"] {
  --button-disabled-bg: var(--neutral-800);
  --button-disabled-fg: var(--dark-text-disabled);
}
[data-gogh-variant]:is(:disabled, [aria-disabled="true"]) {
  background: var(--button-disabled-bg);
  color: var(--button-disabled-fg);
  border-color: var(--border-disabled);
  cursor: not-allowed;
  pointer-events: auto;
  opacity: 1;
  transition: none;
  animation: none;
}
[data-gogh-variant]:is(:disabled, [aria-disabled="true"]):is([data-gogh-variant="ghost"], [data-gogh-variant="link"]) {
  background: transparent;
  color: var(--text-disabled);
}
[data-gogh-variant]:is(:disabled, [aria-disabled="true"]) :is(svg, span) {
  color: inherit;
  opacity: 1;
}
[data-gogh-control="destructive"]${enabled} {
  background-color: var(--status-destructive);
  color: var(--status-destructive-foreground);
  --gogh-hover-bg: var(--status-destructive-hover);
  --gogh-active: var(--status-destructive-active);
  box-shadow: none;
}
${actions.join(',\n')} { cursor: pointer; }
[data-gogh-control]:is(:disabled, [aria-disabled="true"], [data-gogh-control="disabled"]) { cursor: not-allowed; }
@media (hover: hover) {
${transitions.join('\n')}
${hover.join('\n')}
}
${Object.entries(properties).map(([key,prop])=>
  '[data-gogh-control][data-gogh-active="'+key+'"]'+enabled+':active { '+prop+': var(--gogh-active); transition-duration: 0s; }'
).join('\n')}
`
for (const [,role,...values] of input.matchAll(/^\| [^|]+ \| ([a-z-]+) \| (\d+) \| (\d+) \| (\d+) \|/gm)) {
  devices.forEach((device,i)=>{
    const key='gogh-'+device+'-'+role
    controls[key]=values[i]+'px'
    if (values[i]!==values[i-1]) sizes[i]['gogh-size-'+role]='var(--'+key+')'
  })
}
if (Object.keys(controls).length!==30) throw Error('Incomplete dimensions')
const targets=[...input.matchAll(/— (\d+) × \1px/g)]
if (targets.length!==2) throw Error('Incomplete targets')
controls['gogh-target-touch']=targets[0][1]+'px'
controls['gogh-target-fine']=targets[1][1]+'px'
const targetCss=`
.gogh-target {
  box-sizing: border-box;
  min-width: var(--gogh-target-touch);
  min-height: var(--gogh-target-touch);
}
.gogh-target.gogh-inline-link { display: inline-block; }
@media (any-pointer: fine) and (not (any-pointer: coarse)) {
  :root:not([data-gogh-touch]) .gogh-target {
    min-width: var(--gogh-target-fine);
    min-height: var(--gogh-target-fine);
  }
  :root:not([data-gogh-touch]) .gogh-target.gogh-inline-link {
    display: inline;
    min-width: auto;
    min-height: auto;
  }
}
`
const rootCss = values => ':root {\n'+Object.entries(values).map(([key,v])=>'  --'+key+': '+v+';').join('\n')+'\n}\n'
for (const name of readdirSync(join(root,'references'))) {
  if (name.endsWith('.md') && !docs.includes('references/'+name)) throw Error('Include the reference in the distribution: '+name)
}
const guideTitle = file => read(file).match(/^# (.+)$/m)[1].trim()
const index = docs.slice(1).map(file => '- '+file.slice(11,-3)+' — '+guideTitle(file)).join('\n')
// Only the portable edition uses these shorter passages. Stop if a source rule changes.
const edits = JSON.parse(read('scripts/portable-edits.json'))
const portable = docs.map(file => {
  let body = read(file).replace(/\r\n/g,'\n').replace(/^---[\s\S]*?\n---\s*/, '')
  const id=file.slice(11,-3)
  if (file === 'SKILL.md') {
    body = body.replace('# Gogh', '# Gogh Portable')
      .replace(/^For a user-wide installation,.*\n\n/m,'')
      .replace(/All relative paths start[^\n]+/, 'Use this document and the current project record. No installation is required. Without file access, review manually.')
      .replace(/^For local tools, run .*\n\n/m,'')
      .replace(/^For local regression checks, run .*\n\n/m,'')
      .replace(/^For local UX review, run .*\n\n/m,'')
      .replace(/^For local performance review, run .*\n\n/m,'')
      .replace(/^For local copy review, run .*\n\n/m,'')
      .replace(/^For local extraction, run .*\n\n/m,'')
      .replace(/^For local examples, run .*\n\n/m,'')
      .replace(/^With Node\.js, use .*\n\n/m,'')
      .replace(/^With Node\.js, run .*\n\n/m,'')
      .replace(' Use `node .gogh/scripts/gogh.mjs audit PATH` from the project root.','')
      .replace('Combine `project/config.md` with', 'Combine the available project record with')
    body += '\n\n## Reference index\n\nUse the headings below. For a short chat, keep the opening instructions and current decision record. Supply one relevant section at a time. If a section is missing, ask for it before deciding.\n\n' + index
  }
  if (id === 'tokens') {
    body = body.split('## Modular resources')[0] + 'Verify definitions, role, scope, and actual values. Report untested areas.'
  }
  if (id === 'review') body=read('scripts/portable-review.md').replace(/\r\n/g,'\n')
  for (const [source,shorter] of Object.entries(edits[id] || {})) {
    const lines=body.split('\n')
    if (lines.filter(line=>line===source).length!==1) throw Error('Review portable edit for '+file+': '+source.slice(0,60))
    lines[lines.indexOf(source)]=shorter
    body=lines.join('\n')
  }
  return body.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_,label,url) => {
    if (/^https?:/.test(url)) return label
    const ref = url.replace(/^references\//,'').replace(/\.md$/,'')
    if (!refs.includes(ref)) throw Error('Absent reference: ' + url)
    return label
  }).trim()
}).join('\n\n')
for (const folder of ['references','scripts']) mkdirSync(join(dist,'.gogh',folder), { recursive:true })
for (const file of modular) writeFileSync(join(dist,'.gogh',file), read(file))
const fonts = 'assets/fonts/'
mkdirSync(join(dist,'.gogh',fonts),{recursive:true})
for (const name of ['LICENSE','plus-jakarta-sans-latin-wght-normal.woff2','plus-jakarta-sans-latin-wght-italic.woff2']) {
  copyFileSync(join(root,fonts,name),join(dist,'.gogh',fonts,name))
  modular.push(fonts+name)
}
for (const style of ['normal','italic']) {
  const file = fonts+style+'.css'
  writeFileSync(join(dist,'.gogh',file),`@font-face {
  font-family: "${family}";
  font-style: ${style};
  font-weight: 400 700;
  font-display: swap;
  src: url("./plus-jakarta-sans-latin-wght-${style}.woff2") format("woff2");
}
${style === 'normal' ? ':root { font-synthesis: none; }\n' : ''}`)
  modular.push(file)
}
for (const [name,values] of Object.entries({typography:tokens,spacing,density,controls,motion,surfaces,navigation,neutral,primary,borders,radius,shadows,avatars,'semantic-colors':semantic,'surface-colors':surfaceColors,'text-colors':textColors})) {
  let css = rootCss(values)+(name==='typography' ? '\n'+rules.join('\n\n')+'\n' : '')
  const themes = {primary:themeColors,borders:borderThemes,shadows:shadowThemes,'semantic-colors':semanticThemes,'surface-colors':surfaceThemes,'text-colors':textThemes}[name]
  if (themes) for(const [theme,roles] of Object.entries(themes)) {
    css+=rootCss(roles).replace(':root',':root[data-theme="'+theme+'"]')
  }
  if (name==='surfaces') css+=surfaceCss
  if (name==='radius') css+=radiusRules.join('\n')+'\n'
  if (name==='shadows') css+=shadowRules.join('\n')+'\n'
  if (name==='text-colors') css+=textRules.join('\n')+'\n'
  if (name==='motion') {
    const durations = reduce => rootCss(Object.fromEntries(times.map(key=>['gogh-'+key,'var(--'+(reduce?'motion-instant':key)+')'])))
    css+=durations(false)+'@media (prefers-reduced-motion: reduce) {\n'+durations(true)+'}\n'
  }
  if(name==='avatars') css+=avatarRules.join('\n')+`
[data-gogh-avatar] {
  display: inline-grid;
  place-items: center;
  flex: none;
  width: var(--avatar-size);
  height: var(--avatar-size);
  overflow: hidden;
  border-radius: var(--radius-full);
  color: var(--text-body);
  background: var(--surface-secondary);
  font-family: var(--gogh-family);
  font-size: var(--avatar-initials);
  font-weight: 500;
  line-height: 1;
  letter-spacing: normal;
  text-shadow: none;
  -webkit-text-stroke-width: 0;
  border: none;
  box-shadow: none;
}
[data-gogh-avatar] [data-avatar-user] {
  width: var(--avatar-icon);
  height: var(--avatar-icon);
  color: var(--text-secondary);
}
[data-gogh-avatar][data-organization] { border-radius: var(--radius-md); }
[data-gogh-person] { display: inline-grid; position: relative; vertical-align: middle; }
[data-gogh-person="group"] { --presence-size: var(--gogh-avatar-32-presence); }
[data-gogh-person] > [data-presence] {
  display: none;
  position: absolute;
  bottom: -2px;
  right: -2px;
  box-sizing: content-box;
  width: var(--presence-size);
  height: var(--presence-size);
  border: 2px solid var(--presence-surface);
  border-radius: 50%;
  background: var(--presence-surface);
  pointer-events: none;
}
[data-gogh-person] > [data-presence]:is([data-presence="online"],[data-presence="away"],[data-presence="busy"],[data-presence="offline"]) {
  display: grid;
  place-items: center;
}
[data-gogh-avatar-group="info"]:not([data-show-presence]) [data-gogh-person] > [data-presence] { display: none; }
[data-gogh-person] > :is([data-presence="online"],[data-presence="offline"])::before {
  content: "";
  width: 100%;
  height: 100%;
  border-radius: 50%;
  box-sizing: border-box;
}
[data-gogh-person] > [data-presence="online"]::before { background: var(--status-success-foreground); }
[data-gogh-person] > [data-presence="offline"]::before { border: 1px solid var(--status-neutral-foreground); }
[data-gogh-person] > [data-presence="away"] { color: var(--status-warning-foreground); }
[data-gogh-person] > [data-presence="busy"] { color: var(--status-error-foreground); }
[data-gogh-person] > [data-presence] > svg { width: 100%; height: 100%; }
[data-gogh-avatar] > img { width: 100%; height: 100%; object-fit: cover; }
[data-gogh-avatar="group"] {
  --avatar-size: 32px;
  --avatar-initials: var(--gogh-avatar-32-initials);
  --avatar-icon: var(--gogh-avatar-32-icon);
}
[data-gogh-avatar-group] {
  display: inline-flex;
  align-items: center;
}
[data-gogh-avatar-group="info"] > [data-gogh-avatar="group"]:not(:only-child) {
  box-sizing: border-box;
  border: 2px solid var(--avatar-group-surface);
}
[data-gogh-avatar-group="info"] > [data-gogh-avatar="group"] + [data-gogh-avatar="group"] {
  margin-inline-start: -8px;
}
[data-gogh-avatar-group="actions"] {
  flex-wrap: wrap;
}
[data-gogh-avatar-group="actions"] > .gogh-target {
  display: inline-grid;
  place-items: center;
  flex: none;
  padding: 0;
  background: transparent;
  border: none;
}
`
  const responsive={density:aliases,controls:sizes,navigation:navSizes,avatars:avatarSizes}[name]
  if (responsive) css+=responsive.map((vars,i)=>i===0 ? rootCss(vars) :
    '@media (min-width: '+widths[i]+'px) {\n'+rootCss(vars)+'}\n').join('')
  if (name==='controls') {
    const focus=input.split('### Focus CSS')[1].split('```css')[1].split('```')[0]
    css+=targetCss+focus+textareaCss
    const template='references/interactions.css.template'
    writeFileSync(join(dist,'.gogh',template),interactionCss)
    modular.push(template)
  }
  for (const [ext,body] of Object.entries({json:JSON.stringify(values,null,2)+'\n',css})) {
    const file = 'references/'+name+'.'+ext
    writeFileSync(join(dist,'.gogh',file),body)
    modular.push(file)
  }
}
writeFileSync(join(dist,'GOGH.md'), portable + '\n')
const engine=read('scripts/engine.mjs').replace( "import policy from './policy.mjs'",()=>'const policy = '+JSON.stringify(policy))
writeFileSync(join(dist,'.gogh/scripts/engine.mjs'),engine)
modular.push('scripts/engine.mjs')
const literal=data=>JSON.stringify(data).replaceAll('<','\\u003c')
const {default:kit}=await import('./catalog-resources.mjs')
const catalogModule=read('scripts/catalog.mjs').replace("import kit from './catalog-resources.mjs'",()=> 'const kit='+literal(kit))
writeFileSync(join(dist,'.gogh/scripts/catalog.mjs'),catalogModule)
modular.push('scripts/catalog.mjs')
const helper=read('scripts/helper.html')
  .replace('/* STUDIO */',()=>read('scripts/studio.mjs').replace(/^export /gm,''))
  .replace('/* CATALOG */',()=>catalogModule.replace(/^export /gm,'').replaceAll('</script>','<\\/script>'))
  .replace('FONT_DATA',readFileSync(join(root,fonts,'plus-jakarta-sans-latin-wght-normal.woff2')).toString('base64'))
  .replace('/* EXTRACT */',()=>read('scripts/extract.mjs').replace("import {compile} from './engine.mjs'",'').replace(/^export /gm,''))
  .replace('/* ENGINE */',()=>engine.replace("import {structuralAudit,normalizePaint} from './styles.mjs'",()=>read('scripts/styles.mjs')).replace("import {uxSignals} from './ux.mjs'",()=>read('scripts/ux.mjs')).replace("import {performanceSignals,performanceDefaults} from './performance.mjs'",()=>read('scripts/performance.mjs')).replace("import {reviewCopy} from './content.mjs'",()=>read('scripts/content.mjs')).replace(/^export /gm,''))
  .replace("/* LICENSE */ ''",()=>literal(read(fonts+'LICENSE')))
  .replace('/* GUIDES */ []',()=>literal(portable.split(/\n\n(?=# )/)))
writeFileSync(join(dist,'Gogh-Helper.html'),helper)
writeFileSync(join(dist,'GOGH-Lite.md'),read('scripts/lite.md').replace('<!-- SETUP -->',()=>portable.slice(portable.indexOf('## Start here'),portable.indexOf('## Customization')).trim()))
// Include every parent before its children so the installer can check each path once.
const folders = new Map([['',[]]])
for (const path of modular) {
  const parts = path.split('/')
  const name = parts.pop()
  let folder = ''
  for (const part of parts) {
    folder = folder ? folder+'/'+part : part
    if (!folders.has(folder)) folders.set(folder,[])
  }
  folders.get(folder).push(name)
}
const hashes=Object.fromEntries(modular.map(name=>[name,createHash('sha256').update(readFileSync(join(dist,'.gogh',name))).digest('hex')]))
const release={version:'3.0.1',recordVersion:1,features:['global-install','lite','journeys','architecture','adapters','create','batch','evidence','visual','baseline','stress','inspection','benchmark','refinement','export','hooks','industry','upgrade'],files:hashes}
writeFileSync(join(dist,'release.json'),JSON.stringify(release,null,2))
writeFileSync(join(dist,'install.mjs'),read('scripts/install.mjs').replace('/* manifest */ []',JSON.stringify([...folders]))
  .replace('/* release */ null',()=>JSON.stringify(release)).replace('/* previous */ null',()=>read('scripts/previous-release.json').trim()))
console.log('Built both distributions in dist/')
