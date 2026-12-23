// The opening diagram, library cover and section landmarks share one graph.
import {addLesson} from './beginner.mjs'
import fs from 'node:fs'
import assert from 'node:assert/strict'
import {reference,workType} from './depth.mjs'
import './graphics.js'
import {system} from './systems.mjs'
const esc=PI.escape
const ink='#202437',violet='#4F40B8',blue='#DCEBFF',model='#E6E1FF',op='#FFEBB8',result='#C9F1E6'
const roles={
  chain:[blue,model,op,result],fork:[blue,model,model,result],choice:[blue,model,model,result],join:[blue,blue,op,result],
  span:[blue,blue,model,result],adversarial:[blue,model,model,result],update:[blue,model,op,result],loop:[blue,model,op,result],compare:[blue,result,blue,result],transfer:[blue,model,blue,result]
}
const directory=new URL('../architecture/',import.meta.url)
export const maps=new Map()
for(const file of fs.readdirSync(directory).filter(name=>name.endsWith('.json'))){
  const id=file.slice(0,-5),data=JSON.parse(fs.readFileSync(new URL(file,directory),'utf8'))
  const {title,kind,caption,labels,details,steps}=data
  assert(roles[kind]&&title?.trim()&&caption?.trim(),id+' diagram')
  for(const words of [labels,details])assert(words?.length===4&&words.every(w=>w.trim()),id+' labels')
  assert(steps?.length===4&&steps.every(v=>Number.isInteger(v)?v>0:/^paper-[1-9]\d*$/.test(v)||id==='diffusion'&&/^[a-z]+$/.test(v)),id+' targets')
  if(data.extra){
    assert(kind==='fork'&&data.extra.label&&data.extra.detail&&data.extra.step,id)
    labels.splice(3,0,data.extra.label)
    details.splice(3,0,data.extra.detail)
    steps.splice(3,0,data.extra.step)
  }
  maps.set(id,data)
}
const target=v=>typeof v==='number'?'step-'+v:v
const slug=i=>String(i+1).padStart(2,'0')
const path=(d,tip=true)=>'<path d="'+d+'" stroke="'+ink+'" fill="none" stroke-linejoin="round" stroke-width="1.85"'+(tip?' marker-end="url(#tip)"':'')+'/>'
const dot=(x,y)=>'<circle cx="'+x+'" cy="'+y+'" r="3.5" fill="'+ink+'"/>'
const text=(x,y,value,size,bold=false,fill=ink)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-weight="'+(bold?700:400)+'" fill="'+fill+'" font-size="'+size+'">'+esc(value)+'</text>'
const arrow='<defs><marker id="tip" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10Z" fill="'+ink+'"/></marker></defs>'

