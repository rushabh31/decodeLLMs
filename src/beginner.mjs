// The first reading gives a complete account before the technical walkthrough.
// The short example, result and teaching prompts also work without scripts.
import assert from 'node:assert/strict'
import fs from 'node:fs'
import './graphics.js'
import {explainTerms} from './terms.mjs'
const {escape:esc}=PI
const base=new URL('../beginner/',import.meta.url)
const arrow='<svg class="pen-arrow" aria-hidden="true" viewBox="0 0 44 34" width="44" height="34"><path d="M3 4Q7 21 36 25M27 16L38 25L24 31" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>'
export function addLesson(html,id,type){
 const data=JSON.parse(fs.readFileSync(new URL(id+'.json',base),'utf8'))
 const {start,change,idea,question,answer,visual,why,finding,limit,evidence,cues}=data
 assert(Array.isArray(visual)&&visual.length===3,id+' needs three introductory labels')
 assert([start,change,idea,question,answer,...visual].every(v=>typeof v==='string'&&v.trim()),id+' incomplete introduction')
 assert(visual.every(label=>label.length<=23),id+' needs short introductory labels')
 assert(question.endsWith('?'),id+' needs a prediction question')
 const steps=['start','change','idea']
 const diagram=visual.map((label,i)=>`<a href="#example-${steps[i]}"><span>0${i+1}</span>${esc(label)}</a>`).join('')
 let count=0
 assert(Array.isArray(cues),id+' missing picture cues')
 assert([why,finding,limit].every(v=>typeof v==='string'&&v.trim()),id+' incomplete paper story')
 assert(/^(?:paper|step)-[1-9]\d*$/.test(evidence),id+' needs an evidence link')
 if(html.includes('id="inside"'))assert(html.includes('id="'+evidence+'"'),id+' unmatched evidence')
 // Each main section has one primary picture. Leave its extra "closer look"
 // and the original figure markup untouched, including the diffusion sampler.
 html=html.replace(/<section id="(?!check"|everyday")[^"]+">[\s\S]*?<\/section>/g,section=>{
   const i=count++,cue=cues[i]
   assert(cue?.trim()&&cue.length<=55,id+' cue '+(i+1)+' '+cue)
   const note=`<div class="picture-cue"${i===0?' id="first-picture"':''}><span class="hand">${esc(cue)}</span>${arrow}</div>`
   const first=section.replace(/(?:<noscript><div class="static-sampler">|<figure[ >])/,tag=>note+tag)
   assert(first!==section,id+' missing picture '+(i+1))
   return i===0?first.replace('</section>','<a class="example-return" href="#first-lesson">↑ Back to the opening example</a></section>'):first
 })
 assert.equal(count,cues.length,id+' one cue per picture')
 const terms=explainTerms(html)
 const destination=new RegExp('(<section[^>]* id="'+evidence+'"[^>]*>\\s*<h2>[^<]+</h2>)')
 const reminder=`<div class="evidence-note"><b class="hand">Look for this result</b>
   <p>${esc(finding)}</p><a href="#paper-result">↑ Back to the short version</a></div>`
 html=terms.html.replace(destination,head=>head+reminder)
 const lesson=`<div class="first-lesson" id="first-lesson" role="region" aria-label="Start with an example">
  <p class="paper-why">${esc(why)}</p>
  <div class="first-links"><b class="hand">Picture this</b><a href="#first-picture">First illustration ↓</a><a href="#architecture">Full map ↓</a></div>
  <p id="example-start">${esc(start)}</p>
  <div role="navigation" class="first-path" aria-label="Follow this example">${diagram}</div>
  <p id="example-change">${esc(change)}</p>
  <p id="example-idea">${esc(idea)}</p>
  <details><summary>${esc(question)}</summary><p>${esc(answer)}</p></details>
  <div class="paper-result" id="paper-result">
   <h2 class="hand">What the ${type} says</h2>
   <p>${esc(finding)}</p><p>${esc(limit)}</p>
   <a href="#${evidence}">See the evidence ↓</a>
  </div>
 </div>
 <div class="lesson-bridge" id="main-lesson"><b class="hand">Step by step</b><span>${count} illustrations</span>
  ${terms.hasTerms?'<small>Tap a <u>dotted word</u> for its meaning.</small>':''}</div>`
 return html.replace('</h1>',()=>'</h1>'+lesson)
}
