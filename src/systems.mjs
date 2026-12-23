// The larger view gives the four-block calculation its place in a system.
// A panel shares its link targets with the section return navigation.
export function system(p,{path,dot,text,reference,ink,violet,blue,model,op,result}){
 const targets=new Map()
 const box=(x,y,w,label,color,n,focus=false,h=48)=>{
   if(n&&!targets.has(n))targets.set(n,label)
   const shape='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="5" fill="'+color+'" stroke="'+(focus?violet:ink)+'" stroke-width="'+(focus?3:1.65)+'"/>'+text(x+w/2,y+h/2+6,label,17,true)
   return n?'<a href="#step-'+n+'">'+shape+'</a>':shape
 }
 const link=(x,y,X,Y)=>path('M'+x+' '+y+'L'+X+' '+Y)
 const times=(n,draw)=>Array.from({length:n},(_,i)=>draw(i)).join('')
 const panel=(title,height,art,caption,fig,page)=>{
   const src=PI.escape(reference(p,{page}))
   const html='<h2>'+title+'</h2><p class="map-hint">Scroll across to follow the full diagram →</p>'+
    '<div class="parent-map" tabindex="0" role="region" aria-label="'+title+'"><svg viewBox="0 0 840 '+height+'" role="group" aria-label="Open a component to read its explanation">'+art+'</svg></div>'+
    '<p class="map-caption">'+caption+' <a href="'+src+'" target="_blank" rel="noopener">Figure '+fig+' · p. '+page+' ↗</a></p>'
   return {html,targets}
 }
 switch(p.id){
 case 'gqa':{
   const pair=(x,count)=>{
     const left=count===4
     const n=left?1:2
     return text(x+192,28,left?'Multi-head attention':'Grouped-query attention',19,true)+
      times(count,i=>{
       const X=x+i*384/count
       return box(X,54,384/count-8,'KV '+(i+1),blue,n,!left)
      })+
      times(4,i=>{
       const X=x+44+i*96
       return box(X-44,166,88,'Q '+(i+1),model,n)+
        (left?link(X,102,X,165):path('M'+(x+92+Math.floor(i/2)*192)+' 102V132H'+X+'V165'))
      })+(left?'':dot(x+92,132)+dot(x+284,132))
   }
   return panel('Which heads can reuse the same pair?',232,pair(12,4)+pair(452,2),
    'Each arrow brings a key and value to a query head for one stored position. On the right, Q1 and Q2 both read KV1. Q3 and Q4 both read KV2. The queries can still give different scores to the same word.',2,2)
 }
 case 'vit':{
   const grid=times(196,i=>{
     const x=i%14,y=Math.floor(i/14)
     const selected=x===8&&y===5
     return '<rect x="'+(12+x*12)+'" y="'+(44+y*12)+'" width="12" height="12" fill="'+(selected?violet:blue)+'" stroke="'+ink+'" stroke-width=".65"/>'
   })
   return panel('Where do 197 rows come from?',260,
    text(96,26,'224 × 224 image',17,true)+'<a href="#step-1" aria-label="Fourteen by fourteen patches">'+grid+'</a>'+
    text(96,238,'14 × 14 patches',17,true)+link(180,128,222,128)+
    box(223,104,182,'Project each patch',model,2,true)+
    box(439,15,182,'Class token',blue,1)+
    path('M405 128H438')+box(439,104,182,'196 patch rows',blue,1)+
    path('M621 39H736V103')+link(621,128,645,128)+box(646,104,182,'Add positions',op,3)+
    link(737,152,737,197)+box(646,198,182,'Encoder',model,4)+
    link(646,222,593,222)+box(390,198,202,'Read class row',result,5),
    'The violet square marks one patch location. Each square contains 16 × 16 pixels. One learned class token joins the 196 projected patches before the encoder. The example below shrinks a single patch to four grayscale values.',1,3)
 }
 case 'mixtral':{
   const experts=times(8,i=>{
     const x=14+102*i
     return box(x,124,94,'Expert '+String.fromCharCode(65+i),i<2?model:'#F1F3F8',3,i<2)
   })
   return panel('Which of the eight experts run?',270,
    box(14,10,200,'Token row',blue,1)+link(214,34,272,34)+box(273,10,268,'Router · select two',op,1)+
    path('M405 58V88H61V123')+dot(163,88)+path('M163 88V123')+experts+
    path('M61 172V231H282')+path('M163 172V231',false)+dot(163,231)+
    box(283,207,244,'Weighted sum',op,2)+link(527,231,578,231)+box(579,207,243,'Token update',result,2),
    'The router chooses two destinations for the token row. The selected experts each process the row and their outputs are weighted before addition. The six gray experts are available for other tokens. Expert letters are illustrative.',1,2)
 }
 case 'mamba':{
   return panel('What survives two more words?',250,
    box(10,13,220,'Stored gate feature',blue,1)+box(310,13,220,'Filler word 1',blue,2)+box(610,13,220,'Filler word 2',blue,2)+
    times(3,i=>link(120+i*300,61,120+i*300,108))+
    box(10,109,220,'State · 7',model,1)+box(310,109,220,'7 × 0.9 = 6.3',model,2,true)+box(610,109,220,'6.3 × 0.9 = 5.67',model,2)+
    link(230,133,309,133)+link(530,133,609,133)+
    link(720,157,720,192)+box(610,193,220,'Read current state',result,3),
    'Unroll the loop for two words. With no new write and a fixed retention of 0.9, the feature keeps 81% of its original value. The real model can change its selection with the input. The numbers here represent one invented coordinate.',1,3)
 }
 case 'lora':{
   return panel('How narrow is the trainable path?',237,
    box(9,85,130,'Input x',blue,1)+path('M139 109H175V37H231')+dot(175,109)+path('M175 109V181H231')+
    box(232,13,358,'Frozen matrix W₀',model,1)+box(232,157,149,'A · 2 to 1',op,2,true)+
    link(381,181,440,181)+box(441,157,149,'B · 1 to 2',op,2,true)+
    path('M590 37H672V84')+path('M590 181H672V134')+
    box(632,85,80,'Add',op,2)+link(712,109,748,109)+box(749,85,82,'y',result,4)+
    text(409,115,'One intermediate coordinate',17,true,violet),
    'Both paths receive the same x. In the lower path A compresses two coordinates to one, then B expands back to two. Only these two factors train here. The illustration sets the adapter scale to one.',1,1)
 }
 default:return {html:'',targets}
 }
}