// Keep the same reading order on narrow screens. A split remains a split,
// and a return line always bypasses the forward edge.
function layout({kind,bridge,extra},small){
 if(extra&&small)return {w:280,h:632,pos:[[235,54],[235,184],[235,316],[235,448],[235,578]],
   lines:path('M95 54H48V448H94')+path('M48 184H94')+path('M48 316H94')+dot(48,184)+dot(48,316)+
   path('M375 184H422V578H376')+path('M375 316H422M375 448H422',false)+dot(422,316)+dot(422,448)}
 if(extra)return {w:230,h:352,pos:[[122,176],[420,56],[420,176],[420,296],[718,176]],lines:
   path('M237 176H304')+dot(270,176)+path('M270 176V56H304')+path('M270 176V296H304')+path('M535 176H602')+path('M535 56H570V296H535',false)+dot(570,176)}

 if(kind==='choice'){
   const frame=layout({kind:'fork'},small)
   frame.lines+=text(small?235:420,small?143:126,'or',17,true,violet)
   return frame
 }
 if(kind==='span'){
   const a=small?116:186,b=small?354:654,mid=(a+b)/2,w=small?218:316
   const box=(x,y,width,value,color)=>'<rect x="'+(x-width/2)+'" y="'+y+'" width="'+width+'" height="52" fill="'+color+'" rx="5" stroke="'+ink+'" stroke-width="1.65"/>'+text(x,y+32,value,17,true)
   return {w,h:548,pos:[[a,54],[b,54],[mid,260],[mid,494]],lines:
    path('M'+a+' 102V133')+path('M'+b+' 102V133')+box(mid,134,small?440:700,'[CLS]  question  [SEP]  passage  [SEP]',blue)+
    path('M'+mid+' 186V211')+path('M'+mid+' 308V330H'+a+'V359')+path('M'+mid+' 330H'+b+'V359')+dot(mid,330)+
    box(a,360,w,'Start · “the”  1.7',op)+box(b,360,w,'End · “bank”  2.0',op)+
    path('M'+a+' 412V428H'+mid+'V445')+path('M'+b+' 412V428H'+mid,false)+dot(mid,428)}
 }
 if(kind==='adversarial'){
   const a=small?110:210,b=small?360:630,w=small?204:312
   const mid=(a+b)/2
   return {w,h:430,pos:[[a,56],[a,196],[b,196],[a,374]],lines:
     path('M'+a+' 104V147')+path('M'+(a+w/2)+' 196H'+(b-w/2-1))+
     path('M'+b+' 244V284H'+(a+52)+'V245')+text(mid+30,308,bridge,16,true,violet)+
     path('M'+a+' 244V325')+'<rect x="'+(b-w/2)+'" y="8" width="'+w+'" height="96" rx="5" fill="'+blue+'" stroke="'+ink+'" stroke-width="1.65"/>'+
     text(b,51,'Real cards',18,true)+text(b,78,'Judge’s turn only',16)+path('M'+b+' 104V147')}
 }
 const pair=['transfer','compare'].includes(kind)
 if(pair){
   const gap=kind==='transfer'?80:24, y=104+gap
   const x=small?112:178,X=small?358:662,w=small?208:320
   const row=t=>path('M'+(x+w/2)+' '+t+'H'+(X-w/2-1))
   const link=kind==='transfer'?path('M'+X+' 100V'+(y+3))+text(X-(small?97:112),y-36,bridge||'reuse weights',16,true,violet):''
   return {w,h:y+104,pos:[[x,52],[X,52],[x,y+52],[X,y+52]],lines:row(52)+row(y+52)+link}
 }
 if(small){
   if(kind==='fork')return {w:212,h:392,pos:[[235,52],[117,196],[353,196],[235,340]],
    lines:path('M235 100V124H117V147')+path('M235 124H353V147')+dot(235,124)+path('M117 244V268H235V291')+path('M353 244V268H235',false)+dot(235,268)}
   if(kind==='join')return {w:212,h:380,pos:[[117,52],[353,52],[235,196],[235,328]],
    lines:path('M117 100V124H235V147')+path('M353 100V124H235',false)+dot(235,124)+path('M235 244V279')}
   const x=['update','loop'].includes(kind)?186:235
   return {w:314,h:500,pos:[52,184,316,448].map(y=>[x,y]),lines:[100,232,364].map(y=>path('M'+x+' '+y+'v35')).join('')+
    (kind==='update'?path('M343 448H380V184H344')+'<g transform="translate(410 316) rotate(-90)">'+text(0,0,bridge,16,true)+'</g>':kind==='loop'?path('M343 316H380V184H344')+'<g transform="translate(410 250) rotate(-90)">'+text(0,0,bridge||'repeat',16,true)+'</g>':'')}
 }
 if(kind==='fork')return {w:230,h:240,pos:[[122,120],[420,56],[420,184],[718,120]],
   lines:path('M237 120H270V56H304')+path('M270 120V184H304')+dot(270,120)+path('M535 56H570V120H602')+path('M535 184H570V120',false)+dot(570,120)}
 if(kind==='join')return {w:230,h:240,pos:[[122,56],[122,184],[420,120],[718,120]],
   lines:path('M237 56H270V120H304')+path('M237 184H270V120',false)+dot(270,120)+path('M535 120H602')}
 return {w:184,h:['update','loop'].includes(kind)?174:118,pos:[99,313,527,741].map(x=>[x,59]),
   lines:[191,405,619].map(x=>path('M'+x+' 59h29')).join('')+
    (kind==='update'?path('M741 107V142H313V108')+text(527,165,bridge,16,true):kind==='loop'?path('M527 107V142H313V108')+text(420,165,bridge||'repeat',16,true):'')}
}

