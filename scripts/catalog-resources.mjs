// Build-only adapter. Keep vendor code and preview styles out of chat excerpts.
import {readFileSync} from 'node:fs'
import eye from '../assets/catalog/eye.mjs'
import check from '../assets/catalog/check.mjs'
import arrow from '../assets/catalog/arrow-left.mjs'
import chevron from '../assets/catalog/chevron-right.mjs'
const read=(path,encoding='utf8')=>readFileSync(new URL('../'+path,import.meta.url),encoding)
function icon(paths,size,mark=''){
  const inner=paths.map(([tag,attrs])=>'<'+tag+' '+Object.entries(attrs).map(([k,v])=>k+'="'+v+'"').join(' ')+'/>').join('')
  return '<svg '+mark+' aria-hidden="true" focusable="false" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+inner+'</svg>'
}
const files='neutral spacing typography density primary surface-colors text-colors borders semantic-colors radius shadows motion controls navigation surfaces choices switch floating-label avatars badges chart-editorial'.split(' ')
export default {
  eye:icon(eye,20),check:icon(check,14,'data-check'),arrow:icon(arrow,16),chevron:icon(chevron,16),
  get css(){
    const font=read('assets/fonts/plus-jakarta-sans-latin-wght-normal.woff2','base64')
    return '@font-face{font-family:"Plus Jakarta Sans";src:url(data:font/woff2;base64,'+font+') format("woff2");font-weight:200 800;font-display:swap}\n'+
      files.map(name=>read('dist/.gogh/references/'+name+'.css')).join('\n')+'\n'+read('scripts/catalog.css')
  },
  helpers:Object.fromEntries(['tooltip','line','bar','doughnut'].map(k=>[k,read('scripts/'+(k==='tooltip'?k:'chart-'+k)+'.mjs').replace(/^export /gm,'')])),
  chart:read('assets/catalog/chart.umd.min.js').replace(/\/\/# sourceMappingURL=.*$/gm,''),
  fontLicense:read('assets/fonts/LICENSE'),iconLicense:read('assets/catalog/lucide-license.txt'),chartLicense:read('assets/catalog/chart-license.txt')
}
