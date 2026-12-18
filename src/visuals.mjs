// Numbering of deep topics starts at one, as do PDF sheets.
import {newGuides} from './collection.mjs'
import {appendPractice} from './practice.mjs'
import {compile} from './guide.mjs'
import {reference} from './depth.mjs'
export async function visualTopics(id) {
 if(newGuides.has(id))return compile(id).depth
 const depth=(await import('../depth/'+id+'.mjs')).default
 const art=(await import('../visuals/'+id+'.mjs')).default
 const sections=depth.map((s,i)=>({...s,index:i+1,art:[]}))
 for(const [i,f] of art.entries()){
   const s=sections[f.section-1],name=id+' illustration '+(i+1)
   if(!s||!Number.isInteger(f.section)||!f.label||!Array.isArray(f.refs))throw Error('Missing topic, control or sources in '+name)
   for(const [n,p] of f.refs)if(!String(n).trim()||!Number.isInteger(p)||p<1)throw Error('Invalid reference in '+name)
   s.art.push({...f,anchor:'visual-'+f.section+'-'+(s.art.length+1)})
 }
 for(const s of sections)if(!s.figure?.label&&!s.art.length)throw Error(id+' missing animation in '+s.heading)
 return appendPractice(id,sections)
}
export function record(p,s) {
 return [...(s.figure?.label?[{...s.figure,refs:[],anchor:'paper-'+s.index}]:[]),...s.art].map(f=>({anchor:f.anchor,label:f.label,alt:f.alt,refs:f.refs.map(([n,page])=>({number:String(n),page,source:reference(p,{page})}))}))
}
export function links(p,f){
 if(!f.refs?.length)return ''
 const list=f.refs.map(([n,page])=>`<a href="${PI.escape(reference(p,{page}))}" target="_blank" rel="noopener">Fig. ${PI.escape(n)} · p. ${page} ↗</a>`).join('')
 const refs='<div class="fig-refs">'+list+'</div>'
 return f.refs.length<=3?refs:'<details class="fig-sources"><summary>Compare '+f.refs.length+' original figures</summary>'+refs+'</details>'
}

export function checkInventory(id,depth,spec){
 const seen=new Set()
 if(!Number.isInteger(spec?.pages)||!spec.figures)throw Error('Missing paper inventory for '+id)
 for(const s of depth){
   if(s.page>spec.pages)throw Error(id+' invalid topic page '+s.page)
   for(const f of s.art)for(const [n,p] of f.refs){
     if(p>spec.pages||spec.figures[n]!==p)throw Error(id+' mislinked figure '+n+' on page '+p)
     seen.add(String(n))
   }
 }
 for(const n of Object.keys(spec.figures))if(!seen.has(n))throw Error(id+' missing adaptation of Figure '+n)
}
export function figureMap(articles){
 const lines=['# Figures in the illustrated library','',
 'The first link in each row opens the original PDF at the cited sheet. The second jumps to an interactive explanation. A shared link means that the animation compares a family of related figures. Check each caption for simplifications, illustrative values and readings estimated from graphs. The index covers the figures discussed in the lessons. Other illustrations are original teaching examples.','']
 for(const a of articles){
  const base='https://decodellms.com/papers/'+a.id
  const groups=new Map()
  for(const f of a.topics.flatMap(t=>t.animations))for(const r of f.refs){
   if(!groups.has(r.number))groups.set(r.number,{r,links:[]})
   groups.get(r.number).links.push('['+f.label.replaceAll('|','&#124;')+']('+base+'#'+f.anchor+')')
  }
  if(!groups.size){
    lines.push('## ['+a.title+']('+base+'#inside)','', (newGuides.has(a.id)?'No numbered figure is used here. ':'This source has no numbered figures. ')+'[Explore the teaching examples]('+base+'#inside).','')
    continue
  }
  lines.push('## ['+a.title+']('+base+'#inside)','', '| Paper figure | Interactive explanation |','|---|---|')
  for(const [n,{r,links}] of [...groups].sort(([a],[b])=>a.localeCompare(b,'en',{numeric:true})))
   lines.push('| [Figure '+n+' · p. '+r.page+']('+r.source+') | '+links.join(' · ')+' |')
  lines.push('')
 }
 return lines.join('\n')
}
