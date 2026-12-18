import {readFileSync,writeFileSync} from 'node:fs'
const read=(p,f='utf8')=>readFileSync(new URL('../dist/.gogh/'+p,import.meta.url),f)
const css=read('assets/fonts/normal.css').replace(/url\("\.\/(.+?\.woff2)"\)/g,(_,f)=>'url("data:font/woff2;base64,'+read('assets/fonts/'+f,'base64')+'")')+
 ['neutral','surface-colors','text-colors','controls','borders','radius','motion','floating-label'].map(n=>read('references/'+n+'.css')).join('\n')
writeFileSync(new URL('Gogh-Labels.html',import.meta.url),`<!doctype html>
<html lang="en-US" data-theme="light"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Gogh · Floating labels</title>
<style>${css}
*{box-sizing:border-box}body{margin:0;padding:24px 16px;background:var(--surface-page);color:var(--text-body);font:500 16px/1.5 "Plus Jakarta Sans",sans-serif}
main{max-width:520px;margin:5vh auto}header{display:flex;align-items:center;justify-content:space-between}strong{font-size:22px;letter-spacing:-1px}h1{font-size:clamp(24px,5vw,32px);letter-spacing:-.04em;margin:32px 0 8px}p,small{color:var(--text-secondary);font-size:14px}p{margin:0 0 24px}
section{padding:28px 16px;background:var(--surface-card);border:1px solid var(--border-default);border-radius:12px;display:grid;gap:28px}
input,button,select{font:inherit;color:inherit;background:var(--surface-input);border:1px solid var(--border-field);border-radius:var(--radius-md,8px);min-height:48px;padding:8px 12px}input{display:block;width:100%;padding-block:10px 6px}button,select{cursor:pointer;font-size:14px}
.options{display:flex;gap:16px;flex-wrap:wrap;margin-block:24px}.options label{display:grid;gap:6px;font-size:14px;flex:1}footer{display:flex;flex-wrap:wrap;gap:12px}pre{white-space:pre-wrap;overflow-wrap:anywhere}summary{cursor:pointer}details{margin-top:36px}
</style><main><header><strong>Gogh</strong><button id="theme">Dark theme</button></header>
<h1>Floating labels</h1><p>Select a field, type and click outside. Delete the text to see the border close.</p>
<section><div class="gogh-field"><input id="mail" type="email" autocomplete="off" placeholder="name@example.com"><label for="mail">Email address</label></div>
<div class="gogh-field"><input id="name" type="text" autocomplete="off" placeholder=" " value="Marina Costa"><label for="name">Full name</label></div>
<footer><button id="clear">Clear fields</button><button id="fill">Fill example</button></footer></section>
<div class="options"><label>Floating label<select id="size"><option value=".75rem">12 px</option><option value=".8125rem">13 px</option><option value=".875rem">14 px</option></select></label><label>Transition<select id="speed"><option>100ms</option><option selected>150ms</option><option>200ms</option></select></label></div>
<small>Local preview · The resting label is 16px with a 4px notch on each side. The approved floating label uses 12px and a 150ms transition. Changes affect only this preview.</small><details><summary>Font license</summary><pre></pre></details></main>
<script>
const $=id=>document.getElementById(id)
$('theme').onclick=e=>{const h=document.documentElement;const dark=h.dataset.theme==='light';h.dataset.theme=dark?'dark':'light';e.target.textContent=dark?'Light theme':'Dark theme'}
for(const k of ['size','speed'])$(k).onchange=()=>document.querySelectorAll('.gogh-field').forEach(el=>el.style.setProperty(k==='size'?'--label-size':'--label-duration',$(k).value))
$('clear').onclick=()=>{$('mail').value='';$('name').value=''}
$('fill').onclick=()=>{$('mail').value='marina@example.com';$('name').value='Marina Costa'}
document.querySelector('pre').textContent=${JSON.stringify(read('assets/fonts/LICENSE'))}
</script></html>`)
