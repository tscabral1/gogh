import {join} from 'node:path'
import {examplePage,catalog} from './catalog.mjs'
import {studioCSS} from './studio.mjs'
const templates={
  button:['<button type="button" class="primary">Save changes</button>',"root.querySelector('button').onclick=()=>root.dispatchEvent(new CustomEvent('save-request',{bubbles:true}))"],
  'login-form':['<form method="post"><h2>Sign in</h2><p><label>Email<input type="email" autocomplete="username" required></label></p><p><label>Password<input type="password" autocomplete="current-password" required></label></p><button class="primary">Sign in</button><p role="status"></p></form>',"root.querySelector('form').onsubmit=e=>{e.preventDefault();root.querySelector('[role=status]').textContent='Connect your sign-in service before use.'}"],
  'data-table':['<label>Find a project<input type="search"></label><table><caption>Projects</caption><thead><tr><th scope="col">Name</th><th scope="col">Status</th></tr></thead><tbody><tr><th scope="row">Library</th><td>Draft</td></tr><tr><th scope="row">Archive</th><td>Published</td></tr></tbody></table><p role="status"></p>',"root.querySelector('input').oninput=e=>{const rows=[...root.querySelectorAll('tbody tr')];for(const row of rows)row.hidden=!row.textContent.toLowerCase().includes(e.target.value.toLowerCase());root.querySelector('[role=status]').textContent=rows.filter(r=>!r.hidden).length+' results'}"],
  dashboard:['<h2>Projects</h2><dl><dt>Drafts</dt><dd>1</dd><dt>Published</dt><dd>1</dd></dl><details><summary>Recent activity</summary><p>Archive was published.</p></details>',''],
  navigation:['<nav aria-label="Project"><a href="#overview">Overview</a><a href="#activity">Activity</a></nav><section id="overview"><h2>Overview</h2></section><section id="activity"><h2>Activity</h2></section>',"root.querySelector('nav').onclick=e=>{if(e.target.matches('a')){root.querySelectorAll('a').forEach(a=>a.removeAttribute('aria-current'));e.target.setAttribute('aria-current','location')}}"]
}
export function create({args,option,check,design,folder,save,print}){
  const target=option('--target','html')
  const chart=option('--type')
  check(1)
  const id=args[0],name='Gogh'+id.split('-').map(x=>x[0]?.toUpperCase()+x.slice(1)).join('')
  if(!Object.hasOwn(templates,id)&&id!=='chart'||chart&&id!=='chart')throw Error('Choose button, login-form, data-table, dashboard, navigation or chart.')
  if(!['html','react','next','vue','svelte','astro','tailwind','shadcn'].includes(target))throw Error('Unsupported target.')
  if(design.existing||design.notes.length||design.answers.mode!=='defaults'||!design.enabled||!design.ready||design.answers.palette!=='yes'||design.answers.accent!=='no')throw Error('Review existing components or custom choices first. Use the scoped export and adapt manually.')
  if(id==='chart'&&(design.charts!=='Chart.js'||!['line','bar','doughnut'].includes(chart)))throw Error('Confirm Chart.js and specify --type line, bar or doughnut.')
  const dir=folder(),write=(file,data)=>save(join(dir,file),data)
  const base=id==='chart'?chart:id==='data-table'?'table':'primary'
  const page=examplePage(base).replace('</style>',()=>studioCSS(design)+'</style>')
  const [markup,action]=templates[id]||['','']
  const html=id==='chart'?page:page.replace(/<main id="example">[\s\S]*?<\/main>[\s\S]*?<\/script>/,()=>'<main id="example">'+markup+'</main><script>const root=document.getElementById("example");'+action+'</script>')
  write('index.html',html)
  if(target!=='html'){
    const frame='<iframe title="'+id+'" sandbox="allow-scripts" style="width:100%;height:32rem;border:0" src="./index.html"></iframe>'
    const content=id==='chart'?frame:markup
    if(id!=='chart'){
      const css=html.split('<style>')[1].split('</style>')[0]
      write('component.css',css.replace(/(^|\n)body\s*\{/g,'$1.gogh-root {').replace(/(^|\n)main\s*\{/g,'$1.gogh-root {')+'\n/* '+html.split('<!--').at(-1).replace('--></html>','').replaceAll('*/','* /')+' */')
    }
    const mount='export function mount(root){\n  root.innerHTML='+JSON.stringify(content)+'\n  '+action+'\n  return ()=>root.replaceChildren()\n}\n'
    write('mount.mjs',mount)
    write('mount.d.mts','export function mount(root:HTMLElement):()=>void\n')
    const css=id==='chart'?'':"import './component.css'\n"
    const imports=css+"import {mount} from './mount.mjs'\n"
    const cls='gogh-root'+(target==='tailwind'?' w-full min-w-0':'')
    if(target==='vue')write(name+'.vue','<script setup>\n'+imports+"import {onMounted,ref} from 'vue'\nconst host=ref(null)\nonMounted(()=>{mount(host.value)})\n</script>\n<template><div ref=\"host\" class=\"gogh-root\"></div></template>\n")
    else if(target==='svelte')write(name+'.svelte','<script>\n'+imports+'</script>\n<div use:mount class="gogh-root"></div>\n')
    else if(target==='astro')write(name+'.astro','---\n'+css+'---\n<gogh-'+id+' class="gogh-root"></gogh-'+id+'>\n<script>\n'+imports+'customElements.define("gogh-'+id+'",class extends HTMLElement{connectedCallback(){mount(this)}})\n</script>\n')
    else if(target==='shadcn'&&id==='button')write(name+'.tsx',"'use client'\nimport {Button} from '@/components/ui/button'\nexport default function "+name+"({onClick}:{onClick:()=>void}){return <Button type=\"button\" onClick={onClick}>Save changes</Button>}\n")
    else write(name+'.tsx',"'use client'\n"+imports+"import {useEffect,useRef} from 'react'\nexport default function "+name+"(){\n  const host=useRef<HTMLDivElement>(null)\n  useEffect(()=>mount(host.current!),[])\n  return <div className=\""+cls+"\" ref={host}/>\n}\n")
  }
  print({id,target,dir,reference:catalog.find(c=>c.id===base).guide,notes:['Standalone sample with synthetic content. Replace data and wire actions before shipping.','Merge only the relevant styles into the project. Review theme selectors and IDs. Chart hosts need the preview at ./index.html. Only the shadcn button imports the project primitive.']})
}

