import {test} from 'node:test'
import assert from 'node:assert/strict'
import {contrast} from '../dist/.gogh/scripts/contrast.mjs'

test('fields borders, hover and focus contrast with the 11 backgrounds on both themes',()=>{
  const read=name=>JSON.parse(readFileSync(new URL('../dist/.gogh/references/'+name+'.json',import.meta.url),'utf8'))
  const borders=read('borders')
  const surfaces=read('surface-colors')
  const colors={...read('neutral'),...surfaces}
  const resolve=ref=>colors[ref.slice(6,-1)]
  assert.equal(borders['border-width'],'1px')
  assert.equal(borders['border-indicator-width'],'2px')
  for(const theme of ['light','dark']){
    const backgrounds=Object.keys(surfaces).filter(k=>k.startsWith(theme+'-surface-'))
    assert.equal(backgrounds.length,11)
    for(const role of ['border-field','border-field-hover','color-focus']){
      const fg=resolve(borders[theme+'-'+role])
      const min=Math.min(...backgrounds.map(key=>contrast(fg,resolve(surfaces[key])).ratio))
      console.log(theme,role,min.toFixed(3))
      assert.ok(min>=3)
    }
  }
})

test('11 surfaces per theme, with approved references and colors',()=>{
  const read=name=>readFileSync(new URL('../dist/.gogh/references/'+name,import.meta.url),'utf8')
  const colors={...JSON.parse(read('neutral.json')),...JSON.parse(read('surface-colors.json'))}
  const css=read('surface-colors.css')
  const pairs={
    page:['#FAFAFA','#0A0A0A'],
    secondary:['#F5F5F5','#262626'], hover:['#F5F5F5','#262626'],
    tertiary:['#E5E5E5','#404040'], selected:['#E5E5E5','#404040']
  }
  for (const role of ['card','header','sidebar','modal','dropdown','input']) pairs[role]=['#FFFFFF','#171717']
  for (const [i,theme] of ['light','dark'].entries()) {
    const rules=css.split(':root[data-theme="'+theme+'"] {')[1].split('}')[0]
    for (const [role,pair] of Object.entries(pairs)) {
      const key=theme+'-surface-'+role
      assert.equal(colors[colors[key].slice(6,-1)],pair[i])
      assert.ok(rules.includes('--surface-'+role+': var(--'+key+');'))
    }
  }
})

test('extremes of contrast and symmetry',()=>{
  assert.equal(contrast('#000000','#ffffff').ratio,21)
  assert.equal(contrast('#ffffff','#ffffff').ratio,1)
  assert.deepEqual(contrast('#ababab','#010203'),contrast('#010203','#ababab'))
})
test('does not approve by rounding',()=>{
  const result=contrast('#777777','#ffffff')
  assert.equal(result.ratio.toFixed(1),'4.5')
  assert.equal(result.meets4_5,false)
  assert.equal(result.meets3,true)
  assert.equal(contrast('#767676','#ffffff').meets4_5,true)
  assert.equal(contrast('#959595','#ffffff').meets3,false)
})
test('rejects unrated transparencies and formats',()=>{
  for(const color of ['#ffffff80','transparent','rgb(1,2,3)']) assert.throws(()=>contrast(color,'#ffffff'))
})
import {readFileSync} from 'node:fs'
test('Neutral primary action at rest and hover on both themes',()=>{
  const read=name=>JSON.parse(readFileSync(new URL('../dist/.gogh/references/'+name+'.json',import.meta.url),'utf8'))
  const primary=read('primary'), neutral=read('neutral')
  for(const [theme,expected] of Object.entries({light:['#171717','#FAFAFA','#262626'],dark:['#FAFAFA','#171717','#E5E5E5']})){
    const colors=['primary','primary-foreground','primary-hover'].map(role=>neutral[primary[theme+'-'+role].slice(6,-1)])
    assert.deepEqual(colors,expected)
    for(const bg of [colors[0],colors[2]]) assert.ok(contrast(colors[1],bg).meets4_5)
  }
})
