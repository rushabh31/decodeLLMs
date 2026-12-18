// A worked example inherits the source for its method, never a figure number
// or experimental result. Its inputs and captions are written for the lesson.
import {workedFigure} from './worked.mjs'
import assert from 'node:assert/strict'
import foundations from '../practice/foundations.mjs'
import language from '../practice/language.mjs'
import vision from '../practice/vision.mjs'
import learning from '../practice/learning.mjs'
import reasoning from '../practice/reasoning.mjs'
import graphs from '../practice/graphs.mjs'

const lessons=[...foundations,...language,...vision,...learning,...reasoning,...graphs]
const byId=Map.groupBy(lessons,item=>item.id)

export function appendPractice(id,sections){
 const examples=byId.get(id)
 assert(examples?.length,id+' needs a worked example')
 const originalCount=sections.length
 for(const {topic,heading,text,after,figure} of examples){
   const key=id+' · '+heading
   assert(Number.isInteger(topic)&&topic>=1&&topic<=originalCount,key)
   const {ref,page,fragment}=sections[topic-1]
   const index=sections.length+1
   const f=workedFigure(figure,key)
   assert(after&&f.label&&!sections.some(s=>s.art.some(a=>a.label===f.label)),key)
   sections.push({heading,text,after,index,worked:true,ref:'Method · '+ref,page,fragment,
     art:[{...f,refs:[],anchor:'visual-'+index+'-1'}]})
 }
 return sections
}
