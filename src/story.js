// Three-state diagrams. Positions are in the standard 640-unit illustration space.
;(()=>{
 const {rect:R,circle:C,text:T,path:P,line:L,arrow:A}=PI
 const ink='#30294d',violet='#7051da',mint='#17a98f',coral='#ff8758',gold='#ffce61',sky='#5997ec'
 const white='#fffefa',paper='#faf9ff',lav='#e4dbff',green='#cbf3e9',peach='#ffe0ce'
 const colors=[violet,coral,mint],wash=[lav,peach,green]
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
 const defaults=[
   ['page','network','message'],['book','model','pen'],['stack','chip','plot'],['book','model','answer'],
   ['stack','network','layers'],['message','weights','lock'],['question','pen','answer'],['model','weights','layers'],
   ['question','search','page'],['message','code','answer'],['page','code','answer'],['photo','network','message'],
   ['book','map','search'],['question','network','answer'],['layers','chip','clock'],['page','science','plot']
 ]
 PI.story=(step,{type,names,values,topic,slide})=>{
   const s=step-1,x=[105,320,535]
   const sum=draw=>repeat(3,draw)
   const on=i=>i<=s?colors[i]:'#ccc6dc'
   const bg=i=>i<=s?wash[i]:'#efedf7'
   const active=(i,art)=>i===s?'<g class="checkpoint">'+art+'</g>':art
   const label=(i,X,Y,w=190)=>active(i,tag(X,Y,w,names[i],i===s?ink:bg(i),i===s?white:ink))
   const symbol=(i,X,Y,k)=>PI.icon(PI.symbol(names[i],defaults[topic-1][i]),X,Y,k)
   const node=(i,X,Y)=>C(X,Y,58,bg(i),on(i),i===s?5:2)+symbol(i,X,Y,.82)
   const arc=(d,i)=>P(d,on(i),5)
   let art=R(0,0,640,280,paper,20)
   if(slide==='44-6'){type='bars';values=[17.9,7.6,4.6]}
   if(slide==='5-5'){type='bars';values=[256,2000,8000]}
   if(slide==='98-4'){type='bars';values=[546,448,198]}
   if(slide==='15-6'){type='bars';values=[39,4,2]}
   if(slide==='90-3')type='merge'
   if(slide==='48-7')type='loop'
   if(slide==='85-6'||slide==='56-7'||slide==='53-7'||slide==='59-7')type='stack'
   if(slide==='14-2'||slide==='14-5'||slide==='62-7')type='route'
   if(slide==='77-4')type='maxima'
   if(slide==='100-1'||slide==='100-2')type='reflection'
   if(slide==='10-5')type='confidence'
   switch(type){
   case 'confidence':
     art+=repeat(10,j=>C(77+54*j,94,21,j<8?colors[s]:white,ink,3))+
       T(320,164,['Proposed confidence · 80%','Example · 8 of 10 correct','8 ÷ 10 = 80%'][s],26,ink,700)+sum(i=>label(i,x[i],226))
     break
   case 'maxima':
     art+=repeat(8,j=>{
       const row=j>>2,col=j%4
       const X=73+col*84,Y=39+row*75
       const best=j===1||j===6
       return R(X,Y,77,67,row>s?lav:best?colors[row]:white,9)+
         (row>s?'':T(X+38,Y+42,[.3,.9,.2,.1,.4,.1,.8,.6][j],26,best&&row===0?white:ink))
     })+T(508,74,'Toy scores',22)+T(508,116,s===2?'0.9 + 0.8':s===1?'max 0.8':'max 0.9',25)+
       (s===2?T(508,158,'= 1.7',27,violet):'')+sum(i=>label(i,x[i],234))
     break
   case 'reflection':{
     const training=slide==='100-1'
     const cells=training?s===0?[1]:[3,7]:[1,3,6]
     const c=training?s===0?'#d94956':sky:mint
     const board=(X,result)=>repeat(16,j=>{
       const r=j>>2,k=j%4,copy=cells.includes(4*k+r)
       const filled=(!result||training||s>0)&&(cells.includes(j)||result&&copy)
       return R(X+k*42,21+r*42,39,39,filled?c:r===k?lav:'#e7e9f1',5)
     })
     art+=board(78,false)+board(398,true)+A(272,102,365,102,ink,4)+
       (s===2?P('M399 22l164 164',ink,3):'')+sum(i=>label(i,x[i],233))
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
   case 'filter':
     art+=sum(i=>{
       const w=350-90*i,y=20+83*i
       return P('M'+(212-w/2)+' '+y+'h'+w+'l-37 68h-'+(w-74)+'Z',on(i),3,bg(i))+
         (i<=s?active(i,symbol(i,212,y+33,.6)):'')+
         L(212+w/2,y+33,415,y+33,on(i),3)+label(i,516,y+33,202)
     })
     break
   case 'stack':
     art+=sum(i=>{
       const y=215-i*76
       return P('M66 '+(y-25)+'h277l-28 47H38Z',on(i),3,bg(i))+P('M38 '+(y+22)+'h277v14H38Z','none',0,on(i))+
        (i<=s?active(i,symbol(i,196,y,.48)):'')+
        A(352,y,404,y,on(i),3)+label(i,515,y,198)
     })
     break
   case 'grid':{
     const masks={
      '4-4':(i,j)=>s===0||s===1&&i>=j||s===2&&j<4,
      '20-1':(i,j)=>s===0?i===3&&j===1:i===s+2&&j<=i&&j>i-3,
      '20-4':(i,j)=>s===0?j<2:s===1?i>=2&&j>=2&&j<=i:i>=2&&j<=i&&j>i-3,
      '28-2':(i,j)=>s===0||s===1&&i<2||s===2&&i>=2,
      '28-4':(i,j)=>s===0?i<2:s===1?j<2:i===1,
      '21-5':(i,j)=>i<=s+2&&j===[1,1,3,4,0][i],
      '19-5':(i,j)=>s===0?i<3&&j<3:s===1?i<3:i===j||i+j===4,
      '16-5':(i,j)=>s===0?i===j&&j===2:s===1?j===2:true
     }
     const mask=masks[slide]
     if(mask){
       art+=repeat(25,i=>{
         const j=i%5,r=Math.floor(i/5)
         return R(74+j*48,21+r*48,42,42,mask(r,j)?colors[s]:'#e7e4f4',8)
       })+sum(i=>label(i,480,60+80*i,234))
     }else{
       art+=sum(i=>R(65,19+i*85,510,72,bg(i),18)+symbol(i,142,55+i*85,.65)+label(i,358,55+i*85,264)+
         (i<=s?PI.icon('answer',532,55+i*85,.45):''))
     }
     break
   }
   case 'tokens':
     art+=sum(i=>{
       const y=158
       return (i>0?arc('M'+x[i-1]+' 128Q'+(x[i]-108)+' 5 '+x[i]+' 128',i)+
        arc('M'+(x[i]-19)+' 125l19 3-2-19',i):'')+
        label(i,x[i],y)+repeat(5,j=>R(x[i]-74+j*31,204,23,19+((j*3+i*5)%7)*5,i<=s?[lav,on(i),bg(i)][j%3]:'#eeebf6',4))
     })
     break
   case 'fork':
   case 'tree':
   case 'merge':{
     const m=type==='merge',a=m?488:152,b=640-a,mid=320
     art+=sum(i=>{
       const hub=i===(m?2:0),Y=i===(m?0:1)?67:213
       if(hub)return ''
       const c=on(m?2:i)
       return P('M210 '+(m?Y:140)+'H'+mid+'V'+(m?140:Y)+'H430',c,5)+A(401,m?140:Y,428,m?140:Y,c,5)
     })
     art+=sum(i=>{
       const hub=i===(m?2:0),Y=hub?140:i===(m?0:1)?67:213,X=hub?a:b
       return R(X-119,Y-62,238,124,white,20,on(i),i===s?5:2)+symbol(i,X,Y-27,.57)+label(i,X,Y+29,209)
     })
     break
   }
   case 'loop':
     art+=A(174,110,252,63,on(1),5)+A(388,63,466,110,on(2),5)+arc('M520 210Q320 314 120 210',2)+arc('M127 231L120 210L142 206',2)
     art+=sum(i=>{const y=i===1?48:111;return symbol(i,x[i],y,.76)+label(i,x[i],y+68)})
     break
   case 'route':
     art+=arc('M105 74C200 0 240 155 320 155',1)+arc('M320 155C400 155 440 0 535 74',2)
     art+=sum(i=>{const y=i===1?155:74;return C(x[i],y,38,bg(i),on(i),4)+symbol(i,x[i],y,.6)+label(i,x[i],y+74)})
     break
   case 'search':
     art+=PI.icon('search',102,97,.94)+A(172,93,222,93,on(1),4)
     art+=repeat(3,i=>place(PI.icon('page',0,0,1),267+i*49,96+(s>0&&i===1?-28:8)))
     art+=s>0?C(319,64,56,'none',violet,5):''
     art+=A(418,93,466,93,on(2),4)+node(2,536,96)+sum(i=>label(i,x[i],220))
     break
   case 'flow':
     art+=A(175,106,246,106,on(1),5)+A(389,106,462,106,on(2),5)+sum(i=>node(i,x[i],106)+label(i,x[i],218))
     break
   default:throw Error('Unknown illustration '+type)
   }
   return art
 }
})()
