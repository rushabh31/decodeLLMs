// Separate the source features, the way they are combined and the resulting feature.
export default function graphs(h){
 const {P,R,C,T,G,A,arrow,star,sheet,cloud,ink,pur,teal,coral,gold,blue,white,step,show,move,trace,pop}=h
 const out={}
 const tag=(x,y,w,s,f=white,c=ink,k=21)=>R(x-w/2,y-16,w,32,f,9,ink,2.5)+T(x,y+7,s,k,c)
 const node=(x,y,s,f=white,c=ink,r=21)=>C(x,y,r,f)+T(x,y+7,s,22,c)
 const dot=(x,y,c=pur,r=7)=>C(x,y,r,c,white,2.4)
 const path=(x,y,X,Y)=>'M'+x+' '+y+'L'+X+' '+Y
 const intro=star(35,32,white,1.22)+star(405,117,white,.95)
 {
  // Two connected nodes, each with a self-loop, give a 1/sqrt(2*2) edge factor.
  const loops='M88 74C-26-8 33 183 88 74M263 74C334 174 368 4 263 74'
  let s=intro+P(loops,'none','#887dae',4)+P('M88 74H263','none','#887dae',5)
   +step(1,pop(.13,T(88,30,'Paper A',20))+pop(.5,T(263,30,'Paper B',20)))
   +show(2,tag(175,39,72,'× ½')+tag(330,34,72,'× ½'))
   +trace(1.76,.79,P('M88 74H263','none',pur,6))
   +trace(1.76,.98,P('M263 74C334 174 368 4 263 74','none',pur,6))
   +pop(2.03,move(2.03,.79,114,0,dot(116,74,gold,8)))
   +node(88,74,'1',gold)+node(263,74,'3',pur,white)
   +pop(3.3,tag(217,123,239,'½ × 1 + ½ × 3 = 2'))
  s+=step(1,sheet(378,77,.5,8))+step(2,pop(2.65,T(220,132,'Same degree · equal shares',20)))
  out.gcn=[s,'Two linked papers, two signals','Include each paper’s own link','Mix both signals for paper B']
 }
 {
  const ns=[[71,36,1],[71,115,1],[203,24,0],[203,125,0]]
  const color=[teal,gold,blue,coral]
  let s=intro+P('M71 36L71 115L203 125M71 36L203 24','none','#ab82a0',3)
  ns.forEach(([x,y,v],i)=>{
   s+='<g stroke-dasharray="6 6">'+P(path(x,y,307,73),'none','#a57f9b',3)+'</g>'
  })
  for(const i of [0,3]){
   const [x,y]=ns[i]
   s+=trace(1.68,.58,P(path(x,y,307,73),'none',pur,5))
    +pop(1.83,C(x,y,23,'none',pur,3))
    +pop(2.22,move(2.23,.88,307-x,73-y,dot(x,y,color[i],8)))
  }
  s+=ns.map(([x,y,v],i)=>node(x,y,v,white,ink,16)+C(x+13,y-11,6,color[i],ink,1.4)).join('')
   +C(307,73,30,pur)+P('M293 73H321M307 59V87','none',white,5)
   +T(322,26,'New post',20)+pop(3.26,tag(333,124,168,'Mean 0.5'))
  out.sage=[s,'A new post has four neighbors','Sample two of them','Average their clues, 1 and 0']
 }
 {
  // One softmax over North, West and the receiver itself. Values are delays.
  const loop='M316 75C393-46 452 139 316 75'
  let s=intro+P('M80 34L316 75L80 114'+loop,'none','#a899ce',3.5)
   +trace(1.64,.77,P(path(80,34,316,75),'none',pur,11.5))
   +trace(1.64,.77,P(path(80,114,316,75),'none','#148b77',4.24))
   +trace(1.64,.93,P(loop,'none','#c95642',4.24))
   +show(2,tag(190,28,87,'57.6%')+tag(190,119,87,'21.2%')+tag(335,121,128,'0 × 21.2%'))
   +pop(2.43,move(2.49,.75,236,41,dot(80,34,pur,9))+move(2.49,.75,236,-39,dot(80,114,teal,6)))
   +node(80,34,8,pur,white)+node(80,114,2,teal)
   +step(1,node(316,75,0,coral)+T(207,28,'Minutes late',21))
   +step(2,node(316,75,0,coral))+pop(3.2,tag(314,75,86,'5.03',gold,ink,24))
  out.gat=[s,'Read three delay signals','Give each a learned share','Blend them into 5.03 minutes']
 }
 {
  const group=(x,n)=>{
   const pts=n===2?[[x-60,59],[x+60,59]]:[[x-51,25],[x+51,25],[x-51,94],[x+51,94]]
   let s=pts.map(([a,b])=>P(path(a,b,x,59),'none',ink,3.5)).join('')
   s+=pts.map(([a,b])=>pop(.24,move(.25,.75,x-a,59-b,dot(a,b,pur,7)))+node(a,b,1,teal,ink,16)).join('')
   s+=C(x,59,22,gold)+step(1,T(x,67,'?',23))
     +step(2,T(x,67,1,23)+tag(x,128,120,'Mean 1'))
     +show(3,T(x,67,n,23)+tag(x,128,120,'Sum '+n,pur,white))
   return s
  }
  out.gin=[intro+group(110,2)+group(330,4)+step(2,T(220,70,'=',33))+pop(3.24,T(220,70,'≠',34)),
   'Two neighbors or four?','Their averages match','Summing preserves the count']
 }
 {
  const pts=[[85,80,teal,1],[140,30,teal,1],[153,120,white,0]]
  let s=P('M35 31L85 80L140 30L196 37M85 80L153 120','none','#7e78a8',4)
    +C(35,31,12,blue)+C(196,37,12,coral)+C(85,80,28,'none',pur,4)
    +pop(.3,C(140,30,23,'none',pur,3))+pop(.53,C(153,120,23,'none',pur,3))
    +arrow(188,77,.96)
    +A(3,i=>R(234+i*55,41,48,49,'#ffffff69',8,'#a09bc4',2.4))
  pts.forEach(([x,y,f,v],i)=>{
   const target=258+i*55
   s+=node(x,y,v,f,ink,16)
    +pop(1.68+.21*i,move(1.69+.21*i,.77,target-x,65-y,node(x,y,v,f,ink,16)))
    +pop(3.2+.11*i,T(target,116,['×2','×1','×−1'][i],20))
  })
  s+=pop(3.75,tag(311,20,126,'Sum 3',pur,white))
  out['patchy-san']=[s,'Pick a hub and its neighbors','Order them into fixed slots','Apply the same filter per patch']
 }
 {
  // Two head outputs on the token “her”, joined before the learned projection.
  const car=(x,y,name,col)=>G(R(-62,-20,124,43,col,11)+R(-52,-12,104,24,white,5,'none')+T(0,7,name,20)
      +C(-36,24,8,ink,white,2)+C(36,24,8,ink,white,2),x,y)
  const track=P('M30 98H409M30 106H409','none',ink,3)+A(17,i=>R(33+23*i,97,6,11,ink,1,'none'))
  let s=G(cloud,37,38,.61)+star(364,36,gold,1.11)+track
    +step(1,tag(218,24,234,'Two heads for “her”'))
    +step(2,tag(218,24,171,'One joined row'))
    +move(1.61,1.02,50,0,car(105,65,'1.4   0.8',pur))
    +move(1.61,1.02,-50,0,car(335,65,'0.4   2.0',teal))
    +pop(3.2,tag(155,24,109,'1.4 − 0.4')+tag(285,24,109,'0.8 + 2'))
    +pop(3.64,tag(219,129,150,'[1.0, 2.8]',pur,white))
  out.illustrated=[s,'Each head sends two numbers','Join all four in order','Mix them into one shorter row']
 }
 return out
}
