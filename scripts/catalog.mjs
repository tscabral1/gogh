// Built once for the modular CLI and the offline helper. Only trusted, fixed examples run.
import kit from './catalog-resources.mjs'
export const catalog=[]
function entry(group,id,title,guide,component,check,html,run,style='',extra=''){
  const js=run?run.toString().slice(run.toString().indexOf('{')+1,-1).trim():''
  catalog.push({group,id,title,guide,component,check,html,js,style,extra})
}
const actions=(id,title,variant,markup,run,check)=>entry('Actions',id,title,'controls','Button / '+variant,check,markup,run)
actions('primary','Primary button','default','<button class="primary" id="action">Start draft</button><p role="status" id="result"></p>',()=>{
  el('action').onclick=()=>{el('action').disabled=true;el('result').textContent='Draft started in this preview.'}
},'Use one main action. Check disabled and keyboard states.')
actions('secondary','Secondary button','outline','<button id="action">Show details</button><p id="details" hidden>Saved locally on this device.</p>',()=>{
  const b=el('action')
  b.setAttribute('aria-controls','details')
  b.setAttribute('aria-expanded','false')
  b.onclick=()=>{
    const open=el('details').hidden
    el('details').hidden=!open
    b.setAttribute('aria-expanded',String(open))
    b.textContent=open?'Hide details':'Show details'
  }
},'Use outline for a secondary action. Reserve the secondary variant for supporting actions.')
const confirmMarkup='<button id="open" class="danger">Delete draft</button><dialog id="panel" aria-labelledby="heading" aria-describedby="impact"><h2 id="heading">Delete this draft?</h2><p id="impact">This removes the sample draft from this preview.</p><form method="dialog" class="row"><button value="cancel">Cancel</button><button class="danger" value="delete">Delete draft</button></form></dialog><p id="result" role="status" tabindex="-1"></p>'
function confirmAction(){
  const panel=el('panel')
  el('open').onclick=()=>{panel.returnValue='';panel.showModal();panel.querySelector('button').focus()}
  panel.onclose=()=>{
    if(panel.returnValue!=='delete') return el('open').focus()
    el('open').hidden=true
    el('result').textContent='Sample draft deleted.'
    el('result').focus()
  }
}
actions('destructive','Destructive button','destructive',confirmMarkup,confirmAction,'Apply the approved confirmation level. Focus Cancel first. Never connect demo data to a real deletion.')
actions('icon-button','Icon-only button','ghost / Lucide Eye','<button id="view" class="icon" aria-label="Preview draft" aria-pressed="false">'+kit.eye+'</button><p hidden id="draft">Draft preview</p>',()=>{
  const b=el('view')
  b.onclick=()=>{el('draft').hidden=!el('draft').hidden;b.setAttribute('aria-pressed',String(!el('draft').hidden))}
},'Keep the action name stable. Use the approved icon library and verify the hit area.')

