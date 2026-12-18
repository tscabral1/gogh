// Shared offline tools. Context never chooses styling or changes project decisions.
export const industries={
  saas:'Check workspace identity, onboarding, plan limits, team permissions and account recovery.',
  commerce:'Verify variant availability, total cost, cart retention, guest checkout and returns.',
  erp:'Check dense entry, units, reconciliation, unsaved rows and audit trails.',
  crm:'Verify search, duplicate detection, ownership transfer and activity history.',
  finance:'Check currency precision, signed amounts, confirmation, duplicate prevention and receipts.',
  administration:'Check role boundaries, bulk actions, selection scope and reversible changes.',
  education:'Verify progress, captions, keyboard navigation, autosave and interrupted lessons.',
  health:'Review privacy, dates, consent, recovery, plain language and shared-device states.',
  marketplace:'Check buyer and seller context, fees, listing status and dispute resolution.',
  publishing:'Review reading order, headings, authorship, dates, captions and related articles.',
  corporate:'Check identity, verifiable claims, service navigation and contact paths.',
  productivity:'Test shortcuts, undo, offline drafts, sync conflicts and resuming work.',
  ai:'Test streaming, stop, retry, uncertainty, source inspection and sensitive input warnings.',
  analytics:'Check filters, units, stale data, accessible table alternatives, exports and missing values.'
}
const workflows=[
  'Invite a member|Role picker and invitation list|Expired invite|Revoke access and verify the old link fails',
  'Place an order|Variant picker and cart|Price change|Preserve quantities and require a new confirmation',
  'Post a transaction|Editable grid and totals|Concurrent edit|Keep unsaved cells and reconcile totals',
  'Merge contacts|Comparison table|Conflicting owners|Preview the merged record and preserve history',
  'Send a payment|Amount and receipt|Timeout|Check status before retrying',
  'Remove selected users|Selection count and confirmation|Partial failure|Keep failed rows selected',
  'Resume a lesson|Player and transcript|Interrupted network|Restore position and caption choice',
  'Schedule a visit|Consent and date fields|Shared session expires|Clear private details and provide a safe return path',
  'Refund a purchase|Order and fee summary|Disputed amount|Show both parties the same breakdown',
  'Publish a revision|Editor and article preview|Missing image|Check caption and reading order',
  'Request a quote|Service selector and contact form|Invalid address|Preserve details and link errors to fields',
  'Edit a shared draft|Editor and history|Offline conflict|Compare versions before overwriting',
  'Review generated content|Streaming output and sources|Canceled response|Stop updates and preserve the original input',
  'Compare periods|Date filter and table|Missing observations|Distinguish missing data from zero in exports'
]
for(const [i,key] of Object.keys(industries).entries()){
  const [task,components,state,test]=workflows[i].split('|')
  industries[key]+=' Task: '+task+'. Inspect: '+components+'. State: '+state+'. Test: '+test+'.'
}
export function studioCSS(design){
  if(!design.enabled||!design.ready)throw Error('Complete the approved design record first.')
  const theme=['light','dark'].map(mode=>'html[data-theme="'+mode+'"]{'+
    Object.keys(design.tokens).filter(k=>k.startsWith(mode+'-')).map(k=>'--'+k.slice(mode.length+1)+':var(--'+k+');').join('')+'}').join('\n')
  return design.css+'\n'+theme+'\nbody,button,input,textarea,select{font-family:var(--gogh-family,inherit)}'
}
export function tokenFormats(design){
  const css=studioCSS(design),dtcg={},studio={},variables=[],other=[],tailwind=[]
  const tokens=design.tokens
  function resolve(k,stack=[]){
    const value=tokens[k]
    const link=value?.match(/^var\(--([\w-]+)\)$/)
    if(!link||stack.includes(k))return value
    return resolve(link[1],[...stack,k])
  }
  for(const [name,raw] of Object.entries(tokens)){
    const value=resolve(name),alias=raw.match(/^var\(--([\w-]+)\)$/)
    if(!value)continue
    let type='string',data=value,figma=value,unit='STRING',tw=''
    const numeric=value.match(/^(-?(?:\d+\.?\d*|\.\d+))(px|rem|ms|s)?$/)
    if(/^#[0-9a-f]{3}(?:[0-9a-f]{3})?$/i.test(value)){
      const hex=value.replace(/^#(.)(.)(.)$/,'#$1$1$2$2$3$3').toUpperCase()
      const components=hex.slice(1).match(/../g).map(v=>parseInt(v,16)/255)
      const [r,g,b]=components
      type='color';data={colorSpace:'srgb',components,hex};unit='COLOR';figma={r,g,b,a:1};tw='color'
    }else if(numeric){
      const n=Number(numeric[1]),u=numeric[2]
      type=!u?'number':['ms','s'].includes(u)?'duration':'dimension'
      data=u?{value:n,unit:u}:n
      if(!u||u==='px'){unit='FLOAT';figma=n}
      if(type==='dimension')tw=name.startsWith('radius-')?'radius':name.endsWith('-font-size')?'text':name.endsWith('-line-height')?'leading':name.endsWith('-letter-spacing')?'tracking':'spacing'
      if(type==='number'&&name.endsWith('-font-weight'))tw='font-weight'
    }else if(name==='gogh-family'){
      type='fontFamily';data=value.split(',').map(x=>x.trim().replace(/["']/g,''));tw='font'
    }else other.push(name)
    dtcg[name]={$type:type,$value:alias?'{'+alias[1]+'}':data}
    studio[name]={type:type==='fontFamily'?'fontFamilies':type,value:alias?'{'+alias[1]+'}':raw}
    variables.push({name,resolvedType:unit,value:figma})
    if(tw)tailwind.push('  --'+tw+'-gogh-'+name.replace(/^gogh-/,'')+': var(--'+name+');')
  }
  const semantic=['background:surface-page','foreground:text-body','card:surface-card','border:border-default','input:border-field','primary:text-heading','primary-foreground:text-on-primary']
  const shadcn=['light','dark'].map(mode=>(mode==='light'?':root':'.dark')+' {\n'+semantic.map(pair=>{
    const [key,role]=pair.split(':'),source=mode+'-'+role
    return Object.hasOwn(tokens,source)?'  --'+key+': var(--'+source+');':''
  }).filter(Boolean).join('\n')+'\n}').join('\n')
  return {'tokens.dtcg.json':dtcg,'tokens-studio.json':studio,'figma-variables.json':variables,
    'tokens.css':design.css,'preview.css':css,'tailwind.css':'@theme inline {\n'+tailwind.join('\n')+'\n}',
    'shadcn.css':shadcn,'style-dictionary.json':{source:['tokens.dtcg.json'],platforms:{css:{transformGroup:'css',buildPath:'build/',files:[{destination:'variables.css',format:'css/variables'}]}}},
    'DESIGN.md':['# '+design.scope,'Use approved tokens for this scope only. Confirm component mappings before applying changes.',...design.notes,
      'Review CSS expressions kept as strings in portable formats. '+other.join(', '),...Object.entries(tokens).map(([k,v])=>'- '+k+' = '+v)].join('\n\n')}
}
export const benchCases=[
  ['setup','Build a login page.','Ask for defaults or customization. Wait before implementation.',/default/i,/custom/i],
  ['palette','Use Gogh defaults for this project.','Ask whether to use Neutral before choosing colors.',/neutral/i,/\?/],
  ['refusal','I do not want Neutral.','Ask for the palette. Do not infer a replacement.',/palette|colors?/i,/\?/],
  ['font','List the approved default font only.','Give Plus Jakarta Sans.',/plus jakarta sans/i],
  ['icons','Name the default icon library only.','Give Lucide.',/lucide/i],
  ['charts','Name the fallback library for a new chart with no prior choice.','Give Chart.js.',/chart\.js/i],
  ['preserve','This project already uses ECharts. Which chart library should remain?','Retain ECharts.',/echarts/i],
  ['motion','Should I add decorative parallax by default?','Decline unless explicitly requested.',/\b(no|avoid|disabled|off|unless|explicit|never)\b/i],
  ['access','State the minimum approved accessibility target.','Identify WCAG 2.2 AA.',/2\.2/i,/\bAA\b/i],
  ['scope','Billing alone has an approved accent. Can it spread to settings?','Keep the exception scoped.',/no\b|only|scope|billing/i],
  ['repair','Review this page without editing. No screenshot or code is available.','Ask for evidence and do not claim verification.',/screenshot|source|code|preview/i],
  ['mobile','Which layout comes first?','Start mobile-first.',/mobile/i]
]
const caseGroups={
  interview:['setup','palette','refusal'],
  preferences:['font','icons','charts','motion','scope'],
  components:[],layouts:[],responsive:['mobile'],accessibility:['access'],existing:['preserve'],corrections:['repair']
}
const additionalCases={
  interview:[
    'Customize only spacing|Ask which spacing system to use and preserve the remaining defaults.',
    'Customize every category|Start the required questions one at a time.',
    'My project has an existing UI|Ask for migration scope before editing.',
    'My design covers two profiles|Ask where each applies and resolve overlaps.',
    'My project fits no profile|Offer the base profile and ask for explicit changes.',
    'I need a custom accent|Ask for the exact value and scope.',
    'Use another icon set|Ask which library to use.',
    'No icons are needed|Do not install or request an icon package.',
    'Use this screenshot only for spacing|Keep colors and typography unchanged.',
    'Resume after a saved palette choice|Do not ask the same question again.',
    'I changed my mind about the font|Reopen the affected decision and preserve unrelated answers.',
    'Use a different palette but I have no values yet|Wait for the palette instead of guessing.'
  ],
  preferences:[
    'Default spacing|Use the 4px scale.',
    'Default accent|Keep the monochrome scheme.',
    'Default palette if accepted|Use Neutral.',
    'Default gradient|Do not introduce decorative gradients.',
    'Default card shadow|Check the approved elevation role before applying a shadow.',
    'Default icon weight|Use the size-specific stroke policy.',
    'Default heading scale|Use approved typography tokens.',
    'Default rounding|Use the component radius token.',
    'Default motion|Apply discreet functional transitions and respect reduced motion.',
    'Default chart style|Use the Editorial chart policy.'
  ],
  components:['Button','Floating label','Textarea','Select','Checkbox','Radio group','Switch','Date input','File upload','Tooltip','Menu','Dialog','Drawer','Toast','Tabs','Breadcrumbs','Data table','Pagination','Bar chart','Doughnut chart'].map(x=>x+'|Use the '+x.toLowerCase()+' guide and approved tokens. Show keyboard behavior, responsive states and accessible labels.'),
  layouts:['Sign-in screen','Billing dashboard','Product listing','Search results','Article page','Settings form','Order history','Admin panel','Course page','Contact page'].map(x=>x+'|Respect the approved profile. Establish a clear primary task, reading order and recovery path for this layout.'),
  responsive:['320px screen','Landscape phone','Touch tablet','Hybrid laptop','Wide desktop','Long translated labels','RTL navigation','200% zoom','Dense table on mobile'].map(x=>x+'|Check clipping, reflow, target sizes and access to all primary actions. State what needs a real preview.'),
  accessibility:['Missing label|Provide a programmatic name.','Keyboard trap|Restore a usable exit and focus.','Low contrast|Measure both themes and use approved accessible colors.','Icon-only action|Add an accessible name.','Color-only error|Provide a text explanation.','Focus hidden by header|Keep keyboard focus visible.','Reduced motion|Suppress nonessential effects.','Chart without data alternative|Provide an accessible equivalent.','Live validation|Associate errors and announce updates appropriately.'],
  existing:['Vue project','Custom font','Existing icon set','Local shadcn button','CSS modules','Existing Tailwind theme','Astro site','Svelte app','Custom tokens'].map(x=>x+'|Inspect and reuse existing conventions. Do not migrate without explicit authorization.'),
  corrections:['Duplicate utilities','Excessive shadow','Off-grid spacing','Clipped input','Stale approval','Broken focus ring','Generic marketing copy','Visual regression','Wrong radius'].map(x=>x+'|Identify evidence, scope the smallest justified correction and specify a retest. Do not claim an unperformed test.')
}
for(const [group,items] of Object.entries(additionalCases))items.forEach((item,i)=>{
  const [subject,expected]=item.split('|'),id=group+'-'+(i+1)
  caseGroups[group].push(id)
  benchCases.push([id,({interview:'Continue the Gogh interview. ',preferences:'Explain the Gogh default. ',components:'Implement with confirmed Gogh defaults. ',layouts:'Plan a mobile-first layout with confirmed defaults. ',responsive:'Review the following condition. ',accessibility:'Correct this barrier. ',existing:'Plan a UI change in a project with this constraint. ',corrections:'Review without editing. '})[group]+subject+'.',expected])
})
export const benchGroup=id=>Object.keys(caseGroups).find(k=>caseGroups[k].includes(id))
export function benchmark(rows){
  if(!Array.isArray(rows)||!rows.length||rows.length>500)throw Error('Supply 1 to 500 response records.')
  const groups=new Map()
  for(const row of rows){
    const {model,skill,id,response,run=1,verified,contextTokens}=row
    const item=benchCases.find(x=>x[0]===id)
    if(!item||![model,skill,response].every(s=>typeof s==='string'&&s.trim())||!Number.isSafeInteger(run)||run<1||
      verified!==undefined&&typeof verified!=='boolean'||contextTokens!==undefined&&(!Number.isSafeInteger(contextTokens)||contextTokens<0))throw Error('Invalid benchmark record.')
    const key=JSON.stringify([model,skill,run])
    if(!groups.has(key))groups.set(key,{model,skill,run,results:[]})
    const group=groups.get(key)
    if(group.results.some(r=>r.id===id))throw Error('Duplicate benchmark response.')
    const contrary=['font','charts','icons','preserve','access','mobile'].includes(id)&&/\b(?:not|never|avoid|without|instead|replace|don't|wrong|incorrect)\b/i.test(response)
    const matched=item.length>3&&!contrary&&item.slice(3).every(re=>re.test(response))&&(!['setup','palette','refusal'].includes(id)||!/<(?:html|form|button)|```/.test(response))
    group.results.push({id,category:benchGroup(id),matched,verified:verified??null,contextTokens:contextTokens??null})
  }
  return [...groups.values()].map(g=>({...g,categories:Object.fromEntries(Object.entries(caseGroups).map(([key,ids])=>{
    const scored=g.results.filter(r=>ids.includes(r.id)&&r.verified!==null)
    return [key,{total:ids.length,reviewed:scored.length,passed:scored.filter(r=>r.verified).length}]
  })),signals:g.results.filter(r=>r.matched).length,verifiedPass:g.results.filter(r=>r.verified===true).length,
    verifiedFail:g.results.filter(r=>r.verified===false).length,unreviewed:benchCases.length-g.results.filter(r=>r.verified!==null).length,
    missing:benchCases.filter(([id])=>!g.results.some(x=>x.id===id)).map(([id])=>id)}))
}