function fit(value,width,max){
 const units=Array.from(value).reduce((n,c)=>n+(/[W@M%]/.test(c)?1:/[liI.,’‘ ]/.test(c)?.31:/[A-Z0-9]/.test(c)?.7:.59),0)
 return Math.min(max,Math.floor((width-14)/units))
}
function diagram(data,small=false){
 const {kind,labels,details,steps}=data
 const {w,h,pos,lines}=layout(data,small)
 const blocks=pos.map(([x,y],i)=>{
   const title=labels[i],value=details[i]
   return '<a href="#'+target(steps[i])+'" aria-label="'+esc(slug(i)+' · '+title+' · '+value+'. Open explanation')+'">'+
     '<rect x="'+(x-w/2)+'" y="'+(y-48)+'" width="'+w+'" height="96" fill="'+(data.extra?[blue,model,model,model,result]:roles[kind])[i]+'" rx="5" stroke="'+ink+'" stroke-width="1.65"/>'+
     '<text class="block-no" x="'+x+'" y="'+(y-22)+'" text-anchor="middle" fill="'+violet+'">'+slug(i)+'</text>'+
     text(x,y+4,title,fit(title,w,18),true)+text(x,y+29,value,fit(value,w,16))+'</a>'
 }).join('')
 const key=small?'narrow':'wide'
 return '<svg viewBox="0 0 '+(small?470:840)+' '+h+'" class="route-'+key+'" role="group" aria-label="Open a block to read its explanation">'+lines+blocks+'</svg>'
}
function walkthrough({kind,labels,details,steps,bridge}){
 const [a,b,c,d,e]=labels.map((label,i)=>'<a href="#'+target(steps[i])+'">'+esc(label)+'</a> ('+esc(details[i])+')')
 return {
  chain:a+' leads to '+b+', then '+c+'. The last stage is '+d+'.',
  join:a+' and '+b+' meet at '+c+'. Follow the result to '+d+'.',
  choice:'Start at '+a+'. Choose one path through '+b+' or '+c+'. Follow the selected path to '+d+'.',
  fork:a+' feeds '+b+(e?', '+c+' and '+d:' and '+c)+'. The paths come together at '+(e||d)+'.',
  span:a+' and '+b+' share one sequence, with a classification marker and two separators. '+c+' sends each passage row to two scorers. “The” gets 1.7 as a start and “bank” gets 2.0 as an end. Add scores only for ordered pairs. '+d+'.',
  update:a+' leads to '+b+', then '+c+'. The result, '+d+', feeds back into '+b+' (“'+esc(bridge)+'”).',
  adversarial:a+' enters the '+b+'. The '+c+' learns from its drawings and real cards. Feedback goes back to the generator during training. For a '+d+' use the trained generator alone.',
  loop:a+' leads to '+b+', then '+c+'. The return path carries “'+esc(bridge||'repeat')+'” back to '+b+'. The exit leads to '+d+'.',
  compare:'First trace '+a+' to '+b+'. Compare that with '+c+' leading to '+d+'.',
  transfer:'First trace '+a+' to '+b+'. On the second path, '+c+' leads to '+d+'. The connecting arrow reads “'+esc(bridge||'reuse weights')+'”.'
 }[kind]
}
export function addMap(html,p){
 const data=maps.get(p.id)
 assert(data,p.id+' missing architecture')
 const {title,caption,steps,labels,page}=data
 const source=page?reference(p,{page}):p.source
 const ref=page?'PDF p. '+page:'Source '+workType(p)
 const parent=p.id==='attention'
   ?{html:transformer(),targets:new Map([[1,'Languages'],[2,'Embedding + position'],[3,'Self-attention'],[8,'Feed-forward'],[9,'Decoder attention'],[11,'Next word']])}
   :system(p,{path,dot,text,reference,ink,violet,blue,model,op,result})
 const diagramNav='<div id="architecture" role="region" aria-labelledby="route-title">'+
  '<div class="map-meta"><span>Overview</span><a href="'+esc(source)+'" target="_blank" rel="noopener">'+ref+' ↗</a></div>'+
  parent.html+
  '<h2 id="route-title">'+esc(title)+'</h2>'+
  '<svg width="0" height="0" aria-hidden="true" style="position:absolute">'+arrow+'</svg>'+
  '<label class="map-zoom"><input type="checkbox" aria-controls="map-art"> Enlarge diagram</label>'+
  '<div id="map-art" tabindex="0" class="map-graph" role="region" aria-label="Diagram with links to the guide">'+diagram(data)+diagram(data,true)+'</div>'+
  '<p class="map-caption">'+esc(caption)+'</p><div class="map-key">Choose a block to open its explanation.</div>'+
  '<details><summary>Read the diagram in words</summary><p>'+walkthrough(data)+'</p></details></div>'
 for(const id of new Set([...steps,...parent.targets.keys()].map(target))){
   const match=new RegExp('(<section[^>]* id="'+id+'"[^>]*>\\s*<h2>[^<]+</h2>)')
   assert(match.test(html),p.id+' missing architecture destination '+id)
   const names=steps.map((s,i)=>target(s)===id?slug(i)+' '+esc(labels[i]):'').filter(Boolean)
   if(!names.length)names.push(esc(parent.targets.get(Number(id.slice(5)))))
   html=html.replace(match,head=>head+'<a href="#architecture" class="map-back">'+(id.startsWith('paper-')?'↑':'↓')+' Diagram &nbsp; / &nbsp; '+names.join(' · ')+'</a>')
 }
 // The raw diffusion pilot gets its evidence section during the full build.
 const boundary=p.id==='diffusion'&&!html.includes('<div id="inside"')?'<section id="check"':'<div id="inside"'
 assert(html.includes(boundary),p.id+' missing guide boundary')
 const next='<div class="next-reading"><b>Ready to try it?</b><a href="#check">Final challenge ↓</a><a href="#inside">Explore the evidence ↓</a></div>'
 return addLesson(html,p.id,workType(p))
   .replace(boundary,()=>diagramNav+next+boundary)
}