const selectStyle='.gogh-field select + label{position:absolute;inset-inline-start:9px;top:50%;transform:translateY(-50%);padding-inline:var(--space-1);background:var(--surface-input);color:var(--text-label);pointer-events:none}.gogh-field select:is(:focus,:valid)+label{top:0;font-size:.75rem}'
const email='<div class="gogh-field"><input id="email" type="email" autocomplete="email" placeholder=" "><label for="email">Email address</label></div>'
entry('Forms','input','Email input','controls','Input + Label','Keep the notched label visible after autofill, focus and blur.',email)
entry('Forms','textarea','Multiline field','controls','Textarea + Label','Keep the label at the top. Test long text and zoom.','<div class="gogh-field"><textarea id="notes" data-gogh-textarea="notes" rows="4" placeholder=" "></textarea><label for="notes">Notes</label></div>',()=>{
  const field=el('notes')
  if(CSS.supports('field-sizing','content'))return
  let floor=0, width=0
  function resize(){
    field.style.height='auto'
    field.style.height=Math.max(floor,field.scrollHeight+2)+'px'
  }
  field.oninput=resize
  field.onpointerup=()=>{if(innerWidth>=1024)floor=field.offsetHeight}
  new ResizeObserver(()=>{
    if(width===field.clientWidth)return
    width=field.clientWidth
    resize()
  }).observe(field)
  document.fonts.ready.then(resize)
})
entry('Forms','select','Select field','controls','Select + Label','Use the approved accessible shadcn/ui Select. Native markup is for this offline preview. Try a keyboard selection and confirm the label stays above the value.','<div class="gogh-field"><select id="day" required><option value="" disabled selected></option>'+['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'].map(day=>'<option>'+day+'</option>').join('')+'</select><label for="day">Delivery day</label></div>',null,selectStyle)
entry('Forms','floating-label','Notched floating label','controls','Input + Label','Inspect the border cutout with focus, a filled value and an empty value.','<div class="gogh-field"><input id="name" type="text" autocomplete="name" placeholder=" "><label for="name">Full name</label></div>')
entry('Selection','checkbox','Checkbox','controls','Checkbox + Label','Space toggles the checkbox. Keep the whole label clickable.','<label class="gogh-choice"><input type="checkbox" name="weekly">'+kit.check+'<span>Send a weekly summary</span></label>')
entry('Selection','radio','Radio group','controls','RadioGroup','Verify arrow keys select exactly one option.','<fieldset><legend>Report frequency</legend><div class="gogh-choices"><label class="gogh-choice"><input type="radio" name="period" value="week" checked><span>Weekly</span></label><label class="gogh-choice"><input type="radio" name="period" value="month"><span>Monthly</span></label></div></fieldset>')
entry('Selection','switch','Immediate switch','controls','Switch + Label','Change the setting immediately. Keep the accessible name stable.','<label class="gogh-switch"><span>Show archived reports</span><input type="checkbox" role="switch" id="toggle"></label><p id="archive" hidden>Annual report (archived)</p>',()=>{
  el('toggle').onchange=()=>{el('archive').hidden=!el('toggle').checked}
})

const navLinks='<a href="#overview" aria-current="page">Overview</a><a href="#orders">Orders</a><a href="#reports">Reports</a>'
const pageTitle='<h2 id="page" tabindex="-1">Overview</h2>'
function navigate(){
  const media=matchMedia(root.querySelector('.split')?'(min-width:1024px)':'(min-width:768px)')
  const drawer=el('drawer'), menu=el('menu'), nav=root.querySelector('nav')
  const links=[...nav.querySelectorAll('a')]
  function layout(){
    if(drawer.open)drawer.close()
    menu.hidden=media.matches
    el('side').hidden=!media.matches
    const host=media.matches?el('side'):drawer
    host.append(nav)
    menu.setAttribute('aria-controls',host.id)
  }
  function route(focus){
    const active=links.find(a=>a.getAttribute('href')===location.hash)||links[0]
    for(const a of links)a.removeAttribute('aria-current')
    active.setAttribute('aria-current','page')
    el('page').textContent=active.textContent
    if(focus)el('page').focus()
  }
  media.onchange=layout
  layout()
  route(false)
  window.addEventListener('hashchange',()=>route(true))
  menu.onclick=()=>{drawer.showModal();el('close').focus();menu.setAttribute('aria-expanded','true')}
  el('close').onclick=()=>drawer.close()
  drawer.onclose=()=>menu.setAttribute('aria-expanded','false')
  for(const a of links)a.onclick=e=>{
    if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return
    e.preventDefault()
    if(drawer.open)drawer.close()
    location.hash=a.getAttribute('href')
    route(true)
  }
}
const navMenu='<button id="menu" aria-controls="drawer" aria-expanded="false">Open menu</button>'
const navDialog='<dialog class="drawer" id="drawer" aria-label="Site menu"><button id="close">Close menu</button></dialog>'
entry('Navigation','navbar','Header navigation','navigation','NavigationMenu + Sheet','For institutional sites, verify a mobile drawer, horizontal header from 768px and Back navigation.',
  '<header>'+navMenu+'<div id="side"><nav aria-label="Main">'+navLinks+'</nav></div></header>'+pageTitle+navDialog,navigate,
  'header{display:flex;align-items:center;min-height:var(--gogh-mobile-nav-header)}.drawer nav{display:grid}@media(min-width:768px){header{min-height:var(--gogh-tablet-nav-header)}}@media(min-width:1024px){header{min-height:var(--gogh-desktop-nav-header)}}')
