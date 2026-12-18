import {closerLook} from './clarify.mjs'
// References are tied to the edition used for each guide. Page numbers count PDF sheets.
import './graphics.js'
const esc=PI.escape
const inline=s=>esc(s).replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>')
const paragraphs=s=>s?String(s).split(/\n+/).filter(Boolean).map(t=>'<p>'+inline(t)+'</p>').join(''):''
export function reference(p,s) {
  const url=new URL(p.pdf||p.source)
  if(p.web)return p.source
  if(s.fragment||p.id==='illustrated'){
    url.hash=s.fragment||''
    return url.href
  }
  if(url.hostname==='arxiv.org')url.pathname=url.pathname.replace('/abs/','/pdf/')
  if(url.hostname==='aclanthology.org')url.pathname=url.pathname.replace(/\/$/,'')+'.pdf'
  if(url.hostname==='proceedings.mlr.press')url.pathname=url.pathname.replace(/\/([^/]+)\.html$/,'/$1/$1.pdf')
  url.hash='page='+s.page
  return url.href
}
function comparison(rows,label) {
  if(!rows)return ''
  const row=(cells,head=false)=>'<tr>'+cells.map((v,i)=>{
    const value=inline(v)
    if(head)return '<th scope="col">'+value+'</th>'
    return i===0?'<th scope="row">'+value+'</th>':'<td>'+value+'</td>'
  }).join('')+'</tr>'
  return `<div class="comparison" role="region" aria-label="${esc(label)}" tabindex="0"><table><thead>${row(rows[0],true)}</thead><tbody>${rows.slice(1).map(r=>row(r)).join('')}</tbody></table></div>`
}
import {newGuides} from './collection.mjs'
const webItems=Object.fromEntries([...newGuides].filter(([,g])=>[61,67].includes(g.row.n)).map(([id])=>[id,'essay']))
export const workType=p=>({esl:'book',...webItems,illustrated:'essay',dartmouth:'proposal'}[p.id]||'paper')
function visualIndex(depth,p){
 const links=depth.flatMap(s=>s.art??[]).filter(f=>f.refs.length)
 if(!links.length)return ''
 const rows=links.sort((a,b)=>String(a.refs[0][0]).localeCompare(String(b.refs[0][0]),'en',{numeric:true})).map(f=>{
   const ids=f.refs.map(([n])=>esc(n))
   const parts=ids.map(n=>n.split('.'))
   const sequence=ids.length>3 && parts.every(([c,n],i)=>c===parts[0][0] && +n===+parts[0][1]+i)
   const numbers=sequence?ids[0]+'–'+ids.at(-1):ids.join(', ')
   return '<li><a href="#'+f.anchor+'"><b>'+(ids.length>1?'Figs. ':'Fig. ')+numbers+'</b><span>'+esc(f.label)+'</span></a></li>'
 })
 return '<details class="visual-index"><summary>Find a figure from the '+workType(p)+'</summary><ul>'+rows.join('')+'</ul></details>'
}
export function deepDive(p,depth,figure=()=> ''){
 if(!depth.length)return ''
 const start=depth.findIndex(s=>s.worked)
 const title=depth.length-start===1?'Worked example':'Worked examples'
 const sections=depth.map((s,i)=>{
   const ref=reference(p,s)
   const marker=i===start?'<div class="worked-start" id="worked"><b>'+title+'</b></div>':''
   return `${marker}<section class="study" id="paper-${i+1}"><h2>${esc(s.heading)}</h2>
     <a class="citation" href="${esc(ref)}" target="_blank" rel="noopener">${esc(s.ref)}${!p.web&&!s.fragment&&p.id!=='illustrated'&&s.page?' · PDF p. '+s.page:''} ↗</a>
     ${paragraphs(s.text)}${figure(s.figure)}${(s.art??[]).map(figure).join('')}${comparison(s.table,s.heading)}${paragraphs(s.after)}${closerLook(p.id,'paper-'+(i+1),figure)}${(i+1)%3===0||i===depth.length-1?'<a class="return-link" href="#contents">Back to contents ↑</a>':''}</section>`
 }).join('\n')
 return `<div id="inside" class="inside"><div class="divider"><b>Inside the ${workType(p)}</b><a href="#contents">Contents ↑</a></div>
 <p class="study-title">${esc(p.title)}</p><p class="byline">${esc(p.authors)} · ${p.year}</p>${start<0?'':'<a class="jump-worked" href="#worked">Jump to ' + title.toLowerCase() + ' ↓</a>'}${visualIndex(depth,p)}</div>${sections}`
}
export function checkDepth(p,depth){
 const ids=new Set()
 if(depth.length<4||!depth.some(s=>s.table))throw Error(p.id+' needs an evidence section')
 for(const s of depth){
   const label=p.id+' · '+s.heading
   if(!s.heading||!s.text||!s.ref||ids.has(s.heading))throw Error('Incomplete or repeated topic '+label)
   ids.add(s.heading)
   if(!Number.isInteger(s.page)||s.page<1)throw Error('Bad PDF page '+label)
   if(s.table&&(!Array.isArray(s.table)||s.table.length<2||s.table[0].length<2||
      s.table.some(r=>!Array.isArray(r)||r.length!==s.table[0].length||r.some(v=>v==null||typeof v==='object'))))throw Error('Malformed table '+label)
 }
}
