// Compile the compact lesson records into the same interactive guide as a hand-written module.
import {comparisons} from './comparisons.mjs'
import fs from 'node:fs'
const readings=JSON.parse(fs.readFileSync(new URL('../research/visual-readings.json',import.meta.url)))
import assert from 'node:assert/strict'
import {newGuides} from './collection.mjs'
import {reference} from './depth.mjs'
import './graphics.js'
import './story.js'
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
   label,value:3,min:1,max:3,h:280,alt:heading+'. '+lines.join(' '),note:lesson,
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
 let diagram
 for(const [i,section] of g.sections.entries()){
   const [heading,body,lesson,,,,page,ref]=section
   const f=illustration(section,i,g)
   if(i<3){
     paper.sections.push({heading,text:body,figure:f,aside:i===1?{title:g.aside[0],body:g.aside[1]}:null})
     continue
   }
   // Only index numbered figures explicitly discussed in the guide.
   const refs=[]
   for(const match of ref.matchAll(/\bFig(?:ures?|\.)\s+([0-9]+(?:\.\d+)?(?:[–-][0-9]+)?(?: and \d+)?)/gi)){
     const ids=match[1].split(/[–-]| and /)
     if(ids.length===2&&!match[1].includes(' and ')){
       for(let j=+ids[0]+1;j<+ids[1];j++)ids.push(String(j))
     }
     for(const n of ids){
       const sheet=row.figures?.[n]
       assert(sheet,'Check figure '+n+' for '+g.id)
       refs.push([n,sheet])
       inventory.figures[n]=sheet
       diagram??={f,page:sheet,title:'Figure '+n}
     }
   }
   const index=i-2
   depth.push({heading,text:body,ref,page,index,art:[{...f,refs,anchor:'visual-'+index+'-1'}],
     table:i===g.sections.length-2?g.evidence.map(r=>r.map(String)):null})
 }
 assert(g.experiment?.figure?.label,'Missing experiment for '+id)
 paper.sections.push(g.experiment)
 const selected=diagram??{f:depth[0].art[0],page:depth[0].page,title:depth[0].ref}
 const {related,lesson}=comparisons.get(row.n)
 const reading=related!=='-'?{...readings[related],label:selected.f.label,lesson}:{
   label:selected.f.label,title:g.name+' · '+selected.title,
   url:reference(paper,{page:selected.page}),
   lesson
 }
 assert.deepEqual(inventory.figures,row.figures??{},'Reconcile the selected figures for '+id)
 const data={paper,depth,inventory,reading}
 guides.set(id,data)
 return data
}
