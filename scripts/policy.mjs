// Source-only reader. Distribution builds inline these values in the shared engine.
import {readFileSync} from 'node:fs'
const read=file=>readFileSync(new URL('../'+file,import.meta.url),'utf8')
const questions = [...read('SKILL.md').matchAll(/“([^”\n]*\?)”/g)].map(m=>m[1])
const profiles = [...read('references/profiles.md').split('## Mobile-first density')[0].matchAll(/^\| ([^|]+?) \| (?:Balanced|Compact|Spacious) \|/gm)].map(m=>m[1]).slice(1)
const topics = [...read('references/inventory.md').matchAll(/^\d+\. ([^?\r\n]+\?)[ \t]*([^\r\n]*)/gm)].map(m=>m.slice(1).map(s=>s.replace(/\[([^\]]+)\]\([^)]+\)/g,'$1')))
if(questions.length!==16||profiles.length!==8||topics.length!==23) throw Error('Check interview sources: '+[questions.length,profiles.length,topics.length])
const density=Object.fromEntries([...read('references/profiles.md').matchAll(/^\| ([^|]+?) \| (Balanced|Compact|Spacious) \|/gm)].map(m=>[m[1]==='Global default'?'base':m[1],m[2]]))
export default {questions,profiles,topics,density,get groups(){
  const names='avatars borders controls density motion navigation neutral primary radius semantic-colors shadows spacing surface-colors surfaces text-colors typography'.split(' ')
  return Object.fromEntries(names.map(name=>[name,JSON.parse(read('dist/.gogh/references/'+name+'.json'))]))
}}
