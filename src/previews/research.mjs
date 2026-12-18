export default function research(h){
 const {P,R,C,T,A,G,dot,arrow,vote,label,star,cube,sheet,sheetCheck,lens,birdCard,robot,feel,
   ink,pur,teal,coral,gold,blue,white,night,light,step,show,move,trace,pop}=h
 const o={}
 const tag=(x,y,w,s,c=white)=>label(x,y,s,c,21,w)
 o.shades=[
   tag(79,73,96,'90%')+
   trace(.77,.72,P('M132 75L208 38M132 75L208 110','none',ink,4))+
   A(2,i=>pop(1.66+i*.39,R(210,24+i*72,128,30,white,6)+R(210,24+i*72,i?105:126,30,i?coral:teal,6)+T(377,47+i*72,i?'82%':'98%',21)))+
   pop(3.21,R(209,60,152,26,gold,8,'none')+T(285,81,'16 pt gap',21)),
   'A toy audit averages 90%','Split two equal groups','The average hides an error gap']
 o.datasheets=[
   G(birdCard,87,76,.8)+pop(.48,arrow(153,78,.9))+
   G(sheetCheck,233,76,.78,5)+move(.74,1.19,-32,27,lens(276,53,.59))+
   A(3,i=>pop(1.71+.76*i,R(291,18+40*i,120,30,i===2?gold:white,7,ink,2)+T(350,40+40*i,['Source','Dates','Gaps'][i],20)))+
   pop(3.71,vote(288,117)),
   'Inspect a photo collection','Document how it was collected','Flag what the dataset misses']
 o.cards=[
   cube(78,107,.88)+pop(.57,arrow(126,76))+
   G(sheetCheck,208,73,.89,-6)+
   pop(1.63,tag(332,39,127,'Use case'))+pop(2.23,tag(332,87,127,'Scores'))+
   pop(3.28,T(333,135,'Limits',21))+pop(3.65,vote(258,116)),
   'Name the parcel scanner’s job','Report results by condition','Document where it can fail']
 o.dartmouth=[
   tag(129,38,218,'Find a green book')+
   robot(340,53,.63)+trace(.91,.62,P('M245 39H292','none',ink,4))+
   A(3,i=>pop(1.64+i*.8,tag(79+i*130,114,113,['Read','Plan','Act'][i],i===2?gold:white)))+
   trace(3.35,.69,P('M391 113l9 9 18-27','none','#00796e',5)),
   'Give a machine a goal','Break intelligence into tasks','Ask how to model each task']
 o.mythos=[
   cube(103,117,1.12,night,ink,light)+T(100,96,'?',29,white)+
   pop(.51,tag(274,41,147,'Frost alert'))+pop(1.6,move(1.6,.94,-82,24,lens(196,64,.61)))+
   show(2,T(290,94,'Why this alert?',21))+
   pop(3.22,R(184,106,213,31,pur,8,'none')+T(290,129,'Can we trust it?',21,white)),
   'A model sends a frost alert','Explain one prediction','Trust needs a different test']
 {
   const net=(x,sparse)=>A(9,i=>sparse&&![0,2,4,6].includes(i)?'':P('M'+x+' '+(29+45*(i%3))+'L'+(x+99)+' '+(29+45*Math.floor(i/3)),'none',sparse?pur:'#9086aa',sparse?5:3))+
     A(6,i=>C(x+99*(i%2),29+45*Math.floor(i/2),11,white))
   o.lottery=[
     step(1,net(51,false))+show(2,net(51,true))+
     trace(2.17,.71,P('M175 74h67l-14-12m14 12-14 12','none',ink,4))+
     pop(3.2,net(283,true))+pop(3.75,star(333,48,pur,1.2)),
     'Train a dense network','Select connections to keep','Reset survivors and retrain']
 }
 {
   const row=(y,model,size,tokens)=>T(78,y+7,model,20)+tag(202,y,96,size,light)+tag(325,y,107,tokens,'#81e4cd')
   o.chinchilla=[
     T(202,24,'Parameters',19)+T(325,24,'Tokens',19)+row(56,'Gopher','280B','300B')+
     pop(1.65,row(113,'Chinchilla','70B','1.4T'))+pop(3.24,vote(402,113)),
     'Compare similar compute budgets','Trade parameters for more data','Chinchilla leads on MMLU']
 }
 o.abstraction=[
   tag(93,75,127,'Booking')+
   trace(.5,.85,P('M158 75L226 39M158 75L226 111','none',ink,4))+
   pop(.84,tag(253,39,65,'5'))+pop(.95,tag(253,111,65,'5'))+
   pop(1.64,feel(362,39,teal))+pop(1.91,feel(362,111,gold))+
   trace(2.43,.75,P('M292 111H320M292 39H320','none',pur,4))+
   show(3,P('M308 92v38m-9-28 18 18m0-18-18 18','none','#b82b52',5)),
   'Give each route five rooms','Check who can book in practice','Equal counts can hide barriers']
 o.scaling=[
   P('M69 19V117H387','none',ink,4)+T(35,44,'Loss',18)+T(235,142,'Compute',19)+
   A(5,i=>pop(.17+i*.32,dot([89,129,184,267,359][i],[23,63,83,96,103][i],pur,8)))+
   trace(1.84,1,P('M89 23Q126 95 359 103','none',pur,5))+
   trace(3.26,.78,P('M272 82L350 88l-12-12m12 12-14 8','none','#00796e',4)),
   'Train at several compute levels','Fit the trend in loss','Extra compute buys smaller gains']
 return o
}
