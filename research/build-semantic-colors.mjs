import {readFileSync,writeFileSync} from 'node:fs'
const read=(path,enc='utf8')=>readFileSync(new URL(path,import.meta.url),enc)
const font='../dist/.gogh/assets/fonts/'
const css=read(font+'normal.css').replace(/url\("\.\/(.+?\.woff2)"\)/g,(_,f)=>'url("data:font/woff2;base64,'+read(font+f,'base64')+'")')
const json=x=>JSON.stringify(x).replaceAll('<','\\u003c')
const html=read('semantic-colors.template.html').replace('/*FONT*/',()=>css)
.replace('/*ICONS*/',()=>json(JSON.parse(read('semantic-colors-lucide.json'))))
.replace('/*LICENSES*/',()=>json(read(font+'LICENSE')+'\n'+JSON.parse(read('icons.json'))[0].license))
.replace('/*CONTRAST*/',()=>read('../scripts/contrast.mjs').split('if (process.argv')[0].split('\n').slice(1).join('\n').replace('export function','function'))
writeFileSync(new URL('Gogh-Semantic-Colors.html',import.meta.url),html)
