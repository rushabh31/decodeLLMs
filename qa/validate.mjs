// Fast structural and SVG checks, also usable while editing a single new paper.
import assert from 'node:assert/strict'
import fs from 'node:fs'
import { article, addOutline } from '../src/article.mjs'
import {checkDepth} from '../src/depth.mjs'
import catalog from '../catalog.mjs'

const requested = process.argv.slice(2)
const selected = requested.length ? requested.map(id => {
  const match = catalog.find(c => c.id === id)
  assert(match, 'Unknown catalog ID ' + id)
  return match
}) : catalog

const nonempty = s => typeof s === 'string' && s.trim().length > 0
let count = 0
for (const c of selected) {
  const depth = (await import('../depth/' + c.id + '.mjs')).default
  checkDepth(c, depth)
  if (c.id === 'diffusion') {
    const page = addOutline(fs.readFileSync('pilot/article.html','utf8'))
    assert(page.includes('id="check"') && page.includes('href="#generation"'))
    continue
  }
  const p = (await import('../papers/' + c.id + '.mjs')).default
  assert.equal(p.id, c.id)
  assert.equal(p.year, c.year, c.id)
  assert.equal(new URL(p.source).protocol, 'https:')
  assert([p.title,p.intro,p.authors,p.takeaway,p.check?.question,p.check?.answer].every(nonempty), c.id + ' missing metadata, takeaway or transfer question')
  const html = addOutline(article(p,depth))
  assert.equal(html.match(/href="#step-/g)?.length, p.sections.filter(s => s.heading).length, c.id + ' outline')
  for (const [i,s] of [...p.sections,...depth].entries()) {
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
    for (const v of new Set([f.min,f.value,f.max])) {
      const svg = draw(v, PI), summary = readout(v)
      assert(nonempty(summary) && nonempty(svg),label+' empty at '+v)
      assert(!/NaN|undefined|Infinity/.test(svg + summary),label+' invalid at '+v)
      count++
    }
  }
}
console.log(selected.length+' guides checked, '+count+' interactive examples rendered at endpoints and defaults.')