entry('Navigation','sidebar','Responsive sidebar','navigation','Sidebar + Sheet','For documentation, check the drawer below desktop and persistent sidebar at 1024px.',
  navMenu+'<div class="split"><aside id="side"><nav aria-label="Documentation">'+navLinks+'</nav></aside>'+pageTitle+'</div>'+navDialog,navigate,
  '.split{display:flex;gap:var(--space-6);flex-wrap:wrap}.split aside{width:var(--gogh-desktop-nav-sidebar);border-inline-end:1px solid var(--border-divider)}.split nav,.drawer nav{display:grid}')
entry('Navigation','tabs','Tabs','navigation','Tabs','Use immediate activation only for local content. Test arrow keys, Home, End and Tab.','<div role="tablist" aria-label="Account"><button role="tab" id="personal" aria-controls="profile" aria-selected="true">Profile</button><button role="tab" id="security" aria-controls="access" aria-selected="false" tabindex="-1">Security</button></div><div role="tabpanel" tabindex="0" id="profile" aria-labelledby="personal">Profile details</div><div role="tabpanel" tabindex="0" id="access" aria-labelledby="security" hidden>Sign-in preferences</div>',()=>{
  const tabs=[...root.querySelectorAll('[role=tab]')]
  function select(tab){
    for(const t of tabs){
      t.tabIndex=t===tab?0:-1
      t.setAttribute('aria-selected',String(t===tab))
      el(t.getAttribute('aria-controls')).hidden=t!==tab
    }
    tab.focus()
  }
  tabs.forEach((t,i)=>{
    t.onclick=()=>select(t)
    t.onkeydown=e=>{
      const d=getComputedStyle(t).direction==='rtl'?-1:1
      const n={ArrowLeft:i-d,ArrowRight:i+d,Home:0,End:tabs.length-1}[e.key]
      if(n!==undefined){e.preventDefault();select(tabs[(n+tabs.length)%tabs.length])}
    }
  })
},'[role=tablist]{display:flex;gap:var(--space-1);overflow:auto;padding:var(--space-1)}[role=tab]{border:none;border-bottom:2px solid transparent;border-radius:0}[aria-selected=true]{border-color:currentColor}[role=tabpanel]{padding-block:var(--space-4)}')
entry('Navigation','breadcrumbs','Breadcrumbs','navigation','Breadcrumb','Use at three or more levels. Point to real parent URLs. Show only the immediate parent on mobile.','<nav aria-label="Breadcrumb"><ol><li><a href="#home">Home</a></li><li>'+kit.chevron+'<a href="#reports">'+kit.arrow+'Reports</a></li><li aria-current="page">'+kit.chevron+'Monthly sales</li></ol></nav><h2 id="reports" tabindex="-1">Monthly sales</h2>',()=>{
  const links=[...root.querySelectorAll('a')]
  function route(){
    const link=links.find(a=>a.getAttribute('href')===location.hash)
    el('reports').textContent=link?link.textContent:'Monthly sales'
    root.querySelector('nav').hidden=Boolean(link)
    el('reports').focus()
  }
  window.addEventListener('hashchange',route)
  for(const a of links)a.onclick=e=>{e.preventDefault();location.hash=a.getAttribute('href')}
},'ol,li,li a{display:flex;align-items:center;flex-wrap:wrap;list-style:none;padding:0;gap:var(--space-2);font-size:.875rem}li:first-child,li:last-child,li>svg{display:none}li:last-child{font-weight:500}@media(min-width:768px){li:first-child,li:last-child,li>svg{display:flex}li a svg{display:none}}')
entry('Overlays','dialog','Confirmation dialog','confirmations','AlertDialog','Use the least disruptive suitable confirmation level. Test Escape and focus restoration.',confirmMarkup,confirmAction)
entry('Overlays','drawer','Details drawer','surfaces','Sheet','For record details, use a full mobile screen and a side drawer from tablet up.','<button id="open">View order</button><dialog class="drawer details" id="panel" aria-labelledby="heading"><h2 id="heading">Order 104</h2><p>Ready for pickup</p><button id="close">Close</button></dialog>',()=>{
  el('open').onclick=()=>{el('panel').showModal();el('close').focus()}
  el('close').onclick=()=>el('panel').close()
  el('panel').onclose=()=>el('open').focus()
},'@media(max-width:767px){dialog.details{width:100%;max-width:100%}}')
entry('Overlays','popover','Nonmodal popover','surfaces','Popover','Verify outside click, Escape, logical focus order and placement on a narrow screen.','<button id="open" popovertarget="info">Delivery details</button><section id="info" popover aria-label="Delivery details"><p>Collection is available on weekdays.</p><button popovertarget="info" popovertargetaction="hide">Close</button></section>',()=>{
  const info=el('info')
  function place(){
    const rect=el('open').getBoundingClientRect()
    info.style.left=Math.max(8,Math.min(innerWidth-info.offsetWidth-8,rect.left))+'px'
    info.style.top=Math.max(8,Math.min(innerHeight-info.offsetHeight-8,rect.bottom+8))+'px'
  }
  info.ontoggle=()=>{if(info.matches(':popover-open'))place()}
  window.addEventListener('resize',place)
  window.addEventListener('scroll',place)
},'[popover]{inset:auto;margin:0;max-width:min(calc(100% - 16px),var(--gogh-width-popover));background:var(--surface-dropdown);color:var(--text-body);border:1px solid var(--border-default);border-radius:var(--radius-lg);padding:var(--space-4);box-shadow:var(--shadow-md)}')
entry('Overlays','tooltip','Supplemental tooltip','surfaces','Tooltip','Keep essential information outside the tooltip. Test focus, hover, Escape and touch.','<button id="control" aria-describedby="tip" aria-pressed="false">Show totals</button><div role="tooltip" id="tip" hidden>Includes tax</div><p id="total" hidden>Total $84</p>',()=>{
  const b=el('control'), tip=el('tip')
  const timing=tooltipTiming(show=>tip.hidden=!show)
  b.onpointerenter=e=>{if(e.pointerType!=='touch')timing.enter()}
  b.onpointerleave=timing.exit
  b.onfocus=timing.focus
  b.onblur=timing.blur
  tip.onpointerenter=timing.enterTip
  tip.onpointerleave=timing.exitTip
  document.onkeydown=e=>{if(e.key==='Escape')timing.escape()}
  b.onclick=()=>{el('total').hidden=!el('total').hidden;b.setAttribute('aria-pressed',String(!el('total').hidden))}
},'[role=tooltip]{position:absolute;margin-top:4px;background:var(--primary);color:var(--primary-foreground);border-radius:var(--radius-sm);padding:var(--space-2);font-size:.875rem;max-width:var(--gogh-width-tooltip);box-shadow:var(--shadow-sm)}','tooltip')
entry('Feedback','toast','Success notification','notifications','Toast','Verify completion first. Pause the four-second timeout on hover, focus and hidden tabs.','<button id="add">Create draft</button><p id="count">No drafts</p><div id="notice" hidden><span id="message" role="status"></span><button id="dismiss">Dismiss</button></div>',()=>{
  const notice=el('notice')
  let drafts=0,timer,start,left
  function close(){
    clearTimeout(timer)
    if(notice.contains(document.activeElement))el('add').focus()
    notice.hidden=true
  }
  function pause(){if(timer){clearTimeout(timer);timer=null;left-=performance.now()-start}}
  function resume(){
    if(timer||notice.hidden||document.hidden||notice.matches(':hover,:focus-within'))return
    start=performance.now()
    timer=setTimeout(close,Math.max(0,left))
  }
  el('add').onclick=()=>{
    pause()
    el('count').textContent='Drafts in this preview: '+(++drafts)
    notice.hidden=false
    el('message').textContent='Draft '+drafts+' created.'
    left=4000
    resume()
  }
  notice.onmouseenter=notice.onfocusin=pause
  notice.onmouseleave=resume
  notice.onfocusout=()=>setTimeout(resume)
  document.onvisibilitychange=()=>document.hidden?pause():resume()
  el('dismiss').onclick=close
},'#notice{position:fixed;bottom:calc(16px + env(safe-area-inset-bottom));inset-inline:16px;margin:auto;max-width:360px;display:flex;gap:var(--space-2);justify-content:space-between;align-items:center;padding:var(--space-3);border:1px solid var(--border-default);border-radius:var(--radius-lg);background:var(--surface-card);box-shadow:var(--shadow-md)}@media(min-width:768px){#notice{margin-inline-end:0}}')
entry('Feedback','loading','Loading state','loading','Progress','Connect progress to actual completion events. Keep the live status outside the busy area.','<button id="start">Run sample import</button><p role="status" id="status"></p><div id="region"><progress aria-label="Import progress" id="progress" max="4" value="0" hidden></progress></div>',()=>{
  el('start').onclick=()=>{
    const progress=el('progress')
    progress.hidden=false
    progress.value=0
    el('start').disabled=true
    el('region').setAttribute('aria-busy','true')
    el('status').textContent='Importing sample rows…'
    const demo=setInterval(()=>{
      if(++progress.value===4){
        clearInterval(demo)
        el('region').setAttribute('aria-busy','false')
        el('status').textContent='Four sample rows imported.'
        el('start').disabled=false
        progress.hidden=true
      }
    },400)
  }
})
entry('Feedback','empty','First-use empty state','empty-states','Empty','Offer one relevant action. Distinguish first use from no search matches.','<section id="empty"><h2>No drafts yet</h2><p>Start a draft to save your work here.</p><button class="primary" id="new">Create draft</button></section><h2 id="title" tabindex="-1" hidden>Untitled draft</h2>',()=>{
  el('new').onclick=()=>{el('empty').hidden=true;el('title').hidden=false;el('title').focus()}
})
entry('Feedback','error','Inline validation','errors','FieldError + Input','Submit an invalid value, correct it and resubmit. Preserve the typed address.','<form id="form" novalidate>'+email.replace('autocomplete','required aria-describedby="problem" autocomplete')+'<p id="problem" role="alert"></p><button class="primary">Check address</button><p id="status" role="status"></p></form>',()=>{
  const input=el('email')
  function validate(){
    const valid=input.validity.valid
    input.setAttribute('aria-invalid',String(!valid))
    el('problem').textContent=valid?'':input.value?'Enter an address such as name@example.org.':'Enter an email address.'
    return valid
  }
  el('form').onsubmit=e=>{
    e.preventDefault()
    if(!validate())return input.focus()
    el('status').textContent='Address format accepted.'
  }
  input.oninput=()=>{el('status').textContent='';if(input.getAttribute('aria-invalid')==='true')validate()}
},'[role=alert]{color:var(--status-error-foreground)}[aria-invalid=true]{border-color:var(--status-error-foreground)}')

