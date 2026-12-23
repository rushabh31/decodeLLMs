import {readings,staticStyle} from './static-reading.mjs'
import {closerLook} from './clarify.mjs'
import {visualReading} from './visual-reading.mjs'
import {links} from './visuals.mjs'
import {themeButton,themeHead} from './theme.mjs'
import {deepDive,workType} from './depth.mjs'
import './graphics.js'
import catalog from '../catalog.mjs'
import {subjects} from './subjects.mjs'
const esc=PI.escape
const inline=s=>esc(s).replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>')
const para=t=>t?String(t).split(/\n+/).map(s=>'<p>'+inline(s)+'</p>').join(''):''
import {logo} from './identity.mjs'
export function header(c,p){return `<header class="mast"><nav>
<a class="logo" href="../index.html" aria-label="decodeLLMs home">${logo}</a>
<div class="tools">${themeButton}<button id="motion" aria-pressed="false">Pause motion</button><i></i><button id="mark" aria-pressed="false" aria-label="Save guide" title="Save guide"><svg width="19" height="21" viewBox="0 0 22 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><path d="M4 3H18V21L11 16L4 21Z"/></svg><span>Save</span></button><i></i><a href="${esc(p.source)}" target="_blank" rel="noopener"><span>Read </span>${workType(p)} ↗</a></div></nav></header>`}
export function crumb(c,p){return `<div class="crumb"><a href="../index.html" id="back">← Library</a><span>/</span><a href="../index.html?category=${encodeURIComponent(c.category)}#library">${esc(c.category)}</a><span>·</span>${c.year}</div><p class="paper-name"><a target="_blank" rel="noopener" href="${esc(p.source)}">${esc(p.title)} ↗</a></p>`}
export function end(c,p) {
 const {ids}=subjects.get(c.category)
 const index=ids.indexOf(c.id)
 // Keep related guides close to the current one in the subject sequence.
 const other=ids.slice(Math.max(0,index-1),index+2).filter(id=>id!==c.id)
 if(other.length<2)other.push(ids[index===0?2:index-2])
 const neighbors=other.map(id=>catalog.find(item=>item.id===id))
 return `<aside class="related">
 <p class="source"><b>Original ${workType(p)}</b><br><a href="${esc(p.source)}" target="_blank" rel="noopener">${esc(p.title)} ↗</a><br>${esc(p.authors)} · ${c.year}</p>
 <h2>Keep exploring</h2>
 <div class="pair">${neighbors.map(z=>`<a href="${z.id}.html"><img width="440" height="200" loading="lazy" src="../assets/${z.id}.svg" alt=""><b>${esc(z.name)}</b><span>${esc(z.headline)} →</span></a>`).join('')}</div>
 <div class="guide-end"><a href="../index.html" class="allpapers">← All illustrated guides</a><a href="#top">Back to top ↑</a></div></aside>`
}
export function illustrations(p) {
 const c=p
 const functions=[]
 const fn=f=>f.toString().replace(/^(draw|readout)\s*\(/,'function(')
 function figure(f){
  if(!f)return ''
  const dynamic=f.label!=null,id=functions.length
  const reference=dynamic && p.reading?.label===f.label
  const anchor=f.anchor || (reference?'worked-example':null)
  let svg=f.draw(f.value??0,PI)
  if(!svg||typeof svg!=='string'||/NaN|undefined|Infinity/.test(svg))throw Error('Bad SVG '+c.id+' '+id)
  // Ignore engine-dependent floating point noise in the server-rendered geometry.
  svg=svg.replace(/<[^>]+>/g,tag=>tag.replace(/-?\d+\.\d{9,}(?:e[-+]?\d+)?/gi,n=>String(+Number(n).toFixed(6))))
  if(dynamic)functions.push(`{draw:${fn(f.draw)},readout:${f.readout?fn(f.readout):'null'}}`)
  return `<figure class="lesson-figure"${f.tour?' data-tour="'+esc(JSON.stringify(f.tour))+'"':''}${anchor?' id="'+anchor+'"':''}${dynamic?' data-widget="'+id+'"':''}><svg viewBox="0 0 640 ${f.h}" role="img" aria-label="${esc(f.alt)}" xmlns="http://www.w3.org/2000/svg">${svg}</svg>
  ${dynamic?`<div class="control"><label for="knob${id}">${esc(f.label)}</label><input id="knob${id}" type="range" step="${f.step??1}" min="${f.min}" max="${f.max}" value="${f.value}"><output for="knob${id}">${f.value}</output></div>${f.readout?`<div class="result">${esc(f.readout(f.value))}</div>`:''}`:''}
  ${f.note?`<figcaption>${inline(f.note)}</figcaption>`:''}${links(p,f)}${readings(f)}</figure>${reference?visualReading(p.reading):''}`
 }
 return {figure,scripts:()=>`<script src="../assets/graphics.js"></script><script>window.widgets=[${functions.join(',\n')}]</script><script src="../assets/reader.js"></script>`}
}
export function article(p,depth=[],example='') {
 const c=catalog.find(x=>x.id===p.id)
 if(!c)throw Error('Bad id '+p.id)
 const {figure,scripts}=illustrations(p)
 const opening=p.intro.trim().split(/\n+/)
 const section=(s,i)=>`<section id="step-${i+1}">${s.heading?`<h2>${esc(s.heading)}</h2>`:''}${para(s.text)}${figure(s.figure)}${para(s.after)}${s.aside?`<details><summary>${esc(s.aside.title)}${s.aside.ref?`<em>${esc(s.aside.ref)}</em>`:''}</summary>${s.aside.formula?`<div class="formula">${esc(s.aside.formula)}</div>`:''}${para(s.aside.body)}</details>`:''}${closerLook(c.id,'step-'+(i+1),figure)}</section>`
 let words=c.headline.split(' '),at=words.findIndex(w=>w.length>=5)
 if(at<0)at=0
 const heading=words.map((s,i)=>i===at&&s.length<=15?'<span>'+esc(s)+'</span>':esc(s)).join(' ')
 return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(c.name)} illustrated · decodeLLMs</title><meta name="description" content="${esc(opening[0].replaceAll('**',''))}"><link rel="stylesheet" href="../assets/fonts.css"><link rel="stylesheet" href="../assets/article.css"></head>
 <body class="guide" data-paper="${c.id}">${header(c,p)}
 <main><article>${crumb(c,p)}
 <h1>${heading}</h1>${opening.map(line=>'<p class="intro">'+inline(line)+'</p>').join('')}
 ${p.sections.map(section).join('\n')}
 ${p.takeaway?`<p class="takeaway"><b>In short</b> ${inline(p.takeaway)}</p>`:''}
 ${deepDive(p,depth,figure)}
 ${example}
 <section class="check" id="check"><h2>Try it yourself</h2>${para(p.check.question)}<details><summary>Check your thinking</summary>${para(p.check.answer)}</details></section>
 </article>${end(c,p)}</main>${scripts()}</body></html>`
}

// Build these links from the rendered sections, including the custom diffusion guide.
export function addOutline(html) {
 const type=workType({id:html.match(/data-paper="([^"]+)"/)?.[1]})
 const sections = [...html.matchAll(/<section[^>]* id="([^"]+)"[^>]*>\s*<h2>([^<]+)<\/h2>/g)]
 const inset=html.match(/<div id="closer-look" class="closer-look"><h3>([^<]+)<\/h3>/)
 const links = sections.map((section,i)=>{
   const [,id,title]=section
   const nested=inset && inset.index>section.index && inset.index<(sections[i+1]?.index??html.length)
   const sublink=nested?`<a class="closer-link" href="#closer-look">${inset[1]}</a>`:''
   return `<li><a href="#${id}">${title}</a>${sublink}</li>`
 })
 const index=sections.findIndex(([,id])=>id.startsWith('paper-'))
 const marker=html.indexOf('id="worked"')
 const start=sections.findIndex(s=>s.index>marker&&marker>=0)
 const review=sections.findIndex(([_,id])=>id==='everyday'||id==='check')
 const group=(at,title)=>{
   if(at>=0)links[at]='</ol><strong>'+title+'</strong><ol>'+links[at]
 }
 group(index,'Inside the '+type)
 group(start,review-start===1?'Worked example':'Worked examples')
 group(review,'Check your understanding')
 const chapters=links.join('')
 const example=html.includes('id="everyday"')?'<a href="#everyday">Everyday example ↓</a>':''
 const jump=index===-1?'':'<a href="#inside">Inside the '+type+' ↓</a>'+example+'<a href="#check">Test yourself ↓</a>'
 const outline=`<div class="guide-nav" id="contents"><details class="outline"><summary>In this guide</summary><ol>${chapters}</ol></details>${jump}</div>`
 return html.replace('<html ', '<html id="top" ').replace('</head>',themeHead+staticStyle+'</head>').replace(/(?:<p class="intro">.*?<\/p>)+/s, intro=>intro+outline)
}
