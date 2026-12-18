// Keep each clarification beside the explanation that first needs it.
// The original section, paper citation and diagram anchors stay in place.
import assert from 'node:assert/strict'
import {workedFigure} from './worked.mjs'
import foundations from '../clarify/foundations.mjs'
import vision from '../clarify/vision.mjs'
import language from '../clarify/language.mjs'
import learning from '../clarify/learning.mjs'
import society from '../clarify/society.mjs'
import applications from '../clarify/applications.mjs'

const items=new Map()
for(const item of [...foundations,...vision,...language,...learning,...society,...applications]){
  const {id,at,heading,text,after,figure}=item
  assert(!items.has(id),id+' has duplicate explanations')
  assert(/^(step|paper)-[1-9]\d*$/.test(at),id+' needs a section')
  assert([heading,text,after].every(s=>s?.trim()),id+' incomplete explanation')
  items.set(id,{...item,figure:{...workedFigure(figure,id),anchor:'closer-diagram'}})
}

export function clarification(id){
  const item=items.get(id)
  assert(item,id+' needs a beginner explanation')
  return item
}

const paras=t=>t.trim().split(/\n+/).map(p=>'<p>'+PI.escape(p).replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>')+'</p>').join('')
export function closerLook(id,section,render){
  const {at,heading,text,figure,after}=clarification(id)
  if(at!==section)return ''
  return '<div id="closer-look" class="closer-look">'+
    '<h3>'+PI.escape(heading)+'</h3>'+paras(text)+render(figure)+paras(after)+'</div>'
}