// A complete parent diagram keeps the example in the attention head grounded
// in the two stacks. All links stay usable in a static copy of the guide.
function transformer(){
 const block=(x,y,w,label,color,n,focus=false)=>'<a href="#step-'+n+'">'+
   '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="46" rx="5" fill="'+color+'" stroke="'+(focus?violet:ink)+'" stroke-width="'+(focus?3:1.65)+'"/>'+
   text(x+w/2,y+29,label,17,true)+'</a>'
 const panel=(x,label)=>'<rect x="'+x+'" y="134" width="332" height="220" rx="7" fill="#F6F7FC" stroke="#ACB2C5"/>'+text(x+166,162,label,17,true)
 return '<h2>Where do the two languages meet?</h2><p class="map-hint">Scroll across for the German decoder →</p><div class="parent-map" tabindex="0" role="region" aria-label="Transformer architecture. Scroll across for the decoder.">'+
   '<svg viewBox="0 0 840 452" role="group" aria-label="Open a layer in the encoder or decoder">'+
   block(5,6,332,'New laws make voting more difficult',blue,1)+block(503,6,332,'Start · Neue Gesetze machen',blue,1)+
   path('M171 48V69')+path('M669 48V69')+
   block(5,70,332,'Embedding + position',blue,2)+block(503,70,332,'Embedding + position',blue,2)+
   path('M171 112V133')+path('M669 112V133')+panel(5,'Encoder layer × 6')+panel(503,'Decoder layer × 6')+
   block(20,181,302,'Self-attention',model,3,true)+path('M171 223V289')+block(20,290,302,'Feed-forward',op,8)+
   block(518,181,302,'Masked self-attention',model,9)+path('M669 223V235')+block(518,236,302,'Cross-attention',model,9)+
   path('M669 278V289')+block(518,290,302,'Feed-forward',op,8)+
   path('M171 332V390H420V257H517')+text(286,380,'Encoded rows',16,true)+text(422,243,'Keys + values',16,true)+
   path('M669 332V368')+block(520,369,195,'Linear + softmax',op,11)+path('M715 390H744')+block(745,369,90,'das',result,11)+
   '<path d="M20 202H2V432H162" stroke="'+violet+'" stroke-dasharray="5 5" fill="none" stroke-width="2"/>'+
   '<a href="#route-title">'+text(333,438,'Inside one encoder head ↓',17,true,violet)+'</a></svg></div>'+
   '<p class="map-caption">The encoder reads all six English words. Its final rows supply keys and values to each decoder layer. Masked self-attention reads “Neue Gesetze machen” and supplies the query for cross-attention. The decoder scores “das” next. The dashed line opens one encoder head below. For clarity, the drawing leaves out the <a href="#step-8">residual paths and normalization</a> around each sublayer. <a href="https://arxiv.org/pdf/1706.03762v5#page=3">Figure 1 · p. 3 ↗</a></p>'
}

