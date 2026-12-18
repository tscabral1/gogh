// Optional, read-only excerpt tool. No dependencies, network access, or project settings.
import { readFileSync, readdirSync } from 'node:fs'
const root = new URL('../', import.meta.url)
const read = path => readFileSync(new URL(path, root), 'utf8').replaceAll('\r\n','\n')
const names = readdirSync(new URL('references/',root))
  .filter(n => n.endsWith('.md')).map(n => n.slice(0,-3)).sort()
const args = process.argv.slice(2)
const sections = text => text.split(/(?=^#{2,3} )/m)
const title = section => section.split('\n',1)[0].replace(/^#+ /,'')
function excerpt(arg) {
  if (arg === 'setup') {
    const text = read('SKILL.md')
    return text.slice(text.indexOf('# Gogh\n'),text.indexOf('## Design and implementation')).trim() +
      '\n\nStop after setup. Before implementing anything, load the design and delivery rules with the implementation command.'
  }
  if (arg === 'implementation') {
    const text = read('SKILL.md')
    return text.slice(text.indexOf('## Resolve the task')).trim()
  }
  const [name, ...tail] = arg.split(':')
  if (!names.includes(name)) throw Error('Unknown reference. Run with --list to see valid names.')
  const text = read('references/'+name+'.md')
  if (!tail.length) return text.trim()
  const parts = sections(text)
  const heading = tail.join(':').trim().toLowerCase()
  const matches = parts.flatMap((s,i) => i && title(s).toLowerCase() === heading ? [i] : [])
  if (matches.length !== 1) throw Error('Missing or ambiguous heading. Select a unique parent heading from --list.')
  const i = matches[0]
  const level = parts[i].startsWith('### ') ? 3 : 2
  let parent = i
  while (parent > 0 && parts[parent].startsWith('### ')) parent--
  let end = i+1
  if (level === 2) while (end < parts.length && parts[end].startsWith('### ')) end++
  const pieces = [parts[0], ...(level === 3 && parent > 0 ? [parts[parent]] : []), ...parts.slice(i,end)]
  return pieces.join('').trim()
}
// Return one verbatim setup question without reading or changing project settings.
const setupKeys = ['mode','palette','custom-palette','accent','accent-value','icons','profiles','areas','conflict']
if (args[0] === 'question') {
  const index = setupKeys.indexOf(args[1])
  if (index < 0 || args.length !== 2) throw Error('Choose one question key: '+setupKeys.join(', '))
  const setup = read('SKILL.md').split('## First-time setup')[1].split('## Customization')[0]
  const questions = [...setup.matchAll(/“([^”\n]+\?)”/g)]
  if (questions.length !== setupKeys.length) throw Error('Check the setup questions in SKILL.md.')
  console.log(questions[index][1])
} else if (!args.length || args[0] === '--list') {
  console.log('setup\nimplementation')
  for (const key of setupKeys) console.log('question '+key)
  for (const name of names) {
    console.log(name)
    for (const part of sections(read('references/'+name+'.md')).slice(1)) console.log('  '+name+':'+title(part))
  }
} else {
  const output = args.map(excerpt)
  console.log('Use only for this project. Keep the latest decision record. Ask one unanswered question at a time in US English. Never guess a missing rule. Request the relevant section if needed.\n')
  console.log(output.join('\n\n'))
}
