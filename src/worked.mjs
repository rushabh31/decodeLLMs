import assert from 'node:assert/strict'
import './graphics.js'
import './data-art.js'

const encode=o=>JSON.stringify(o).replaceAll('<','\\u003c')
const filled=s=>typeof s==='string'&&s.trim()===s&&s.length>0
const distinct=arr=>new Set(arr.map(x=>JSON.stringify(x))).size===arr.length

// The reader serializes draw/readout as pure functions. Share the same renderer
// between static HTML, validation, manual exploration and the captioned player.
export function workedFigure(figure,context){
 const {kind,names,frames,rows,captions,label,note}=figure
 const key=context+' · '+label
 assert(filled(label)&&filled(note),key)
 if(!kind)return figure
 assert(['grid','bars','shares','trace','tokens','tiles'].includes(kind),key)
 assert(names.length>=2&&names.length<=6&&names.every(filled),key)
 assert(captions.length===3&&captions.every(filled)&&distinct(captions),key)
 assert(frames.length===3&&distinct(frames),key)
 if(kind==='grid')assert(rows.length>=2&&rows.length<=5&&rows.every(filled),key)
 for(const frame of frames){
   if(kind==='grid')assert(frame.length===rows.length,key)
   for(const data of kind==='grid'?frame:[frame]){
     assert(data.length===names.length,key)
     for(const v of data){
       if(v===null&&['grid','trace'].includes(kind))continue
       assert(Number.isFinite(v)&&(kind==='trace'||v>=0),key)
       if(kind==='tiles'||kind==='tokens')assert(Number.isInteger(v)&&v<=(kind==='tiles'?16:4),key)
     }
     if(kind==='shares')assert(data.some(x=>x>0),key)
   }
 }
 let h=Math.max(222,names.length*60+32)
 if(kind==='grid')h=74+54*rows.length
 if(kind==='trace')h=292
 if(kind==='shares')h=names.length<=3?206:298
 if(kind==='tokens')h=names.length>4&&names.some(s=>s.length>=8)?388:222
 const args=encode({kind,names,frames,rows,h})
 return {
   label,note,h,min:1,max:3,value:3,alt:figure.alt||label.replace(/([^.!?])$/,'$1.')+' '+captions.join(' '),
   draw:Function('step','PI','return PI.dataArt(step,'+args+')'),
   readout:Function('step','return '+encode(captions)+'[step-1]')
 }
}

export function addWorkedSections(depth,work,id,inventory,references){
 assert(work?.sections&&work.reading,id+' is missing a worked lesson or reading')
 const {sections,reading}=work
 assert(sections.length>=5&&sections.some(s=>!s.figure.kind),id+' needs five worked sections including a custom experiment')
 assert([reading.title,reading.lesson,reading.url].every(filled)&&new URL(reading.url).protocol==='https:',id+' visual source')
 const labels=new Set(depth.flatMap(s=>s.art.map(f=>f.label)))
 for(const {heading,text,page,ref,figure,after} of sections){
   const key=id+' · '+heading
   assert([heading,text,ref].every(filled),key)
   assert(Number.isInteger(page)&&page>=1&&page<=inventory.pages,key+' page')
   const f=workedFigure(figure,key)
   assert(!labels.has(f.label),key+' duplicate control label')
   labels.add(f.label)
   const index=depth.length+1
   const refs=references(ref)
   depth.push({heading,text,page,ref,after,index,worked:true,art:[{...f,refs,anchor:'visual-'+index+'-1'}]})
 }
 return {...reading,label:reading.label??sections[0].figure.label}
}