// Small covers show the same branching and feedback as the reading view.
// Keep the separate three-frame everyday example for hover and playback.
export function poster(id){
 const data=maps.get(id)
 const {labels,kind,extra,bridge}=data
 let pos,w=172,h=52,lines=''
 switch(kind){
  case 'adversarial':
   pos=[[114,50],[326,50],[114,150],[326,150]]
   lines=path('M200 50H239')+path('M326 76V123')+path('M271 76V94H114V123')+path('M190 124V112H290V77')
   break
  case 'update':
  case 'chain':
  case 'loop':
   pos=[[114,50],[326,50],[326,150],[114,150]]
   lines=path('M200 50H239')+path('M311 76V123')+path('M240 150H201')
   if(kind==='update')lines+=path('M114 124V100H274V77')+text(152,95,bridge,fit(bridge,248,15),true,violet)
   if(kind==='loop')lines+=path('M342 124V77')+text(390,104,'repeat',14,true)+text(158,104,bridge,fit(bridge,264,15),true,violet)
   break
  case 'transfer':
  case 'compare':
   pos=[[114,50],[326,50],[114,150],[326,150]]
   lines=path('M200 50H239')+path('M200 150H239')
   if(kind==='transfer')lines+=path('M326 76V123')+text(220,106,bridge||'reuse weights',15,true,violet)
   break
  case 'span':
  case 'join':
   w=121;h=70
   pos=[[68,53],[68,147],[219,100],[370,100]]
   lines=path('M129 53H144V100H158')+path('M129 147H144V100',false)+dot(144,100)+path('M280 100H309')
   break
  case 'choice':
  case 'fork':
   w=121;h=extra?50:70
   pos=extra?[[68,100],[219,36],[219,100],[219,164],[370,100]]:[[68,100],[219,53],[219,147],[370,100]]
   lines=path('M129 100H144',false)+dot(144,100)+path('M295 100H309')+dot(295,100)
   if(kind==='choice')lines+=text(219,105,'or',15,true,violet)
   for(const [,y] of pos.slice(1,-1))lines+=path('M144 100V'+y+'H158')+path('M280 '+y+'H295V100',false)
   break
 }
 const blocks=pos.map(([x,y],i)=>{
   const color=(extra?[blue,model,model,model,result]:roles[kind])[i]
   const words=labels[i].split(' ')
   let lines=[labels[i]]
   if(fit(labels[i],w,19)<16&&words.length>1){
    lines=words.slice(1).map((_,j)=>[words.slice(0,j+1).join(' '),words.slice(j+1).join(' ')])
      .sort((a,b)=>Math.max(...a.map(s=>s.length))-Math.max(...b.map(s=>s.length)))[0]
   }
   const size=Math.min(19,...lines.map(s=>fit(s,w,19)))
   return '<rect x="'+(x-w/2)+'" y="'+(y-h/2)+'" rx="5" width="'+w+'" height="'+h+'" stroke="'+ink+'" stroke-width="1.65" fill="'+color+'"/>'+
     lines.map((s,j)=>text(x,y+size*.34+(j-(lines.length-1)/2)*21,s,size,true)).join('')
 }).join('')
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 200" font-family="Arial,sans-serif" role="img" aria-label="'+esc(data.title)+'">'+arrow+
   '<rect width="440" height="200" fill="#F5F7FC"/>'+lines+blocks+'</svg>'
}
