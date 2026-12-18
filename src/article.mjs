import './graphics.js'
import catalog from '../catalog.mjs'
const esc=PI.escape
const inline=s=>esc(s).replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>')
const para=t=>t?String(t).split(/\n+/).map(s=>'<p>'+inline(s)+'</p>').join(''):''
const logo='<svg width="29" height="32" viewBox="0 0 36 36" aria-hidden="true"><path d="M1 22 17 32 35 22" stroke="#543cbd" stroke-width="3.5" stroke-linejoin="round" fill="none"/><path d="M1 16 17 26 35 16" stroke="#9882fa" stroke-width="3.5" stroke-linejoin="round" fill="none"/><path d="M0 10 17 0 36 10 17 20Z" fill="#7456e4"/><path d="M18 10 36 10 17 20Z" fill="#4529a6"/></svg>'
export function header(c,p){return `<header id="top" class="mast"><nav>
<a class="logo" href="../index.html">${logo}decodeLLMs</a>
<div class="tools"><button id="motion" aria-pressed="false">Pause motion</button><i></i><button id="mark" aria-pressed="false" aria-label="Save guide" title="Save guide"><svg width="19" height="21" viewBox="0 0 22 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><path d="M4 3H18V21L11 16L4 21Z"/></svg><span>Save</span></button><i></i><a href="${esc(p.source)}" target="_blank" rel="noopener"><span>Read </span>paper ↗</a></div></nav></header>`}
export function crumb(c){return `<div class="crumb"><a href="../index.html" id="back">← Library</a><span>/</span><a href="../index.html?category=${encodeURIComponent(c.category)}">${esc(c.category)}</a><span>·</span>${c.year}</div>`}
export function end(c,p) {
 const other=catalog.filter(z=>z.category===c.category&&z.id!==c.id).slice(0,2)
 return `<aside class="related">
 <p class="source"><b>Original paper</b><br><a href="${esc(p.source)}" target="_blank" rel="noopener">${esc(p.title)} ↗</a><br>${esc(p.authors)} · ${c.year}</p>
 <h2>Keep exploring</h2>
 <div class="pair">${other.map(z=>`<a href="${z.id}.html"><img width="440" height="200" loading="lazy" src="../assets/${z.id}.svg" alt=""><b>${esc(z.name)}</b><span>${esc(z.headline)} →</span></a>`).join('')}</div>
 <a href="../index.html" class="allpapers">← All illustrated papers</a></aside>`
}
export function article(p) {
 const c=catalog.find(x=>x.id===p.id)
 if(!c)throw Error('Bad id '+p.id)
 const functions=[]
 const fn=f=>f.toString().replace(/^(draw|readout)\s*\(/,'function(')
 function figure(f){
  if(!f)return ''
  const dynamic=f.label!=null,id=functions.length
  let svg=f.draw(f.value??0,PI)
  if(!svg||typeof svg!=='string'||/NaN|undefined|Infinity/.test(svg))throw Error('Bad SVG '+c.id+' '+id)
  if(dynamic)functions.push(`{draw:${fn(f.draw)},readout:${f.readout?fn(f.readout):'null'}}`)
  return `<figure class="lesson-figure"${dynamic?' data-widget="'+id+'"':''}><svg viewBox="0 0 640 ${f.h}" role="img" aria-label="${esc(f.alt)}" xmlns="http://www.w3.org/2000/svg">${svg}</svg>
  ${dynamic?`<div class="control"><label for="knob${id}">${esc(f.label)}</label><input id="knob${id}" type="range" step="${f.step??1}" min="${f.min}" max="${f.max}" value="${f.value}"><output for="knob${id}">${f.value}</output></div>${f.readout?`<div class="result">${esc(f.readout(f.value))}</div>`:''}`:''}
  ${f.note?`<figcaption>${inline(f.note)}</figcaption>`:''}</figure>`
 }
 const section=(s,i)=>`<section id="step-${i+1}">${s.heading?`<h2>${esc(s.heading)}</h2>`:''}${para(s.text)}${figure(s.figure)}${para(s.after)}${s.aside?`<details><summary>${esc(s.aside.title)}${s.aside.ref?`<em>${esc(s.aside.ref)}</em>`:''}</summary>${s.aside.formula?`<div class="formula">${esc(s.aside.formula)}</div>`:''}${para(s.aside.body)}</details>`:''}</section>`
 let words=c.headline.split(' '),at=words.findIndex(w=>w.length>=5)
 if(at<0)at=0
 const heading=words.map((s,i)=>i===at&&s.length<=15?'<span>'+esc(s)+'</span>':esc(s)).join(' ')
 return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(c.name)} illustrated · decodeLLMs</title><meta name="description" content="${esc(p.intro)}"><link rel="stylesheet" href="../assets/fonts.css"><link rel="stylesheet" href="../assets/article.css"></head>
 <body class="guide" data-paper="${c.id}">${header(c,p)}
 <main><article>${crumb(c)}
 <h1>${heading}</h1><p class="intro">${inline(p.intro)}</p>
 ${p.sections.map(section).join('\n')}
 ${p.takeaway?`<p class="takeaway"><b>In short</b> ${inline(p.takeaway)}</p>`:''}
 <section class="check" id="check"><h2>Try it yourself</h2>${para(p.check.question)}<details><summary>Check your thinking</summary>${para(p.check.answer)}</details></section>
 </article>${end(c,p)}</main><script src="../assets/graphics.js"></script><script>window.widgets=[${functions.join(',\n')}]</script><script src="../assets/reader.js"></script></body></html>`
}

// Build these links from the rendered sections, including the custom diffusion guide.
export function addOutline(html) {
 const sections = [...html.matchAll(/<section[^>]* id="([^"]+)"[^>]*>\s*<h2>([^<]+)<\/h2>/g)]
 const links = sections.map(([,id,title])=>`<li><a href="#${id}">${title}</a></li>`)
 const outline = `<details class="outline"><summary>In this guide</summary><ol>${links.join('')}</ol></details>`
 return html.replace(/<p class="intro">.*?<\/p>/s, intro=>intro+outline)
}
