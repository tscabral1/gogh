// Non-executing declaration tree. Keep locations relative to the original input.
export function normalizePaint(value,depth=0){
  if(depth>6||!value||value.length>2048)return null
  if(value.trim().toLowerCase()==='transparent')return '#00000000'
  const names={black:'000000',white:'ffffff',blue:'0000ff',green:'008000',red:'ff0000',lime:'00ff00',aqua:'00ffff',cyan:'00ffff',magenta:'ff00ff',fuchsia:'ff00ff',yellow:'ffff00',purple:'800080',pink:'ffc0cb',orange:'ffa500',gray:'808080',grey:'808080',navy:'000080',rebeccapurple:'663399',teal:'008080',maroon:'800000',silver:'c0c0c0',olive:'808000'}
  const v=value.trim().toLowerCase()
  if(Object.hasOwn(names,v))return '#'+names[v]
  if(/^#(?:[\da-f]{3,4}|[\da-f]{6}|[\da-f]{8})$/.test(v)){
    const s=v.length<=5?'#'+[...v.slice(1)].map(c=>c+c).join(''):v
    return s.length===9&&s.endsWith('ff')?s.slice(0,7):s
  }
  const pack=arr=>arr.every(Number.isFinite)?'#'+arr.map(n=>Math.min(255,Math.max(0,Math.round(n))).toString(16).padStart(2,'0')).join(''):null
  const mix=v.match(/^color-mix\(\s*in srgb\s*,\s*([^,]+?)\s*,\s*([^,]+?)\s*\)$/)
  if(mix){
    const pairs=mix.slice(1).map(x=>x.match(/^(.+?)(?:\s+([\d.]+)%)?$/))
    const [a,b]=pairs.map(p=>normalizePaint(p[1],depth+1))
    const x=Number(pairs[0][2]??(100-Number(pairs[1][2]??50))),y=Number(pairs[1][2]??(100-x))
    if(a?.length===7&&b?.length===7&&x+y===100)return pack([1,3,5].map(i=>(parseInt(a.slice(i,i+2),16)*x+parseInt(b.slice(i,i+2),16)*y)/100))
    return null
  }
  const srgb=v.match(/^color\(srgb\s+([^()]*)\)$/)
  if(srgb){
    const q=srgb[1].trim().split(/[\s/]+/).map(x=>Number(x.replace('%',''))/(x.endsWith('%')?100:1))
    if(q.length===4&&q[3]===1)q.pop()
    return q.length===3||q.length===4?pack(q.map(x=>x*255)):null
  }
  const m=v.match(/^(rgba?|hsla?|hwb|oklab|oklch)\(([^()]*)\)$/)
  if(!m)return null
  const parts=m[2].trim().split(/[\s,/]+/)
  if(parts.length<3||parts.length>4)return null
  const pct=(p,k)=>p.endsWith('%')?Number(p.slice(0,-1))*k/100:Number(p)
  const deg=p=>p.endsWith('turn')?Number(p.slice(0,-4))*360:p.endsWith('rad')?Number(p.slice(0,-3))*180/Math.PI:Number(p.replace(/deg$/,''))
  const [a,b,c,d='1']=parts
  let rgb
  if(m[1].startsWith('rgb'))rgb=[a,b,c].map(p=>pct(p,255))
  else if(m[1].startsWith('ok')){
    const l=pct(a,1),ch=pct(b,.4),h=deg(c)*Math.PI/180
    const x=m[1]==='oklab'?ch:ch*Math.cos(h),y=m[1]==='oklab'?pct(c,.4):ch*Math.sin(h)
    const u=(l+.39633778*x+.21580376*y)**3,w=(l-.10556135*x-.06385417*y)**3,z=(l-.08948418*x-1.29148555*y)**3
    rgb=[4.076742*u-3.307712*w+.23097*z,-1.268438*u+2.609757*w-.341319*z,-.004196*u-.703419*w+1.707615*z].map(k=>255*(k<=.0031308?k*12.92:1.055*k**(1/2.4)-.055))
  }else{
    const h=((deg(a)%360)+360)%360,s=pct(b,1),l=pct(c,1)
    rgb=[0,8,4].map(n=>{
      const shape=Math.max(-1,Math.min((n+h/30)%12-3,9-(n+h/30)%12,1))
      return 255*(m[1]==='hwb'?(s+l>=1?s/(s+l):s+(1-s-l)*(.5-.5*shape)):l-s*Math.min(l,1-l)*shape)
    })
  }
  const alpha=pct(d,1)
  return pack(alpha===1?rgb:[...rgb,alpha*255])
}
export function styleTree(text){
  const root={kind:'root',children:[]},stack=[root]
  let start=0,quote='',paren=0,count=0
  function append(node){
    if(++count>40000)throw Error('Split complex source into smaller files.')
    stack.at(-1).children.push(node)
  }
  function declaration(end){
    const raw=text.slice(start,end),m=raw.match(/^\s*['"]?([$\w-]+)['"]?\s*:\s*([\s\S]+)$/)
    if(!m)return
    const value=m[2].trim().replace(/\s*!important$/i,'')
    append({kind:'declaration',key:m[1].replace(/[A-Z]/g,c=>'-'+c.toLowerCase()),value,index:start+raw.length-m[2].length})
  }
  for(let i=0;i<text.length;i++){
    const c=text[i]
    if(quote){if(c==='\\')i++;else if(c===quote)quote='';continue}
    if(c==='"'||c==="'"||c==='`'){quote=c;continue}
    if(c==='('||c==='['){paren++;continue}
    if(c===')'||c===']'){paren=Math.max(0,paren-1);continue}
    if(paren)continue
    if(c==='{'){
      const node={kind:'block',selector:text.slice(start,i).trim(),index:i,children:[]}
      if(stack.length>128)throw Error('Review deeply nested styles separately.')
      append(node);stack.push(node)
    }else if(c==='}'||c===';'||c===','&&/^\s*['"]?[\w-]+['"]?\s*:/.test(text.slice(i+1,i+120))){
      declaration(i)
      if(c==='}'&&stack.length>1)stack.pop()
    }else continue
    start=i+1
  }
  declaration(text.length)
  return root
}
export function structuralAudit(code,path,design,variables,add){
  const stats={path,checked:0,unresolved:[],components:[],utilities:0}
  const allowed=new Set((design.colors||[]).map(x=>normalizePaint(x)))
  const unresolved=new Set()
  const missing=(index,property)=>{
    if(unresolved.has(index))return
    unresolved.add(index)
    if(stats.unresolved.length<100)stats.unresolved.push({index,property})
  }
  const palette=(index,value)=>{
    const color=normalizePaint(value)
    if(!color||color.length>7){missing(index,'computed paint');return}
    if(allowed.size&&!allowed.has(color))add(index,'palette',2,'Verify '+color+' against the approved palette, accent and semantic roles.')
  }
  function resolve(value){
    for(let i=0;i<12&&value.length<4096;i++){
      const next=value.replace(/var\(\s*--([\w-]+)\s*(?:,\s*([^()]*))?\)/g,(full,name,alt)=>variables.has(name)?variables.get(name)??full:design.tokens[name]??alt??full)
      if(next===value)break
      value=next
    }
    return value
  }
  function visit(node,offset,js){
    if(node.children){for(const n of node.children)visit(n,offset,js);return}
    const {key,value}=node,index=node.index+offset
    if(!/^(?:background(?:-color)?|color|fill|stroke|border(?:-color|-radius)?|font-size|box-shadow|text-shadow|filter|backdrop-filter|transform|opacity|transition-duration|animation-duration|gap|padding|margin|font-weight|letter-spacing|line-height|width|height)$/.test(key))return
    stats.checked++
    const literal=value.replace(/^(['"`])([\s\S]*)\1$/,'$2'),v=resolve(literal)
    if(v.length>4096||/var\(|\$\{|(?:calc|clamp|min|max)\(|\d(?:%|[sdl]?v[hw]|em|cq[whib])/.test(v)&&!normalizePaint(v))missing(index,key)
    if(/^(?:color|background(?:-color)?|fill|stroke|border-color)$/.test(key)&&!/^(?:transparent|inherit|initial|currentcolor|none|unset|url\(|.*gradient\()/i.test(v)){
      if(js||!/^#(?:[\da-f]{3}|[\da-f]{6})$/i.test(v)||literal.includes(','))palette(index,v)
    }
    if(key==='border'){
      const color=v.match(/(?:#[a-f\d]{3,8}|(?:rgb|hsl|okl|hwb)\w*\([^()]+\)|[a-z]+)$/i)
      if(color&&normalizePaint(color[0]))palette(index,color[0])
    }
    if(/shadow$/.test(key)&&!['none','inherit','initial','unset'].includes(v)&&!Object.values(design.tokens).includes(v)){
      const dims=Array.from(v.matchAll(/(-?[\d.]+)(px|rem)\b/g),m=>Math.abs(+m[1])*(m[2]==='rem'?16:1))
      if(dims.some(x=>x>32)||/,\s*(?:inset\s+)?-?[\d.]+px/.test(v))add(index,'elevation',2,'Compare shadow layers, offsets, opacity and blur with the approved elevation role.')
      else missing(index,key)
    }
    if(key==='font-size'&&/^[\d.]+(?:px|rem)?$/.test(v)&&parseFloat(v)*(v.endsWith('rem')?16:1)<12&&(js||!v.endsWith('px')))add(index,'small-text',2,'Check the computed size at 200% zoom.',true)
    if(/^(?:backdrop-filter|filter|transform)$/.test(key)&&v!=='none')missing(index,key)
    if(/^(?:width|height|font-weight|line-height|letter-spacing|opacity)$/.test(key))missing(index,key)
    if(js&&/^[A-Za-z_$][\w$.]*$/.test(value))missing(index,key)
    if(key.endsWith('-duration')&&/^[\d.]+m?s$/.test(v)&&parseFloat(v)*(v.endsWith('ms')?1:1000)>500)add(index,'long-motion',2,'Verify the approved duration and reduced motion behavior.')
    if(js&&design.enabled&&['padding','margin','gap','border-radius'].includes(key)&&/^[\d.]+(?:px|rem)?$/.test(v)){
      const scale=key==='border-radius'?design.radii:design.spacing
      if(scale.length&&!scale.includes(parseFloat(v)*(v.endsWith('rem')?16:1)))add(index,key==='border-radius'?'radius':'spacing',2,'Compare this component style with the approved scale.')
    }
  }
  const scan=(s,offset,js=false)=>visit(styleTree(s),offset,js)
  if(/\.(?:css|scss|less)$/i.test(path))scan(code,0)
  else{
    for(const m of code.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style\s*>|\bstyle\s*=\s*(["'])(.*?)\2|(?:styled\.\w+|css)\s*`([^`]*)`/gi)){
      const value=m[1]??m[3]??m[4]
      scan(value,m.index+m[0].indexOf(value))
    }
    for(const m of code.matchAll(/(?:\bstyle\s*=\s*\{\s*|(?:const|let)\s+\w+\s*=\s*|:style\s*=\s*["'])\{([^{}]{1,8192})\}/g))scan(m[1],m.index+m[0].indexOf(m[1]),true)
    for(const m of code.matchAll(/(?:class(?:Name)?\s*=\s*\{?\s*|(?:clsx|cn|cva|twMerge)\s*\(\s*)(["'`])([\s\S]{1,4096}?)\1/g)){
      const seen=new Map()
      for(const part of m[2].matchAll(/\S+/g)){
        const token=part[0],index=m.index+m[0].indexOf(m[2])+part.index
        const cls=token.replace(/^(?:[\w-]+:)+/,'').replace(/^!/,'')
        if(token.includes('$'+'{'))missing(index,'dynamic class')
        const utility=cls.match(/^(p[xytrblse]?|m[xytrblse]?|gap(?:-[xy])?|rounded(?:-[trbl])?|opacity|duration|leading|tracking|shadow|w|h)-(.+)/)
        if(utility){
          const group=token.slice(0,token.length-cls.length)+utility[1]
          if(seen.has(group)&&seen.get(group)!==cls)add(index,'utility-conflict',2,'Resolve competing utilities for the same variant and property.')
          seen.set(group,cls)
          stats.utilities++
          stats.checked++
          if(!/^\[[\d.]+(?:px|rem)\]$/.test(utility[2]))missing(index,'theme utility')
        }
        const c=cls.match(/^(bg|text|border|ring|fill|stroke)-(.+)/)
        if(!c)continue
        const [,kind,value]=c
        if(!/^(?:(?:slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-\d+|black|white|\[(?:rgb|hsl|okl|hwb|#))/.test(value))continue
        stats.utilities++;stats.checked++
        const group=token.slice(0,token.length-cls.length)+kind
        if(seen.has(group)&&seen.get(group)!==cls)add(index,'utility-conflict',2,'Resolve competing utilities for the same variant and property.')
        seen.set(group,cls)
        if(value.startsWith('[')){
          const inner=value.slice(1,-1).replaceAll('_',' ')
          if(!/^#(?:[\da-f]{3}|[\da-f]{6})$/i.test(inner))palette(index,inner)
        }else if(design.enabled&&!/^neutral-\d+$/.test(value)&&allowed.size)add(index,'utility-color',2,'Resolve this utility in the project theme and verify its approved color role.')
      }
    }
    // Treat conditional branches separately. Do not merge mutually exclusive variants.
    for(const call of code.matchAll(/\b(cn|clsx|twMerge|cva)\s*\(([^;]{1,4096}?)\)(?=\s*[,;}\n)]|$)/g)){
      const segments=[...call[2].matchAll(/(["'\x60])([^"'\x60]+)\1/g)]
      for(const m of segments.slice(/^\s*["'\x60]/.test(call[2])?1:0)){
        const index=call.index+call[0].indexOf(call[2])+m.index
        if(/\b(?:bg|text|border|fill|stroke|ring)-(?:blue|red|orange|yellow|green|indigo|violet|purple|slate|gray|zinc|stone|amber|rose|sky|lime|teal|emerald|cyan|fuchsia|pink)-\d+/.test(m[2])){
          stats.utilities++;stats.checked++
          if(design.enabled&&allowed.size)add(index,'utility-color',2,'Resolve the conditional utility against the approved project theme.')
        }
        if(m[2].includes('$'+'{'))missing(index,'dynamic variant')
      }
    }
    for(const match of code.matchAll(/(?:function\s+|const\s+|class\s+)([A-Z][\w$]*)\b/g))stats.components.push(match[1])
  }
  stats.unknown=unresolved.size
  return stats
}