const tableStyle='table{width:100%;border-collapse:collapse;font-size:.875rem}th,td{text-align:start;padding:var(--space-3) var(--space-2);border-bottom:1px solid var(--border-divider)}th:last-child,td:last-child{text-align:end;font-variant-numeric:tabular-nums}caption{text-align:start;font-weight:500;padding-block:var(--space-2)}'
entry('Data','table','Sortable table','tables','Table','Click the Amount heading three times to restore the original order. Check aria-sort.','<table><caption>Sample payments</caption><thead><tr><th scope="col">Reference</th><th scope="col" id="amount" aria-sort="none"><button id="sort">Amount</button></th></tr></thead><tbody><tr><td>103</td><td>$40</td></tr><tr><td>104</td><td>$12</td></tr><tr><td>105</td><td>$78</td></tr></tbody></table>',()=>{
  const body=root.querySelector('tbody'), rows=[...body.rows]
  let direction=0
  el('sort').onclick=()=>{
    direction=(direction+1)%3
    const value=r=>Number(r.cells[1].textContent.slice(1))
    body.replaceChildren(...(direction?[...rows].sort((a,b)=>(value(a)-value(b))*(direction===1?1:-1)):rows))
    el('amount').setAttribute('aria-sort',['none','ascending','descending'][direction])
    el('sort').textContent=['Amount','Amount ↑','Amount ↓'][direction]
  }
},tableStyle)
entry('Data','pagination','Previous and next pages','tables','Pagination','Use the real total if known. Preserve sort and filters and reset to page one on criteria changes.','<div id="records"></div><nav aria-label="Report pages"><button id="prev">Previous</button><button id="next">Next</button></nav><p role="status" id="range"></p>',()=>{
  const records=Array.from({length:23},(_,i)=>'Report '+(i+1))
  let start=0
  function draw(){
    const page=records.slice(start,start+10)
    el('records').textContent=page.join(', ')
    el('range').textContent=(start+1)+'–'+(start+page.length)+' of '+records.length
    el('prev').disabled=!start
    el('next').disabled=start+page.length>=records.length
  }
  el('prev').onclick=()=>{start-=10;draw()}
  el('next').onclick=()=>{start+=10;draw()}
  draw()
})
entry('Data','filters','Filter records','tables','Input + Table','Filter the full set before sorting or paging. Clear criteria to restore all rows.','<label for="search">Filter by name</label><input id="search" type="search"><p role="status" id="count"></p><ul><li>Avery Chen</li><li>Sam Rivera</li><li>Robin Lee</li></ul><button id="clear">Clear filter</button>',()=>{
  const search=el('search')
  function filter(){
    const term=search.value.trim().toLocaleLowerCase()
    const rows=[...root.querySelectorAll('li')]
    for(const li of rows)li.hidden=!li.textContent.toLocaleLowerCase().includes(term)
    const count=rows.filter(li=>!li.hidden).length
    el('count').textContent=count?'Matches: '+count:'No matching records.'
  }
  search.oninput=filter
  el('clear').onclick=()=>{search.value='';filter();search.focus()}
  filter()
})

