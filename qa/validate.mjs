// Fast structural and SVG checks, also usable while editing a single new paper.
import {previews,render} from '../src/previews/index.mjs'
import {clarification} from '../src/clarify.mjs'
import {compile} from '../src/guide.mjs'
import {newGuides} from '../src/collection.mjs'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import { article, addOutline } from '../src/article.mjs'
import {checkDepth,workType} from '../src/depth.mjs'
import {addMap,maps,poster} from '../src/architecture.mjs'
import {visualTopics,checkInventory} from '../src/visuals.mjs'
import catalog from '../catalog.mjs'
import {checkSources} from '../src/upstream.mjs'
checkSources(catalog)
assert.deepEqual(new Set(maps.keys()),new Set(catalog.map(c=>c.id)),'Architecture IDs must match the catalog')

function checkLesson(html,p){
  const guide=addMap(html,p)
  assert.equal(guide.match(/id="first-lesson"/g)?.length,1,p.id+' needs one opening example')
  assert(guide.indexOf('id="first-lesson"')<guide.indexOf('id="architecture"'),p.id+' explain before overview')
}

const requested = process.argv.slice(2)
const selected = requested.length ? requested.map(id => {
  const match = catalog.find(c => c.id === id)
  assert(match, 'Unknown catalog ID ' + id)
  return match
}) : catalog

const nonempty = s => typeof s === 'string' && s.trim().length > 0
const inventory=JSON.parse(fs.readFileSync('research/figures.json'))
let count = 0, checked = 0
for (const c of selected) {
  render(c.id,previews[c.id])
  const addition=newGuides.has(c.id)?compile(c.id):null
  const graph=maps.get(c.id)
  assert(graph.title.endsWith('?'),c.id+' ask a question above the diagram')
  const pages=(addition?.inventory??inventory[c.id]).pages
  if(workType(c)==='essay')assert.equal(graph.page,undefined,c.id+' web reference')
  else assert(Number.isInteger(graph.page)&&graph.page>=1&&graph.page<=pages,c.id+' diagram page')
  if(['transfer','loop','update','adversarial'].includes(graph.kind))
    assert(nonempty(graph.bridge),c.id+' label the feedback or reuse path')
  assert(!/NaN|undefined|Infinity/.test(poster(c.id)),c.id+' invalid cover')
  const depth = await visualTopics(c.id)
  const worked=depth.filter(section=>section.worked)
  assert(worked.length,c.id+' needs a worked example')
  assert(worked.every(s=>s.art.length>0&&s.art.every(f=>f.label&&f.max-f.min>=2*(f.step??1))),c.id+' each example needs three playable stops')
  if (addition) {
    assert(worked.length>=5&&depth.length>=9,c.id+' needs five worked examples after the initial four deeper topics')
    assert(worked.some(s=>s.art.some(f=>f.label===addition.reading.label)),c.id+' comparison must match a worked example')
    assert.notEqual(addition.reading.url,addition.paper.source,c.id+' needs a separate visual reading')
  }
  checkDepth(c, depth)
  checkInventory(c.id,depth,addition?.inventory??inventory[c.id])
  if (c.id === 'diffusion') {
    const page = addOutline(fs.readFileSync('pilot/article.html','utf8'))
    const source=page.match(/href="(https:\/\/arxiv.org\/abs\/[^"]+)"/)?.[1]
    assert(source,'Missing pilot paper citation')
    checkLesson(page,{...c,source})
    assert(page.includes('id="check"') && page.includes('href="#generation"'))
  }
  let sections=[]
  if (c.id !== 'diffusion') {
    const p = addition?.paper??(await import('../papers/' + c.id + '.mjs')).default
    assert.equal(p.id, c.id)
    assert.equal(p.year, c.year, c.id)
    assert.equal(new URL(p.source).protocol, 'https:')
    assert([p.title,p.intro,p.authors,p.takeaway,p.check?.question,p.check?.answer].every(nonempty), c.id + ' missing metadata, takeaway or transfer question')
    const html = addOutline(article(p,depth))
    checkLesson(html,p)
    const opening=html.slice(html.indexOf('</h1>'),html.indexOf('id="contents"'))
    assert.equal(opening.match(/<p class="intro">/g)?.length,p.intro.trim().split(/\n+/).length,c.id+' introduction before outline')
    assert(!html.includes('<p></p>'),c.id+' empty paragraph')
    assert(!/<meta name="description" content="[^"]*\n/.test(html),c.id+' use the opening paragraph as the page description')
    assert.equal(html.match(/href="#step-/g)?.length, p.sections.filter(s => s.heading).length, c.id + ' outline')
    sections=p.sections
    for(const s of sections)if(s.heading)assert(s.figure?.label,c.id+' missing interactive concept diagram in '+s.heading)
  }
  for (const [i,s] of [...sections,...depth,clarification(c.id),...depth.flatMap(s=>s.art.map(figure=>({figure})))].entries()) {
    const f=s.figure
    if (!f) continue
    const label = c.id + ' figure in section ' + (i+1)
    assert(f.h>0 && nonempty(f.alt) && nonempty(f.note), label+' needs height, alt and caption')
    if (f.label == null) continue
    assert.equal(typeof f.readout,'function',label+' needs a readout')
    assert(f.min < f.max && f.value >= f.min && f.value <= f.max && (f.step??1)>0, label)
    // Like the reader, run the serialized functions without the author's module variables.
    const isolate = fn => Function('return (' + fn.toString().replace(/^(draw|readout)\s*\(/,'function(') + ')')()
    const draw = isolate(f.draw), readout = isolate(f.readout)
    const total=(f.max-f.min)/(f.step??1)
    const aligned=v=>Math.abs(v-Math.round(v))<1e-6
    assert(aligned(total)&&aligned((f.value-f.min)/(f.step??1)),label+' step alignment')
    const geometry=new Set()
    const values=Array.from({length:Math.round(total)+1},(_,i)=>+(f.min+i*(f.step??1)).toFixed(8))
    for (const v of values) {
      const svg = draw(v, PI), summary = readout(v)
      assert(nonempty(summary) && nonempty(svg),label+' empty at '+v)
      assert(!/NaN|undefined|Infinity/.test(svg + summary),label+' invalid at '+v)
      geometry.add(svg.replace(/<text[^>]*>.*?<\/text>/gs,''))
      count++
    }
    assert(geometry.size>1,label+' only changes words: '+f.label)
    checked++
  }
}
console.log(selected.length+' guides checked, '+count+' slider states verified, covering all steps in '+checked+' interactive SVG illustrations.')
