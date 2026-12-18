import {readFileSync,writeFileSync} from 'node:fs'
const read=(name,format='utf8')=>readFileSync(new URL(name,import.meta.url),format)
const root='../dist/.gogh/'
const font=root+'assets/fonts/'
const css=read(font+'normal.css').replace(/url\("\.\/(.+?\.woff2)"\)/g,(_,f)=>'url("data:font/woff2;base64,'+read(font+f,'base64')+'")')+
  ['typography','spacing','density','controls','neutral','surface-colors','text-colors','primary','borders'].map(name=>read(root+'references/'+name+'.css')).join('\n')
const sets=JSON.parse(read('icons.json'))
if(sets.length!==7||sets.some(s=>!s.license||s.glyphs.length!==24))throw Error('Incomplete catalog')
const result=read('icons.template.html')
  .replace('/*THEME*/',()=>read(root+'scripts/theme.js'))
  .replace('/*CSS*/',()=>css)
  .replace('/*SETS*/',()=>JSON.stringify(sets).replaceAll('<','\\u003c'))
  .replace('/*FONT*/',()=>JSON.stringify(read(font+'LICENSE')))
writeFileSync(new URL('Gogh-Icons.html',import.meta.url),result)