const avatarStyle='.person{display:flex;gap:var(--space-3);align-items:center}.avatar{display:grid;place-items:center;position:relative;width:40px;height:40px;flex:none;border-radius:var(--radius-full);background:var(--surface-secondary);font-size:var(--gogh-avatar-40-initials);font-weight:500}'
entry('Identity','avatar','Initials fallback','avatars','Avatar / AvatarFallback','Provide the name once. Use localized initials when an authorized photo is unavailable.','<div class="person"><span class="avatar" aria-hidden="true">AR</span><span>Alex Rivera</span></div>',null,avatarStyle)
entry('Identity','badge','Status badge','badges','Badge','Keep a concise text label. Do not make a passive badge focusable.','<span data-gogh-badge>Draft</span>')
entry('Identity','presence','Presence indicator','avatars','Avatar + status','Use only authorized presence data. Omit unknown status instead of inferring offline.','<div class="person"><span class="avatar" aria-hidden="true">AR<span class="presence"></span></span><span>Alex Rivera · Online</span></div>',null,avatarStyle+'.presence{position:absolute;bottom:0;right:0;width:var(--gogh-avatar-40-presence);aspect-ratio:1;border-radius:50%;border:2px solid var(--surface-page);background:var(--status-success-foreground)}')
for(const type of ['line','bar','doughnut']){
  const labels=type==='line'?['Jan','Feb','Mar','Apr']:['East','West','North','South']
  const values=type==='line'?[15,20,18,32]:[40,30,20,10]
  const title={line:'Monthly orders',bar:'Orders by region',doughnut:'Share of orders'}[type]
  const rows=labels.map((name,i)=>'<tr><th scope="row">'+name+'</th><td>'+values[i]+(type==='doughnut'?' ('+values[i]+'%)':'')+'</td></tr>').join('')
  entry('Charts',type,title,'charts','Chart.js / '+type,'Keep the existing chart library if established. Check the accessible table, summary, contrast and missing values.',
    '<h2 id="chart-title">'+title+'</h2><p id="chart-summary">'+(type==='line'?'April has the highest order count.':'East accounts for 40 of 100 orders.')+'</p><div id="plot"><canvas role="img" aria-labelledby="chart-title" aria-describedby="chart-summary" id="'+type+'"></canvas></div><table><caption>Sample orders</caption><thead><tr><th scope="col">'+(type==='line'?'Month':'Region')+'</th><th scope="col">Orders</th></tr></thead><tbody>'+rows+'</tbody></table>',()=>{
    const canvas=root.querySelector('canvas'),type=canvas.id
    const rows=[...root.querySelectorAll('tbody tr')]
    const labels=rows.map(row=>row.cells[0].textContent)
    const data=rows.map(row=>parseFloat(row.cells[1].textContent))
    const css=getComputedStyle(document.documentElement)
    const color=name=>css.getPropertyValue('--'+name).trim()
    const ink=color('text-body'),surface=color('surface-page')
    let config
    if(type==='doughnut'){
      const items=labels.map((label,i)=>{
        const tone=color('chart-editorial-'+(i+1))
        return {label,value:data[i],color:tone,hoverColor:tone}
      })
      const result=chartDoughnut(items,{width:innerWidth,surface})
      if(result.state!=='ready')return
      config=result.config
      for(const [i,row] of rows.entries()){
        const sample=document.createElement('span')
        sample.setAttribute('aria-hidden','true')
        sample.style.cssText='display:inline-block;width:.75rem;height:.75rem;margin-inline-end:.5rem'
        sample.style.backgroundColor=result.rows[i].color
        row.cells[0].prepend(sample)
      }
      el('plot').style.width=result.layout.diameter+'px'
      el('plot').style.height=result.layout.diameter+'px'
    }else{
      const spec=type==='bar'?chartBar(innerWidth,labels.length):chartLine()
      config={type,data:{labels,datasets:[{label:'Orders',data,borderColor:ink,backgroundColor:ink,...spec.dataset}]},options:spec.options}
      config.options.plugins={legend:{display:false},colors:{enabled:false}}
      config.options.scales??={}
      for(const axis of ['x','y']){
        const scale=config.options.scales[axis]??={}
        scale.ticks={...scale.ticks,color:ink,precision:0}
        scale.grid={display:axis==='y',color:color('border-divider')}
      }
    }
    Chart.defaults.font.family=css.getPropertyValue('--gogh-family')
    config.options.maintainAspectRatio=false
    config.options.responsive=true
    new Chart(canvas,config)
  },tableStyle+'#plot{position:relative;width:100%;height:240px;max-width:100%;margin-inline:auto}',type)
}

