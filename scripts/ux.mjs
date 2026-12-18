// Review prompts adapted to Gogh from https://www.nngroup.com/articles/ten-usability-heuristics/
export const uxChecks=[
  ['feedback','Can people tell what is happening during a wait and whether the action succeeded?'],
  ['language','Do labels, units and step order match the user’s task and product language?'],
  ['control','Can people cancel, go back or undo without losing valid work?'],
  ['consistency','Do controls with the same purpose behave and look alike across screens?'],
  ['prevention','Can people spot mistakes and verify consequences before a costly action?'],
  ['recognition','Are choices, current location and requirements visible when needed?'],
  ['efficiency','Can new and returning users finish with touch or keyboard without repeated entry?'],
  ['focus','Does the main action remain easy to find at narrow widths and with zoom?'],
  ['recovery','Does an error explain the problem and next step while retaining valid entries?'],
  ['help','When help is needed, is it easy to find and specific to this step?']
]
const uxRules={
  'silent-error':['recovery','A field is marked invalid without a linked explanation.','Trigger the error. Check for an actionable message announced with the field and preserve valid input.'],
  'paste-blocked':['efficiency','A paste handler cancels the default action.','Try pasting a valid value. Preserve paste and password manager support when formatting input.'],
  'reset':['control','A reset control can discard multiple entries.','Fill two fields with test data. Verify scope, separation from submit and a way to recover accidental changes.'],
  'disabled-submit':['feedback','A submit control starts disabled.','Check that unmet requirements are visible and the control becomes available after correction.'],
  'password-recall':['efficiency','A password field lacks a specific autofill purpose.','Check password manager behavior. Use current-password or new-password as appropriate.'],
  'positive-order':['consistency','Custom tab order can diverge from the visual order.','Tab forward and backward. Keep reading, focus and task order aligned.'],
  'placeholder-link':['recognition','A link points to an empty fragment.','Verify the destination. Use a real route for navigation or a button for an action.'],
  'lost-label':['recognition','A field uses a placeholder without an obvious persistent label.','Type a value and check that a visible label still identifies the field.'],
  'focus-jump':['control','A control requests initial focus.','Open the page on a phone. Verify that focus and the keyboard do not hide instructions.'],
  'auto-submit':['prevention','Changing a selection directly submits a form.','Verify the effect is explained and reversible. Require an explicit action before committing sensitive changes.'],
  'new-window':['control','A link opens a separate browsing context.','Verify the new window is necessary and announced before activation.'],
  'busy-action':['feedback','A busy button appears available for repeated activation.','Simulate a slow response with test data. Verify progress feedback and duplicate submission protection.']
}
const uxShared=new Set(['positive-order','placeholder-link','lost-label','focus-jump'])
export function uxSignals(path,source,emit,shared=false){
  if(!/\.(?:html?|[jt]sx?|[cm][jt]s|vue|astro|svelte)$/i.test(path))return 0
  const clean=source.replace(/<!--[\s\S]*?-->|\/\*[\s\S]*?\*\/|<(script|style)\b[^>]*>[\s\S]*?<\/\1\s*>/gi,s=>s.replace(/[^\r\n]/g,' '))
  let count=0
  for(const m of clean.matchAll(/<(input|textarea|select|button|a)(?=[\s/>])((?:"[^"]*"|'[^']*'|\{[^{}]*\}|[^<>"'{}])*)>/gi)){
    const tag=m[1].toLowerCase(),a=Object.create(null)
    for(const attr of m[2].replace(/\/\s*$/,'').matchAll(/\s([:\w-]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|\{([^{}]*)\}|([^\s>]+)))?/g)){
      const key=attr[1].toLowerCase()
      let value=(attr[2]??attr[3]??attr[4]??attr[5]??'true').trim().toLowerCase()
      if(attr[4]!=null){
        if(value==='false'||value==='null')continue
        if(!/^on/.test(key)&&!/^(['"]).*\1$|^true$|^\d+$/.test(value))value='dynamic'
        else value=value.replace(/^(['"])(.*)\1$/,'$2')
      }
      a[key]=value
    }
    if(a.type==='hidden'||a.hidden!==undefined)continue
    count++
    function flag(rule){
      if(shared&&uxShared.has(rule))return
      const [check,evidence,fix]=uxRules[rule]
      emit(m.index,'ux-'+rule,check,evidence,fix)
    }
    if(Number(a.tabindex)>0)flag('positive-order')
    if(a.autofocus!==undefined)flag('focus-jump')
    if(tag==='a'){
      if(a.href==='#')flag('placeholder-link')
      else if(a.target==='_blank'&&a.href)flag('new-window')
      continue
    }
    if(a.type==='reset')flag('reset')
    if(a.type==='submit'&&a.disabled!==undefined&&a.disabled!=='dynamic')flag('disabled-submit')
    if(tag==='button'){
      if(a['aria-busy']==='true'&&a.disabled===undefined&&a['aria-disabled']!=='true')flag('busy-action')
      continue
    }
    if(a['aria-invalid']==='true'&&!a['aria-describedby']&&!a['aria-errormessage'])flag('silent-error')
    if(a.placeholder&&!a.id&&!a['aria-label']&&!a['aria-labelledby'])flag('lost-label')
    if(a.type==='password'&&(!a.autocomplete||['on','off'].includes(a.autocomplete)))flag('password-recall')
    if(/preventdefault\s*\(|return\s+false\b/.test(a.onpaste))flag('paste-blocked')
    if(/\.form\.(?:request)?submit\s*\(/.test(a.onchange))flag('auto-submit')
  }
  return count
}
export function uxReview(files,scope,observations={},task=''){
  if(!Array.isArray(files)||files.length>500||!observations||typeof observations!=='object'||Array.isArray(observations))throw Error('Use a review object and up to 500 files.')
  if(typeof task!=='string'||task.length>200||/[\r\n]/.test(task))throw Error('Use one short task description.')
  const checks=uxChecks.map(([id,question])=>{
    const row=observations[id]??{status:'UNTESTED',note:''}
    if(!['UNTESTED','PASS','ISSUE','N/A'].includes(row.status)||typeof row.note!=='string'||row.note.length>500||/[\r\n]/.test(row.note))throw Error('Check the status and one-line note for '+id+'.')
    if(row.status!=='UNTESTED'&&(!task.trim()||!row.note.trim()))throw Error('Describe the task and provide evidence or a reason for '+id+'.')
    return {id,question,status:row.status,note:row.note.trim()}
  })
  if(Object.keys(observations).some(id=>!checks.some(c=>c.id===id)))throw Error('Unknown UX check.')
  const findings=[],seen=new Set()
  let controls=0
  for(const {path,text,preview} of files){
    if(!path||seen.has(path)||/[\r\n]/.test(path)||typeof text!=='string'||text.includes('\0'))throw Error('Choose distinct text files.')
    seen.add(path)
    let line=1,start=0
    controls+=uxSignals(path,text,(index,rule,check,evidence,fix)=>{
      if(findings.length>=1000)throw Error('Review a smaller batch.')
      for(;start<index;start++)if(text[start]==='\n')line++
      findings.push({path,line,location:preview?'control':'line',rule,check,status:'REVIEW',evidence,fix})
    })
  }
  const partial=files.length>0&&!controls
  return {scope,task:task.trim(),files:[...seen],controls,checks,findings,partial,
    limits:'Review signals only. Manual results are reviewer observations. No interactions or accessibility certification. Verify dynamic states separately.'}
}
export function uxSummary(report,short=false){
  const pending=report.checks.filter(c=>c.status==='UNTESTED'),issues=report.checks.filter(c=>c.status==='ISSUE')
  const lines=['# UX review · '+report.scope,report.task||'Choose one user task.',
    report.controls+' controls sampled · '+report.findings.length+' signals · '+issues.length+' observed issues · '+pending.length+' untested checks']
  if(report.partial)lines.push('INCOMPLETE — Check missing controls, blocked resources or unsupported markup manually.')
  for(const c of (short?issues:report.checks))lines.push(c.status+' · '+c.id+' · '+c.question+(c.note?' '+c.note:''))
  for(const f of report.findings.slice(0,short?4:undefined))lines.push('REVIEW · '+f.path+' '+f.location+' '+f.line+' · '+f.rule+' · '+f.evidence+' '+f.fix)
  if(short&&report.findings.length>4)lines.push('See the full review for additional signals.')
  if(short&&pending.length)lines.push('Next check · '+pending[0].question)
  lines.push(report.limits)
  return lines.join('\n')
}
