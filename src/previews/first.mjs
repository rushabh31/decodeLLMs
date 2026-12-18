// Small worked examples. Each third frame can stand on its own.
export default function first(h) {
 const {P,R,C,T,G,A,arrow,star,tree,vote,sheet,lens,bike,radio,cloud,ink,pur,light,teal,coral,gold,blue,white,night,step,show,move,trace,pop,noise}=h
 const out={}
 const badge=(x,y,w,s,f=white,c=ink,size=21)=>R(x-w/2,y-16,w,32,f,9,ink,2)+T(x,y+7,s,size,c)
 const cross=(x,y)=>C(x,y,14,white)+P('M'+(x-5)+' '+(y-5)+'l10 10m0-10-10 10','none','#ba2e59',4)
 const mark=(x,y,c)=>G(P('M-7 -18l-6 -11 M4 -19l4 -14 M14 -12l10 -6','none',c,3.5),x,y)
 {
  // A single query. The four lighter arcs include a small self contribution.
  const words=[['The',58,57],['cat',125,57],['chased',217,107],['its',304,48],['tail',370,62]]
  let s=star(49,38,white,1.25)+star(79,23,light,.75)+star(393,44,white)
  const arcs=['M58 94C58 20 279 41 292 94','M217 94Q248 45 300 94','M310 94c-18-62 43-53 8 0','M370 94Q360 50 319 94']
  s+=A(4,i=>trace(1.62+i*.11,.62,P(arcs[i],'none',[light,teal,blue,'#db74a2'][i],i===3?4:3)))
    +trace(2.15,.87,P('M125 94C125 2 304 2 304 94','none',pur,8))
    +step(1,pop(.17,badge(304,39,105,'Query')+P('M304 56V76m-7-7 7 7 7-7','none',ink,3)))
    +show(3,pop(3.24,badge(215,27,81,'70%',white,pur,23)))
  words.forEach(([word,x,w],i)=>{
   const chip=R(x-w/2,98,w,43,'#b7a6e1',10,'none')+R(x-w/2,93,w,43,i===3?gold:white,10)+T(x,121,word,21)
   s+=i===1?step(1,chip)+step(2,chip)+show(3,R(x-w/2,98,w,43,'#b7a6e1',10,'none')+R(x-w/2,93,w,43,pur,10)+T(x,121,word,21,white)):chip
  })
  s+=pop(3.41,mark(111,94,pur))
  out.attention=[s,'Start with the word “its”','Weigh the words in context','“cat” gets 70% of the weight']
 }
 {
  // Selected reverse steps from the actual toy run, including its final sample.
  const frame=(x,t)=>'<image x="'+x+'" y="24" width="102" height="102" href="'+noise(t)+'"/>'
  let s=star(23,23,white)+star(417,120,blue,.74)
  for(let i=0;i<3;i++){
   const x=34+135*i
   const token=R(x-3,25,108,108,'#a5c2ec',12,'none')+R(x-3,21,108,108,white,12)
    +frame(x,[1000,175,0][i])+R(x,24,102,102,'none',9,white,5)+R(x-3,21,108,108,'none',12)
   if(i){
    s+=R(x-3,21,108,108,'#ffffff75',12,'#a2c7f1',2)+C(x+51,75,5,'#a2c7f1','none')
     +pop(i*1.6+.02,arrow(x-28,75,.8))+pop(i*1.6+.21,token)
   }else s+=pop(.04,token)
  }
  s+=pop(3.87,star(409,29,blue,1.37)+star(421,45,white,.78))
  out.diffusion=[s,'Start with random noise','Denoise in small steps','A fox emerges from the noise']
 }
 {
  const apple=P('M0-19C-40-39-42 17-16 28Q-9 32 0 29Q17 36 27 13C39-11 27-34 0-19Z',coral)
   +P('M0-20Q-2-34 9-40','none',ink,4)+P('M0-23Q-4-44-24-40Q-19-21 0-23Z',teal)
   +P('M-21-8q-4 9 0 16','none','#ffe8c1',4)
   +C(10,-5,2.7,ink,'none')+C(18,3,2,ink,'none')+C(8,7,2,ink,'none')
  let s=G(cloud,19,39,.78)+C(391,45,24,gold,'none')+P('M0 123Q117 87 220 111T440 106V150H0Z','#9bdcc7','none')
    +P('M0 131Q79 111 171 132T440 125V150H0Z','#6fcbb3','none')+star(400,110,white)
    +pop(.02,G(apple,65,82,1.07))+arrow(109,83,.8)
  ;[177,263,349].forEach((x,i)=>{
   s+=tree(x,112,.91,[teal,'#50c9a4','#19a383'][i])+pop(.62+i*.66,i===1?cross(x,32):vote(x,32))
  })
  s+=pop(3.27,badge(263,126,130,'2 to 1',white,'#087660',22))+pop(3.56,vote(89,104))
  out.forest=[s,'One apple, three trees','The trees disagree','Two votes to keep it']
 }
 {
  // Keep both retrieved passages visible while composing the answer.
  const saturn=G(C(0,0,24,gold)+P('M-21-11C-87-18-15 30 35 16Q57 10 22 2','none',ink,7)+P('M-21-11C-87-18-15 30 35 16Q57 10 22 2','none',light,3),367,58,.81,-25)
  let s=sheet(82,74,.94,-12,'#b5a7f2')+sheet(104,68,.92,5)
   +step(1,move(.06,.95,22,-12,lens(102,73,1.1))+badge(294,72,249,'Lakes on which moon?',white,ink,21))
   +show(2,lens(93,61,.83)+pop(1.63,badge(225,33,196,'Lakes on Titan'))+pop(2.05,badge(225,75,196,'Saturn’s moon'))+pop(2.41,saturn))
   +pop(3.28,badge(224,123,288,'Titan, a moon of Saturn',pur,white,21))
   +star(406,101,coral,.91)
  out.rag=[s,'Search for methane lakes','Retrieve two clues','Use both to answer']
 }
 {
  let s=P('M0 88L80 26L176 87L310 27L440 85V122H0Z','#bddaf2','none')+C(125,29,19,gold,'none')+G(cloud,278,34,.79)
    +P('M0 96Q110 65 238 97T440 80V150H0Z','#b0e3c4','none')+R(0,121,440,29,'#b8b8d8',0,'none')
    +A(6,i=>R(i*80,137,39,5,white,2,'none'))+tree(114,98,.72,teal)+G(bike,272,86,1)
  const grid=A(6,i=>P('M'+((i+1)*440/7)+' 0V150M0 '+((i+1)*150/7)+'H440','none','#ffffffad',1.8))
  s+=step(1,pop(.11,grid))+step(2,grid+pop(1.68,A(2,i=>R([1,4][i]*440/7,3*150/7,440/7,150/7,'#ffe2699c',0,ink,2.2)+C([114,277][i],76,6,pur,white,2))))
  ;[[77,28,74,95,'tree','#087660'],[204,45,145,81,'bike',pur]].forEach(([x,y,w,b,name,c])=>{
   s+=trace(2.48,.91,P('M'+x+' '+y+'h'+w+'v'+b+'h-'+w+'Z','none',c,4))
     +pop(3.36,R(x-2,y-24,65,26,c,4,'none')+T(x+30,y-4,name,19,white))
  })
  out.yolo=[s,'Split the image into cells','Find the two center cells','Predict both boxes at once']
 }
 {
  // Positive advantage. Clip the extra credit, not the action probability.
  const cart=R(-48,84,96,26,pur,9)+C(-28,118,10,white)+C(28,118,10,white)
  let s=P('M24 129H190','none',night,4)+move(.04,.83,45,0,G(cart,78,0))
   +move(.22,.73,0,20,h.cube(123,63,.7))+pop(1.05,vote(152,44))
   +T(242,27,'Move right',21)+R(208,57,192,25,white,11)
   +R(209,58,126,23,light,9,'none')+step(1,T(269,113,'40%',21))
   +show(2,R(208,57,164,25,pur,10)+T(281,113,'52% proposed',19))
    +show(3,R(359,57,13,25,'#ffd584',3,ink,2)+P('M359 45V90','none',ink,4)
      +badge(333,43,65,'48%',white,ink,19))
  out.ppo=[s,'The 40% move pays off','Try raising it to 52%','Credit stops rising at 48%']
 }
 {
  const data=[[24,'1/2','0'],[59,'1/4','10'],[94,'1/8','110'],[129,'1/8','111']]
  let s=G(radio,97,99,.83)+star(32,38,coral)+star(66,25,white,.74)
    +trace(.15,.72,P('M161 64q14 11 0 22M174 54q19 20 0 43','none',pur,3.5))
  data.forEach(([y,freq,bits],i)=>{
   let weather=i===0?C(223,y,13,gold):G(cloud,202,y+5,.59)+P('M202 '+(y+5)+'q1-9 8-8q8-20 21-2q8-2 11 10Z','none',ink,2)
   if(i===2)weather+=P('M214 103l-3 5m14-5-3 5m14-5-3 5','none','#255dac',3)
   if(i===3)weather+=A(3,j=>star(212+11*j,141,pur,.46))
   s+=pop(.1+i*.16,weather+T(274,y+7,freq,20))
     +pop([1.62,2.22,3.24,3.52][i],A(bits.length,j=>R(309+33*j,y-14,28,28,bits[j]==='1'?pur:white,7)+T(323+33*j,y+7,bits[j],21,bits[j]==='1'?white:ink)))
  })
  out.shannon=[s,'Clear skies half the time','Give common reports fewer bits','Rare reports take three bits']
 }
 {
  // Same one-weight calculation as the walkthrough, one active path enlarged.
  let s=''
  const input=[1,0,1,1,0,1]
  for(const [i,b] of input.entries())for(const y of [47,104])s+=P('M58 '+(18+23*i)+'L188 '+y,'none','#c8acac',2)
  s+=P('M188 104L319 75M188 47L319 75','none','#c8acac',3)
    +trace(.03,.93,P('M58 18L188 47L319 75','none',pur,6))
    +step(2,trace(1.66,1.08,P('M319 75L188 47L58 18','none','#d54b24',7)))
    +show(3,P('M58 18L188 47','none',pur,9))
    +A(6,i=>C(58,18+i*23,9,input[i]?gold:white))
    +C(188,47,14,pur)+C(188,104,14,white)+C(319,75,12,teal)
    +T(345,28,'Target 1',21)
    +step(1,pop(.8,badge(369,75,69,'0.50')))
    +step(2,badge(369,75,69,'0.50')+pop(1.79,badge(196,124,195,'Slope −0.0625')))
    +show(3,badge(196,124,196,'Weight +0.0625')+pop(3.56,badge(377,75,78,'0.508')))
  out.backprop=[s,'The guess falls short','Trace the error backward','Raise one weight and try again']
 }
 {
  // The two support vectors are 100 units apart in the rotated coordinates.
  const pts=[[-50,0],[-78,47],[-87,-29],[-142,-6],[-122,63],[-124,24],[-160,57],[-105,-14]]
  const samples=A(2,i=>pts.map(([x,y])=>C(i?-x:x,i?-y:y,9,i?teal:coral)).join(''))
  const margin=(x,d)=>R(x-d,-104,2*d,208,'#ffffffad',0,'none')
    +'<g stroke-dasharray="6 7">'+P('M'+(x-d)+' -104V104M'+(x+d)+' -104V104','none','#8472c8',3)+'</g>'
  let s=star(44,45,white)+star(389,111,white)
   +G(step(1,margin(-29,21))
    +show(3,margin(0,50))+move(1.67,1.34,29,0,P('M-29 -102V102','none',ink,4))
    +samples+pop(1.68,C(-50,0,15,'none',ink,3)+C(50,0,15,'none',ink,3))
    +pop(3.23,arrow(7,0,1,pur)+G(arrow(0,0,1,pur),-7,0,1,180)),220,75,1,21)
  out.svm=[s,'This line separates the groups','Find the nearest points','Fit the widest clear strip']
 }
 {
  // Follow a single order through two successive regression trees.
  const trunk=(x,col,v,left)=>G(P('M0 0V19H-33V43M0 19H33V43','none','#9380a2',3)
    +P('M0 0V19H'+(left?-33:33)+'V43','none',ink,4)
    +C(0,0,12,col)+C(left?33:-33,43,10,white)+badge(left?-33:33,43,54,v,col),x,20)
  let s=star(40,29,white)+star(392,90,white)+G(h.mag,69,53,1.09)
    +step(1,G(h.sprout(0,0,.76,coral),207,58,1,0,.35))+step(1,G(h.sprout(0,0,.76,teal),358,58,1,0,.35))
    +step(1,trace(.12,.88,P('M127 117H405','none','#c087ac',2.5)))
    +pop(.25,badge(69,120,106,'20 min'))
    +pop(1.62,trunk(207,'#ffaf88','+3',false))
    +trace(2.03,.44,P('M128 120H155m-9-9 9 9-9 9','none',ink,3))
    +pop(2.38,badge(214,120,104,'23 min'))
    +pop(3.26,trunk(358,'#76dcc1','−1',true))
    +trace(3.57,.41,P('M274 120H299m-9-9 9 9-9 9','none',ink,3))
    +pop(3.94,badge(360,120,104,'22 min',pur,white))
  out.xgboost=[s,'Start with a delivery estimate','Bridge? Add three minutes','Quiet hour? Take one off']
 }
 return out
}