function findExample(id){
  const item=catalog.find(x=>x.id===id)
  if(!item)throw Error('Unknown example. Run catalog to list the available IDs.')
  return item
}
export function excerpt(id){
  const c=findExample(id)
  return [c.title+' — '+c.component,'Guide: '+c.guide+'. Use approved project components and tokens. Replace sample content. Keep the saved stack and scope.',
    c.check,c.extra==='tooltip'?'Use tooltipTiming from the tooltip helper.':c.group==='Charts'?'Use Chart.js and the matching chartLine, chartBar or chartDoughnut helper. Load the approved theme and Editorial tokens.':'',
    'HTML\n<div id="example">'+c.html+'</div>',c.style&&'CSS\n'+c.style,c.js&&'JavaScript\n(()=>{\nconst root=document.getElementById("example"), el=id=>root.querySelector("#"+id)\n'+c.js+'\n})()'].filter(Boolean).join('\n\n')
}
export function examplePage(id,theme='system'){
  const item=findExample(id)
  if(!['light','dark','system'].includes(theme))throw Error('Choose light, dark or system.')
  const chart=item.group==='Charts'
  const libraries=chart?'<script>'+kit.chart+'\n</script>':''
  const script='const root=document.getElementById(\'example\'),el=id=>root.querySelector(\'#\'+id)\n'+(kit.helpers[item.extra]||'')+'\n;(()=>{'+item.js+'\n})()'
  const license=[kit.fontLicense,kit.iconLicense,chart?kit.chartLicense:''].join('\n').replaceAll('--','- -')
  return '<!doctype html><html lang="en-US"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+item.title+' | Gogh</title>'+
    '<script>const mode="'+theme+'";document.documentElement.dataset.theme=mode==="system"?(matchMedia("(prefers-color-scheme:dark)").matches?"dark":"light"):mode</script>'+
    '<style>'+kit.css+item.style+'</style><main id="example">'+item.html+'</main>'+libraries+'<script>'+script+'</script><!--'+license+'--></html>'
}

