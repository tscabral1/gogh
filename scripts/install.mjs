import {createHash} from 'node:crypto'
import {dirname} from 'node:path'
import { renameSync, appendFileSync, lstatSync, mkdirSync, readFileSync, realpathSync, writeFileSync } from 'node:fs'
import { join, parse } from 'node:path'
import { fileURLToPath } from 'node:url'
import { homedir } from 'node:os'

const [target, ...options] = process.argv.slice(2)
const globalMode = target === '--global'
const locations = {codex:'.agents', claude:'.claude', gemini:'.gemini'}
const client = options[0] ?? 'codex'
if (globalMode && (options.length > 1 || !Object.hasOwn(locations,client))) {
  throw Error('Usage: node dist/install.mjs --global [codex|claude|gemini]')
}
const agents = globalMode ? [] : options
const names = new Map([['codex','AGENTS.md'],['claude','CLAUDE.md'],['gemini','GEMINI.md']])
if (!target || agents.some(a => !names.has(a)&&!['--check','--upgrade','--rollback'].includes(a))) throw Error('Usage: node dist/install.mjs <project> [codex] [claude] [gemini]')
const root = realpathSync(globalMode ? homedir() : target)
if (root === parse(root).root || (!globalMode && root === realpathSync(homedir())) || !lstatSync(root).isDirectory()) {
  throw Error('Enter the folder of a local project.')
}
const source = fileURLToPath(new URL('./.gogh/', import.meta.url))
const parents = globalMode ? [join(root,locations[client]),join(root,locations[client],'skills')] : []
const local = globalMode ? join(parents[1],'gogh') : join(root,'.gogh')
function inspect(file, directory=false) {
  const info = lstatSync(file,{throwIfNoEntry:false})
  if (info && !(directory ? info.isDirectory() : info.isFile() && info.nlink === 1)) {
    throw Error('Unsafe or linked path: ' + file)
  }
  return !!info
}
const release=/* release */ null
const previous=/* previous */ null
const digest=bytes=>createHash('sha256').update(bytes).digest('hex')
const controlled=(name,base=local)=>{
  const parts=name.split('/')
  let dir=base
  for(const part of parts.slice(0,-1)){
    dir=join(dir,part)
    if(!inspect(dir,true))return null
  }
  const file=join(base,name)
  return inspect(file)?readFileSync(file):null
}
function migrate(){
  if(agents.length!==1||!inspect(local,true))throw Error('Select one maintenance command on an installed project.')
  const mode=agents[0],backup=join(root,'.gogh-backup-'+release.version)
  const names=Object.keys(release.files)
  const addedInV3=['create','journey','project-tools','styles'].map(n=>'scripts/'+n+'.mjs')
  const current=new Map(names.map(name=>[name,controlled(name)]))
  const currentHash=name=>current.get(name)&&digest(current.get(name))
  const different=names.filter(name=>currentHash(name)!==release.files[name])
  if(mode==='--check'){
    console.log('Target version',release.version,'| Differences',different.length)
    for(const name of different)console.log(previous[name]?.includes(currentHash(name))?'Previous release':currentHash(name)?'Modified':'Missing',name)
    process.exitCode=different.length?1:0
    return
  }
  if(mode==='--rollback'){
    if(different.length||!inspect(backup,true))throw Error('Rollback needs the unchanged installed release and its backup.')
    const list=JSON.parse(controlled('backup.json',backup))
    if(!Array.isArray(list)||!list.length||new Set(list).size!==list.length)throw Error('Unexpected backup.')
    const restore=list.map(name=>{
      if(!names.includes(name))throw Error('Invalid backup file.')
      const data=controlled(name,backup)
      if(data?!previous[name]?.includes(digest(data)):!addedInV3.includes(name))throw Error('Invalid backup hash.')
      return [name,data]
    })
    const moved=join(backup,'new-files')
    mkdirSync(moved)
    for(const [name,data] of restore){
      if(data)writeFileSync(join(local,name),data)
      else renameSync(join(local,name),join(moved,name.replaceAll('/','-')))
    }
    console.log('Previous release restored. Retain or archive the project backup.')
    return
  }
  const legacy=addedInV3.every(name=>!current.has(name)||!current.get(name))
  for(const name of names)if(!(legacy&&addedInV3.includes(name))&&previous[name]&&!previous[name].includes(currentHash(name))&&currentHash(name)!==release.files[name]||
    !previous[name]&&currentHash(name)&&currentHash(name)!==release.files[name])throw Error('Preserved unknown, missing or customized file: '+name)
  if(!different.length)return console.log('Already current.')
  if(inspect(backup,true))throw Error('Archive the existing backup before updating.')
  mkdirSync(backup)
  for(const name of different)if(current.get(name)){
    const path=join(backup,name)
    mkdirSync(dirname(path),{recursive:true})
    writeFileSync(path,current.get(name),{flag:'wx'})
  }
  writeFileSync(join(backup,'backup.json'),JSON.stringify(different),{flag:'wx'})
  for(const name of different){
    const path=join(local,name)
    if(!current.get(name))mkdirSync(dirname(path),{recursive:true})
    writeFileSync(path,readFileSync(join(source,name)),{flag:current.get(name)?'w':'wx'})
  }
  console.log('Updated to',release.version,'| Backup',backup)
}
if(release){
  for(const [name,hash] of Object.entries(release.files)){
    const data=controlled(name,source)
    if(!data||digest(data)!==hash)throw Error('Distribution integrity check failed: '+name)
  }
  if(agents.some(a=>a.startsWith('--'))){migrate();process.exit(process.exitCode||0)}
}
const marker = '<!-- gogh:local -->'
const block = marker + '\nBefore creating, changing, or reviewing a web interface in this project, read and follow .gogh/SKILL.md at the project root. Ask all Gogh setup questions in US English.\n'
const contents = file => inspect(file) ? readFileSync(file,'utf8') : ''
const changes = new Set()
for (const agent of new Set(agents)) {
  let file = join(root,names.get(agent))
  let before
  if (agent === 'codex') {
    const override = join(root,'AGENTS.override.md')
    const text = contents(override)
    if (text.trim()) {
      file = override
      before = text
    }
  }
  if (agent === 'claude' && !inspect(file)) {
    const nested = join(root,'.claude','CLAUDE.md')
    const shared = join(root,'AGENTS.md')
    if (inspect(join(root,'.claude'),true) && inspect(nested)) file = nested
    else if (agents.includes('codex') || inspect(shared)) file = shared
  }
  if (changes.has(file)) continue
  before ??= contents(file)
  if (before.includes('\0') || before.includes('\uFFFD')) throw Error('Check the encoding of ' + file)
  if (!before.includes(marker)) changes.add(file)
}
const folders = /* manifest */ []
if (!folders.length) throw Error('Run node scripts/build.mjs and use dist/install.mjs.')
const missing = parents.filter(dir=>!inspect(dir,true))
const pending = []
for (const [folder,files] of folders) {
  const dir = join(local,folder)
  if (!inspect(dir,true)) missing.push(dir)
  for (const file of files) {
    const data = readFileSync(join(source,folder,file))
    const output = join(dir,file)
    if (!inspect(output)) pending.push([output,data])
    else if (!readFileSync(output).equals(data)) throw Error('Different local file. Review before updating: ' + output)
  }
}
for (const dir of missing) mkdirSync(dir)
for (const [file,data] of pending) writeFileSync(file,data,{flag:'wx'})
for (const file of changes) appendFileSync(file,'\n\n'+block)
console.log(globalMode?'User skill folder:':'Local Gogh folder:',local,'| Files added:',pending.length,'| Instructions added:',changes.size)
console.log(globalMode?'Restart your agent and ask it to use Gogh in the current project.':'Manual activation: Read and follow .gogh/SKILL.md')
