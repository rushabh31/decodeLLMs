// Link the first few unfamiliar words in each section. Native popovers keep the
// original reading position and keyboard controls, even with scripts disabled.
import fs from 'node:fs'
import assert from 'node:assert/strict'
import './graphics.js'

const entries=JSON.parse(fs.readFileSync(new URL('./terms.json',import.meta.url)))
const aliases=new Map()
entries.forEach(([name,variants,meaning],index)=>{
  assert(name && meaning,'Missing word or explanation')
  for(const word of [name,...variants.split('|').filter(Boolean)]){
    const key=word.toLowerCase()
    assert(!aliases.has(key),'Duplicate glossary entry '+key)
    aliases.set(key,index)
  }
})
const vocabulary=[...aliases.keys()].sort((a,b)=>b.length-a.length)
  .map(word=>word.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'))
const words=new RegExp('\\b(?:'+vocabulary.join('|')+')\\b','gi')
const esc=PI.escape

export function explainTerms(html){
  const definitions=new Map()
  html=html.replace(/<section (?:class="study" )?id="[^"]+">[\s\S]*?<\/section>/g,section=>{
    const used=new Set()
    // Only plain article paragraphs. Leave links, captions, code, and the
    // controls inside diagrams intact. Longer expressions take precedence.
    return section.replace(/<figure\b[\s\S]*?<\/figure>|<p>[\s\S]*?<\/p>/g,p=>{
      if(!p.startsWith('<p>'))return p
      return p.replace(/<a\b[^>]*>[\s\S]*?<\/a>|<[^>]+>|[^<]+/g,text=>{
        if(text.startsWith('<'))return text
        return text.replace(words,(word,offset)=>{
          if(word.toLowerCase()==='loss'&&text.slice(offset+word.length).startsWith(' of '))return word
          const index=aliases.get(word.toLowerCase())
          if(used.has(index)||used.size>=2)return word
          used.add(index)
          const [name,,meaning]=entries[index], id='meaning-'+index
          definitions.set(id,`<aside popover="auto" class="word-definition" id="${id}" aria-labelledby="${id}-name">
            <button type="button" popovertarget="${id}" popovertargetaction="hide">Close ×</button>
            <strong class="hand" id="${id}-name">${esc(name)}</strong><p>${esc(meaning)}</p></aside>`)
          return `<button type="button" class="word-help" aria-label="Define ${word}" popovertarget="${id}">${word}</button>`
        })
      })
    })
  })
  return {html:html.replace('</article>',()=>[...definitions.values()].join('')+'</article>'),hasTerms:definitions.size>0}
}
