import {readFileSync,writeFileSync} from 'node:fs'
const read=(name,format='utf8')=>readFileSync(new URL(name,import.meta.url),format)
const fonts='../dist/.gogh/assets/fonts/'
const html=read('palettes.html')
  .replace(/<script src="([^"]+)" ([^>]+)><\/script>/,(_,src,attrs)=>'<script '+attrs+'>'+read(src)+'</script>')
  .replace(/<link rel="stylesheet" href="([^"]+)">/g,(_,href)=>'<style>'+read(href).replace(/url\("\.\/(.+?\.woff2)"\)/g,(_,file)=>'url("data:font/woff2;base64,'+read(fonts+file,'base64')+'")')+'</style>')
  .replace('</body>',()=>'<script type="text/plain" id="font-license">'+read(fonts+'LICENSE')+'</script></body>')
writeFileSync(new URL('./Gogh-Palettes.html',import.meta.url),html)
