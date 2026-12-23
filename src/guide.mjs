// Compile the compact lesson records into the same interactive guide as a hand-written module.
import {addWorkedSections} from './worked.mjs'
import fs from 'node:fs'
import assert from 'node:assert/strict'
import {newGuides} from './collection.mjs'
import './graphics.js'
import './mechanisms.js'
import './story.js'

const directory=new URL('../deepening/',import.meta.url)
const worked=new Map()
for(const file of fs.readdirSync(directory).filter(f=>/^\d+\.mjs$/.test(f))){
 const module=await import(new URL(file,directory))
 worked.set(parseInt(file,10),module.default)
}
const guides=new Map()
const encode=o=>JSON.stringify(o).replaceAll('<','\\u003c')
const text=v=>typeof v==='string'&&v.trim()
const three=values=>Array.isArray(values)&&values.length===3&&values.every(text)
function illustration(row,index,guide){
 const [heading,body,lesson,kind,names,lines]=row
 const key=guide.id+' · '+heading
 assert([heading,body,lesson].every(text)&&three(names)&&three(lines),key)
 const [type,values]=Array.isArray(kind)?kind:[kind,null]
 if(type==='bars')assert(values?.length===3&&values.every(v=>Number.isFinite(v)&&v>=0)&&Math.max(...values)>0,key)
 const args={type,names,values,topic:guide.row.topic,slide:guide.row.n+'-'+(index+1)}
 assert(lines.every(s=>s.trim()===s)&&new Set(lines).size===3,'Invalid captions for '+key)
 const label=names.join(' · ')
 return {
   label,value:3,min:1,max:3,h:280,alt:heading.replace(/([^.!?])$/,'$1.')+' '+lines.join(' '),note:lesson,
   // The standard reader serializes each widget as a pair of pure functions.
   draw:Function('step','PI','return PI.story(step,'+encode(args)+')'),
   readout:Function('step','return '+encode(lines)+'[step-1]')
 }
}
export function compile(id){
 if(guides.has(id))return guides.get(id)
 const g=newGuides.get(id),{row}=g
 assert(g.sections.length>=7&&three(g.everyday)&&three(g.tile[1])&&three(g.tile[2]),id)
 assert(g.aside.length===2&&g.check.length===2&&g.aside.every(text)&&g.check.every(text),id)
 const web=[61,67].includes(row.n)
 const paper={...g,web,check:{question:g.check[0],answer:g.check[1]},sections:[]}
 const inventory={pages:row.pages,figures:{}},depth=[]
 // A paper may use chapter numbering (e.g. 6.2–6.4). A range identifies
 // figures, not contiguous sheets. Resolve each caption independently.
 function references(ref){
   const ids=new Set()
   for(const match of ref.matchAll(/\bFig(?:ures?|\.)\s+(\d+(?:\.\d+)?)(?:([–-]| and )(\d+(?:\.\d+)?))?/gi)){
     const [,start,join,end]=match
     ids.add(start)
     if(!end)continue
     if(join!==' and '){
       const a=start.split('.'),b=end.split('.'),from=Number(a.pop()),to=Number(b.pop())
       assert(a.join('.')===b.join('.')&&to>=from&&to-from<100,'Check figure range '+ref)
       for(let j=from+1;j<to;j++)ids.add([...a,j].join('.'))
     }
     ids.add(end)
   }
   return [...ids].map(n=>{
     const sheet=row.figures?.[n]
     assert(sheet,'Check figure '+n+' for '+id)
     inventory.figures[n]=sheet
     return [n,sheet]
   })
 }
 for(const [i,section] of g.sections.entries()){
   const [heading,body,lesson,,,,page,ref]=section
   const f=illustration(section,i,g)
   if(i<3){
     paper.sections.push({heading,text:body,figure:f,aside:i===1?{title:g.aside[0],body:g.aside[1]}:null})
     continue
   }
   // Only index numbered figures explicitly discussed in the guide.
   const refs=references(ref)
   const index=i-2
   depth.push({heading,text:body,ref,page,index,art:[{...f,refs,anchor:'visual-'+index+'-1'}],
     table:i===g.sections.length-2?g.evidence.map(r=>r.map(String)):null})
 }
 assert(g.experiment?.figure?.label,'Missing experiment for '+id)
 paper.sections.push(g.experiment)
 const reading=addWorkedSections(depth,worked.get(row.n),id,inventory,references)
 assert.deepEqual(inventory.figures,row.figures??{},'Reconcile the selected figures for '+id)
 const data={paper,depth,inventory,reading}
 guides.set(id,data)
 return data
}
