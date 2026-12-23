// Three-state diagrams. Positions are in the standard 640-unit illustration space.
;(()=>{
 const {rect:R,circle:C,text:T,path:P,line:L,arrow:A}=PI
 const ink='#202437',violet='#4f40b8',mint='#17a98f',coral='#ff8758',gold='#ffce61',sky='#5997ec'
 const white='#ffffff',paper='#ffffff',lav='#e4dbff',green='#cbf3e9',peach='#ffe0ce'
 const colors=[violet,coral,mint],wash=['#DCEBFF','#FFEBB8','#C9F1E6']
 const repeat=(n,draw)=>Array.from({length:n},(_,i)=>draw(i)).join('')
 const place=(art,x,y,k=1)=>'<g transform="translate('+x+' '+y+') scale('+k+')">'+art+'</g>'
 const size=(s,width,max=26)=>Math.min(max,Math.floor(width/(Array.from(s).reduce((n,c)=>n+(/[MW%@]/.test(c)?.98:/[ilI1., ]/.test(c)?.34:/[A-Z0-9]/.test(c)?.72:.61),0)||1)))
 const tag=(x,y,w,str,bg=white,color=ink)=>R(x-w/2,y-25,w,50,bg,14)+T(x,y+8,str,size(str,w-14),color,700)
 // Small original drawings used on both the illustrated covers and the guide figures.
 const line=d=>P(d,ink,4)
 const panel=(x,y,w,h,c=white,r=9)=>R(x,y,w,h,c,r,ink,4)
 const disk=(x,y,r,c=white)=>C(x,y,r,c,ink,4)
 const letter=(s,y=10)=>T(0,y,s,32,ink,800)
 const images={
   page:()=>panel(-34,-44,68,88)+R(-22,-31,28,11,violet,3)+repeat(4,i=>R(-22,-10+12*i,i===3?26:45,5,ink,2)),
   book:()=>P('M0 -24Q-24-42-50-31V32Q-22 22 0 39Q22 22 50 32V-31Q24-42 0-24Z',ink,4,white)+line('M0-24V38')+P('M-37-15L-13-10M-37 0L-13 5M-37 15L-13 20M13-10L37-15M13 5L37 0M13 20L37 15',violet,4),
   search:()=>line('M17 15L42 41')+P('M19 17L42 41',ink,17)+P('M19 17L42 41',coral,9)+disk(-9,-10,33,white)+P('M-27-8Q-26-26-9-28',sky,5),
   model:()=>panel(-44,-26,88,62,white,16)+line('M0-27V-39')+disk(0,-42,7,coral)+R(-33,-13,66,32,ink,12)+C(-15,2,6,green)+C(15,2,6,green)+P('M-8 26H8',violet,4),
   message:()=>P('M-45-28Q-45-36-34-36H34Q45-36 45-25V14Q45 26 30 26H0L-25 43V26H-34Q-45 26-45 15Z',ink,4,white)+repeat(3,i=>C(-20+i*20,-5,6,colors[i])),
   code:()=>panel(-48,-36,96,72,white)+line('M-48-17H48')+C(-35,-26,4,coral)+C(-21,-26,4,mint)+P('M-16-5L-32 8L-16 21M16-5L32 8L16 21M6-7L-6 23',violet,5),
   chip:()=>repeat(4,i=>L(-48,-24+i*16,48,-24+i*16,ink,4)+L(-24+i*16,-48,-24+i*16,48,ink,4))+panel(-36,-36,72,72,lav)+panel(-19,-19,38,38,violet,6),
   weights:()=>repeat(3,i=>L(-40,-25+i*25,40,-25+i*25,ink,5)+disk([14,-23,0][i],-25+i*25,10,[mint,gold,coral][i])),
   clock:()=>disk(0,0,41,white)+P('M0-24V0L19 13',violet,6)+C(0,0,5,ink),
   plot:()=>repeat(3,i=>panel(-38+i*28,30-[28,50,74][i],21,[28,50,74][i],[gold,violet,mint][i],4))+line('M-46 35H46'),
   score:()=>disk(0,0,42,white)+C(0,0,29,coral)+C(0,0,17,white)+C(0,0,8,coral)+line('M0 0L41 -41M27-41V-27H41'),
   network:()=>line('M-33-25L-33 25L34 0ZM-33-25L0 0L-33 25M0 0H34')+disk(-33,-25,11,lav)+disk(-33,25,11,lav)+disk(0,0,12,gold)+disk(35,0,12,mint),
   puzzle:()=>repeat(9,i=>panel(i%3*31-44,Math.floor(i/3)*31-44,26,26,[lav,mint,white,gold,white,violet,lav,gold,white][i],4)),
   lock:()=>P('M-23-4V-16A23 23 0 0 1 23-16V-4',ink,8)+panel(-36,-7,72,52,gold)+C(0,13,8,ink)+line('M0 12V28'),
   maths:()=>panel(-34,-46,68,92,white)+R(-23,-35,46,20,green,4)+repeat(9,i=>R(-23+i%3*17,-6+15*Math.floor(i/3),12,11,i===8?coral:violet,3)),
   answer:()=>disk(0,0,40,green)+P('M-21-1L-5 16L23-17',ink,7),
   question:()=>disk(0,0,40,gold)+letter('?'),
   cross:()=>disk(0,0,40,peach)+P('M-15-15L15 15M-15 15L15-15',ink,7),
   map:()=>P('M-48-30L-15-42L14-29L48-41V29L14 42L-15 29L-48 42Z',ink,4,green)+line('M-15-42V29M14-29V42')+P('M-35 20L-7-15L18 16L35-20',violet,6)+disk(35,-20,7,gold),
   photo:()=>panel(-45,-39,90,78,white)+C(22,-16,12,gold)+P('M-37 27L-9-13L11 12L21 1L37 27Z',ink,3,mint),
   bell:()=>P('M-17 29Q0 56 17 29M-39 25Q-29 15-29-7A29 29 0 0 1 29-7Q29 15 39 25Z',ink,4,gold)+disk(0,-40,6,coral),
   layers:()=>repeat(3,i=>place(P('M-46 0L0-24L46 0L0 24Z',ink,4,[violet,mint,white][i]),0,22-i*22)),
   pen:()=>P('M-42 42L-34 10L18-42L42-18L-10 34Z',ink,4,gold)+P('M-42 42L-34 10L-10 34Z',ink,4,white)+P('M7-31L18-42L42-18L31-7Z',ink,4,coral)+line('M-35 31L-31 35'),
   box:()=>P('M0-43L43-22V23L0 44L-43 23V-22Z',ink,4,gold)+P('M0 0L43-22V23L0 44Z',ink,4,coral)+line('M-43-22L0 0M-21-33L21-11V6'),
   coin:()=>disk(0,0,42,gold)+C(0,0,30,'none',coral,4)+letter('$'),
   stack:()=>repeat(3,i=>place(panel(-39,-32,78,23,[mint,white,lav][i],6)+C(-25,-20,4,violet),0,26*i-6)),
   science:()=>P('M-17-43H17M-12-43V-6L-40 32Q-42 42-28 42H28Q42 42 40 32L12-6V-43',ink,4,white)+P('M-29 32L-11 7Q0 0 11 7L29 32Z','none',0,mint)+C(-7,22,5,white)+C(7,13,3,white),
   star:()=>P('M0-45L15-16L47-10L24 13L28 45L0 29L-28 45L-24 13L-47-10L-15-16Z',ink,4,gold)
 }
 PI.icon=(kind,x,y,k=1)=>place((images[kind]||images.page)(),x,y,k)
 const lexicon=[
   ['question',/\?|ask|query|problem|unknown/],['cross',/wrong|miss|error|reject|fail|bad|false|no$|drop|lost|unsafe/],
   ['answer',/correct|pass|verified|right|true|yes|chosen|safe|accept|kept|keep|win|valid|match/],
   ['maths',/sum|math|calc|add|total|count|average|mean|tally|norm/],['plot',/score|metric|rate|accuracy|loss|eval|perf|benchmark|rank|ratio/],
   ['coin',/budget|cost|price|pay|fee|dollar|cash|bill/],['clock',/time|hour|speed|fast|slow|delay|wait|day|minute/],
   ['lock',/secure|private|safety|lock|block|policy|rule|refus/],['search',/search|find|inspect|detect|filter|scan|compare|lookup|retriev|check|look|review/],
   ['code',/test|code|patch|program|api|function|repo|tool|script/],['chip',/gpu|memory|cache|cpu|bit|byte|ram|device|compute|server/],
   ['weights',/scale|weight|tune|adapt|adjust|param|update|gradient|shift|gate|train|factor/],['layers',/layer|heads|expert|stack|batch|groups/],
   ['model',/model|bot|llm|gpt|agent|bert|llama|teacher|student/],['network',/hidden|attend|link|graph|node|tree|route|path|branch|joint|network/],
   ['photo',/image|pixel|photo|vision|visual|draw|picture|video/],['book',/story|novel|book|read|library|chapter|learn/],
   ['message',/answer|reply|chat|prompt|question|speak|output|response|token|sentence|word|dialog|say|vote/],['pen',/write|edit|draft|predict|guess|rewrite|generate|copy/],
   ['stack',/data|bank|store|index|save|load|log|database|chunk/],['page',/doc|paper|text|sample|report|source|list|note|passage|example|input|page|file|facts|context/],
   ['score',/goal|target|aim/],['puzzle',/game|puzzle|task|grid/],['star',/reward|gold|best|star/],['map',/map|trip|travel|place|position/],['science',/trial|lab|experiment/]
 ]
 PI.symbol=(s,fallback)=>lexicon.find(([,re])=>re.test(s.toLowerCase()))?.[0]||fallback
 PI.story=(step,{type,names,values,slide})=>{
   const s=step-1,x=[105,320,535]
   const sum=draw=>repeat(3,draw)
   const on=i=>i<=s?colors[i]:'#ccc6dc'
   const bg=i=>i<=s?wash[i]:'#efedf7'
   const active=(i,art)=>i===s?'<g class="checkpoint">'+art+'</g>':art
   const label=(i,X,Y,w=190)=>active(i,tag(X,Y,w,names[i],i===s?ink:bg(i),i===s?white:ink))
   let art=R(0,0,640,280,paper,20)
   const detail=PI.mechanism?.(slide,s)
   if(detail)return art+detail
   if(slide==='5-5'){type='bars';values=[256,2000,8000]}
   if(slide==='98-4'){type='bars';values=[546,448,198]}
   if(slide==='15-6'){type='bars';values=[39,4,2]}
   if(['24-3','30-7','31-1','32-4','61-5','64-2','78-5','82-5','88-1'].includes(slide))type='flow'
   if(['53-1','54-2','60-5','66-7','67-2','70-7','83-8','85-3','86-1','95-2','95-7'].includes(slide))type='fork'
   if(slide==='76-4')type='stack'
   if(slide==='48-7')type='loop'
   if(slide==='85-6'||slide==='56-7'||slide==='53-7'||slide==='59-7')type='stack'
   if(slide==='14-2'||slide==='14-5'||slide==='62-7')type='route'
   if(slide==='100-1'||slide==='100-2')type='reflection'
   if(slide==='10-5')type='confidence'
   // Text and vectors occupy fixed positions. Opening a checkpoint reveals
   // only the labels or edges that belong to that stage.
   const block=(i,X,Y,w=184,h=72,str=names[i])=>active(i,
     R(X-w/2,Y-h/2,w,h,bg(i),5,i===s?violet:ink,i===s?3.5:1.7)+
     T(X,Y+7,str,size(str,w-14,22),ink,700))
   const link=(x,y,X,Y,i)=>i>s?'':A(x,y,X,Y,ink,2.2)
   const row=(y,items,focus,caption)=>{
     const units=items.map(a=>a.length+3)
     const scale=602/units.reduce((a,b)=>a+b,0)
     let x=19
     return T(19,y-18,caption,19,'#555f75',600,'start')+items.map((word,j)=>{
       const w=units[j]*scale
       const fill=focus.includes(j)?'#ffebb8':'#dcebff'
       const cell=R(x,y,w-5,50,fill,5,ink,1.65)+T(x+(w-5)/2,y+32,word,size(word,w-11,21),ink,700)
       x+=w
       return cell
     }).join('')
   }
   if(slide==='16-1'){
     const cells=(n,y)=>repeat(n,i=>R(32+i*146,y,138,50,i?'#ffebb8':'#dcebff',5,ink,1.7)+T(101+i*146,y+32,'100M',22))
     return art+T(32,45,'Distinct positions · 100M',23,ink,700,'start')+cells(1,62)+
       T(32,164,'Token visits · '+[0,100,400][s]+'M',23,ink,700,'start')+cells([0,1,4][s],181)+
       (s===2?T(395,262,'Three repeated passes · 300M',20):'')
   }
   if(slide==='3-1'){
     const words=['the','train','left','before','noon']
     return art+row(58,words.map((w,i)=>i>[1,3,4][s]?'…':w),s===2?[4]:[], 'Available text')+
       link([175,406,556][s],110,[175,406,556][s],155,0)+
       block(s,320,197,570,72,['Read the subject','Predict the word after “before”','Observed next word → noon'][s])
   }
   if(slide==='3-2')return art+
     row(58,['Start','Before noon','Sep',s>0?'Morning':'…','End'],[[1],[3],[4]][s],'Premise and hypothesis · shortened')+
     (s===2?link(563,108,563,164,2)+block(2,416,201,395,72,'Classifier → entails'):'')
   if(slide==='3-4')return art+block(0,156,44,205,50,'Token vector')+block(0,478,44,227,50,'Position vector')+
     P('M156 69V92H478V69',ink,2)+C(320,92,16,white,ink,2)+T(320,99,'+',24)+link(320,108,320,133,1)+
     block(1,320,160,318,52,'12 masked decoder blocks')+link(320,186,320,214,2)+block(2,320,240,270,50,'End marker state')
   if(slide==='4-2')return art+
     row(55,s===0?['the','A','arrives','at','platform','five']:['the','A','arrives','at','B'],s===0?[1]:[1,4],'Encoder input · replace the spans')+
     (s===2?row(187,['A','morning','train','B','platform','five','C'],[0,3,6],'Decoder target · recover the spans'):row(187,['morning','train','platform','five'],s===0?[0,1]:[0,1,2,3],'Words at the two locations'))
   if(slide==='5-1')return art+
     row(51,['the',s===2?'[MASK]':'ferry','leaves','from','the',s===1?'[MASK]':'north','pier'],s===0?[]:[s===2?1:5],['Original notice','Visit A','Visit B'][s])+
     (s?link(s===1?486:124,101,s===1?486:124,164,1)+block(s,320,200,480,70,s===1?'Training target · north':'Training target · ferry'):T(320,193,'Choose a position to hide',24))
   switch(type){
   case 'confidence':
     art+=repeat(10,j=>C(77+54*j,94,21,j<8?colors[s]:white,ink,3))+
       T(320,164,['Proposed confidence · 80%','Example · 8 of 10 correct','8 ÷ 10 = 80%'][s],26,ink,700)+sum(i=>label(i,x[i],226))
     break
   case 'reflection':{
     const training=slide==='100-1'
     const cells=training?s===0?[2]:[3,7]:[7,10]
     const c=training?s===0?'#d94956':sky:mint
     const board=(X,result)=>repeat(16,j=>{
       const r=j>>2,k=j%4,copy=cells.includes(4*k+r)
       const filled=(!result||training||s>0)&&(cells.includes(j)||result&&copy)
       return R(X+k*42,21+r*42,39,39,filled?c:r===k?lav:'#e7e9f1',5)
     })
     art+=board(78,false)+board(398,true)+A(272,102,365,102,ink,4)+
       (s===2?P('M399 22l164 164',ink,2):'')+sum(i=>label(i,x[i],233))
     break
   }
   case 'clockwork':
     art+=sum(i=>{
       const X=x[i],Y=103
       const arrow=A(X,Y,X+[48,0,-48][i],Y+[0,-48,0][i],on(i),6)
       return C(X,Y,74,white,on(i),4)+repeat(12,j=>place('<g transform="rotate('+30*j+')">'+L(0,-60,0,-66,ink,3)+'</g>',X,Y))+
         (i<=s?arrow+C(X,Y,7,ink):'')+label(i,X,224)
     })
     break
   case 'ruler':
     art+=sum(i=>{
       const Y=54+i*83,num=i===0?8:16
       return R(14,Y-24,383,48,bg(i),8)+L(28,Y-19,380,Y-19,ink,3)+
          repeat(num+1,j=>L(28+352*j/num,Y-19,28+352*j/num,Y+(j%2?0:12),i===2&&j===1?coral:ink,3))+
          (i<=s?A(28,Y+17,28+352/num,Y+17,on(i),4):'')+label(i,519,Y,199)
     })
     break
   case 'truncate':
     art+=sum(i=>{
       return (i!==1||s===1?R(x[i]-89,34,178,132,i===1?peach:lav,14,on(i),3)+
           repeat(4,j=>R(x[i]-70,54+26*j,130-j%2*40,12,i===1?coral:violet,6)):'')+
           (i===1&&s===2?P('M276 58L364 146M364 58L276 146',coral,9):'')+label(i,x[i],221)
     })
     break
   case 'tile':
     art+=repeat(16,i=>{
       const j=i%4,r=Math.floor(i/4)
       const c=j<2&&r<2&&s===2?mint:r<2&&s===0?violet:j<2&&s===1?coral:lav
       return R(70+j*55,36+r*55,48,48,c,7)
     })+sum(i=>label(i,471,60+80*i,234))
     break
   case 'bars':{
     const max=Math.max(...values)
     art+=L(20,200,620,200,ink,3)+sum(i=>{
       const h=values[i]/max*145
       return (i<=s?active(i,R(x[i]-58,200-h,116,h,colors[i],6)+T(x[i],188-h,String(values[i]),25,ink,700)):'')+label(i,x[i],241)
     })
     break
   }
   case 'grid':{
     const masks={
      '4-4':(i,j)=>s===0||s===1&&i>=j||s===2&&(j<3||i>=j),
      '20-1':(i,j)=>s===0?i===3&&j===1:i===s+2&&j<=i&&j>i-3,
      '20-4':(i,j)=>s===0?j<2:s===1?i>=2&&j>=2&&j<=i:i>=2&&j<=i&&j>i-3,
      '28-2':(i,j)=>s===0||s===1&&i<2||s===2&&i>=2,
      '28-4':(i,j)=>s===0?i<2:s===1?j<2:i===1,
      '16-5':(i,j)=>s===0?i===j&&j===2:s===1?j===2:true
     }
     const mask=masks[slide]
     if(mask){
       art+=repeat(25,i=>{
         const j=i%5,r=Math.floor(i/5)
         return R(74+j*48,21+r*48,42,42,mask(r,j)?colors[s]:'#e7e4f4',8)
       })+sum(i=>label(i,480,60+80*i,234))
       break
     }
   }
   case 'stack':
   {
     // These panels compare three named settings. A link between rows
     // would imply that one produces the next.
     art+=sum(i=>block(i,340,52+i*88,470,64)+T(58,59+i*88,'0'+(i+1),22,i===s?violet:ink,600))
     break
   }
   case 'fork':
   case 'merge':{
     const merge=type==='merge',hub=merge?2:0
     const cx=merge?490:150,other=640-cx
     art+=block(hub,cx,140,256,82)
     for(const [j,i] of (merge?[0,1]:[1,2]).entries()){
       const y=70+j*140
       art+=block(i,other,y,256,82)
       if((merge?2:i)<=s)art+=P(merge?'M278 '+y+'H320V140':'M278 140H320V'+y,ink,2)+link(320,merge?140:y,360,merge?140:y,0)
     }
     if(s>=(merge?2:1))art+=C(320,140,4,ink)
     break
   }
   case 'loop':
     art+=link(194,114,229,114,1)+link(410,114,445,114,2)
     art+=sum(i=>block(i,x[i],114,178,76))
     if(s===2)art+=P('M535 152V218H105',ink,2)+link(105,218,105,154,2)
     break
   case 'tokens':
   case 'tree':
   case 'filter':
   case 'search':
   case 'route':
   case 'flow':
     art+=sum(i=>{
       const y=46+i*94
       return T(68,y+7,'0'+(i+1),22,i===s?violet:ink)+block(i,340,y,432,62)+
        (i===2?'':link(340,y+31,340,y+61,i+1))
     })
     break
   default:throw Error('Unknown illustration '+type)
   }
   return art
 }
})()
